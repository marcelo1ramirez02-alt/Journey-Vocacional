import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Send,
  Bot,
  User,
  RotateCcw,
  RefreshCw
} from 'lucide-react';
import {
  OnboardingData,
  VocationalCareer,
  RecommendedCareerPath
} from '../types';
import {
  MANANTIAL_CAREERS
} from '../data/manantialData';
import { PERU_REGIONS } from '../data/universities';
import {
  fetchCareersFromSupabase
} from '../lib/supabaseClient';
import {
  evaluateVocationalGuardrails
} from '../lib/vocationalGuardrails';
import CornerCuts from './CornerCuts';

interface OnboardingFormProps {
  onSubmit: (data: OnboardingData) => void;
  onCancel: () => void;
}

interface InterviewOption {
  label: string;
  description: string;
}

interface InterviewChatMessage {
  id: string;
  role: 'assistant' | 'user';
  badge?: string;
  reaction?: string;
  options?: InterviewOption[];
  content: string;
  insight?: string;
  isGuardrailIntervention?: boolean;
  timestamp: string;
}

interface AccumulatedVocationalProfile {
  intereses: string;
  fortalezas: string;
  estiloTrabajo: string;
  cursosFuertes: string;
  cursosOActividadesAEvitar: string;
  planFamiliarModalidad: string;
  presupuestoInferidoSoles: number;
  preocupacion: string;
}

interface RecommendationRequestPayload {
  studentProfile: {
    profileId?: string;
    alias: string;
    edad: number;
    grado: string;
    ciudad: string;
    region?: string;
    distrito?: string;
    intereses: string;
    fortalezas: string;
    estiloTrabajo: string;
    cursosFuertes: string;
    cursosOActividadesAEvitar: string;
    presupuestoMensualSoles: number;
    preferencia: string;
    preocupacion: string;
    situationAnswers: Array<{ situationId: number; question: string; answer: string }>;
  };
  conversationHistory: Array<{ role: 'assistant' | 'user'; content: string }>;
}

const TOTAL_EXCHANGE_MESSAGES = 20; // 10 AI turns + 10 Student turns = 20 messages exchanged
const TOTAL_STUDENT_TURNS = 10;

const EMPTY_PROFILE: AccumulatedVocationalProfile = {
  intereses: '',
  fortalezas: '',
  estiloTrabajo: '',
  cursosFuertes: '',
  cursosOActividadesAEvitar: '',
  planFamiliarModalidad: '',
  presupuestoInferidoSoles: 0,
  preocupacion: ''
};

function cleanBadge(raw?: string): string {
  return (raw || '')
    .replace(/^MENSAJE \d+ DE \d+\s*·\s*/i, '')
    .trim();
}

function normalizeInterviewOptions(
  rawOptions: unknown,
  rawQuestion?: string
): { options: InterviewOption[]; cleanedQuestion: string } {
  if (Array.isArray(rawOptions) && rawOptions.length > 0) {
    const valid = rawOptions
      .filter((o) => o && typeof o === 'object' && (o as any).description)
      .map((o: any, idx: number) => ({
        label: String(o.label || `Opción ${String.fromCharCode(65 + idx)}`)
          .replace(/^\s*[-•*]\s*/, '')
          .replace(/:\s*$/, '')
          .trim(),
        description: String(o.description || '').trim()
      }))
      .filter((o) => o.description.length > 0);

    if (valid.length > 0) {
      return { options: valid, cleanedQuestion: (rawQuestion || '').trim() };
    }
  }

  // Fallback parser if the model placed "- Opción A: ..." lines inside nextQuestion
  const lines = (rawQuestion || '').split('\n');
  const extracted: InterviewOption[] = [];
  const remainingLines: string[] = [];

  for (const line of lines) {
    const match = line.match(/^\s*[-•*]?\s*(Opci[oó]n\s+[A-C])\s*:\s*(.+)$/i);
    if (match) {
      extracted.push({
        label: match[1].trim(),
        description: match[2].trim()
      });
    } else if (line.trim()) {
      remainingLines.push(line.trim());
    }
  }

  return {
    options: extracted,
    cleanedQuestion: extracted.length > 0 ? remainingLines.join('\n').trim() : (rawQuestion || '').trim()
  };
}

const CONFIDENCE_NOTE = 'Puedes escribirlo con total confianza.';

// Ensures the closing question invites the student's own idea + the confidence note
function withConfidenceNote(question: string, hasOptions: boolean): string {
  const q = (question || '').trim();
  if (!q || !hasOptions) return q;
  if (/con total confianza/i.test(q)) return q;
  return `${q} ${CONFIDENCE_NOTE}`;
}

function formatMessageForHistory(msg: InterviewChatMessage): string {
  if (msg.role === 'user') return msg.content;
  const parts: string[] = [];
  if (msg.reaction?.trim()) parts.push(msg.reaction.trim());
  if (msg.options && msg.options.length > 0) {
    parts.push(
      msg.options.map((opt) => `- ${opt.label}: ${opt.description}`).join('\n')
    );
  }
  if (msg.content?.trim()) parts.push(msg.content.trim());
  return parts.join('\n').trim();
}

export default function OnboardingForm({ onSubmit, onCancel }: OnboardingFormProps) {
  // Student turn number (1..10), where each turn = 1 AI message + 1 Student message (total 20 messages)
  const [studentTurnNumber, setStudentTurnNumber] = useState<number>(1);

  // Anonymous alias, school grade & location (Region + District)
  const [anonymousAlias, setAnonymousAlias] = useState<string>('Estudiante Explorador');
  const [selectedGrado, setSelectedGrado] = useState<string>('5.° de secundaria');
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [selectedDistrito, setSelectedDistrito] = useState<string>('');

  // Dynamic accumulated profile & working hypothesis inferred progressively by the LLM
  const [accumulatedProfile, setAccumulatedProfile] =
    useState<AccumulatedVocationalProfile>(EMPTY_PROFILE);
  const [workingHypothesis, setWorkingHypothesis] = useState<string>('');

  // Live chat messages history generated dynamically by Agent Platform LLM
  const [messages, setMessages] = useState<InterviewChatMessage[]>([]);

  // Free conversational input box
  const [chatInput, setChatInput] = useState<string>('');

  // Raw Q&A pairs for Supabase session logging
  const [qaLog, setQaLog] = useState<
    Array<{ situationId: number; question: string; answer: string }>
  >([]);

  // Catalog from Supabase
  const [careersCatalog, setCareersCatalog] = useState<VocationalCareer[]>(MANANTIAL_CAREERS);

  // LLM typing state & final recommendation generation state
  const [isLlmTyping, setIsLlmTyping] = useState<boolean>(true);
  const [isGeneratingFinal, setIsGeneratingFinal] = useState<boolean>(false);
  const [isInitError, setIsInitError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recommendErrorMsg, setRecommendErrorMsg] = useState<string | null>(null);
  const [lastCompletedPayload, setLastCompletedPayload] =
    useState<RecommendationRequestPayload | null>(null);
  const [offTopicStrikes, setOffTopicStrikes] = useState<number>(0);

  const hasInitializedRef = useRef<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const startDynamicInterview = async () => {
    setIsLlmTyping(true);
    setIsInitError(false);
    setErrorMsg(null);
    setRecommendErrorMsg(null);
    setLastCompletedPayload(null);
    setStudentTurnNumber(1);
    setChatInput('');
    setQaLog([]);
    setOffTopicStrikes(0);
    setAccumulatedProfile(EMPTY_PROFILE);
    setWorkingHypothesis('');
    setMessages([]);

    try {
      const res = await fetch('/api/vocational/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'start',
          turnNumber: 0,
          alias: anonymousAlias,
          grado: selectedGrado,
          sessionSeed: Date.now()
        })
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(
            'El servidor activo en localhost:3000 es una instancia anterior que aún no cargó /api/vocational/interview. En tu terminal detén el servidor con Ctrl + C, ejecuta "npm run dev" nuevamente y pulsa Reintentar.'
          );
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData?.error || 'No se pudo conectar con el LLM de Agent Platform para iniciar el chat.'
        );
      }

      const data = await res.json();
      if (!data?.nextQuestion && !data?.reaction) {
        throw new Error('El LLM de Agent Platform no devolvió un escenario inicial válido.');
      }

      const topicLabel = cleanBadge(data.currentTopicBadge) || 'ESCENARIO INICIAL';
      setWorkingHypothesis(data.workingHypothesis || 'Explorando inclinación vocacional inicial');
      const { options: startOptions, cleanedQuestion: startClosingQuestion } =
        normalizeInterviewOptions(data.options, data.nextQuestion);

      setMessages([
        {
          id: `welcome-msg-${Date.now()}`,
          role: 'assistant',
          badge: `MENSAJE 1 DE ${TOTAL_EXCHANGE_MESSAGES} · ${topicLabel}`,
          reaction: data.reaction || '',
          options: startOptions,
          content: withConfidenceNote(startClosingQuestion, startOptions.length > 0),
          timestamp: 'Ahora'
        }
      ]);
    } catch (err: any) {
      setIsInitError(true);
      setErrorMsg(
        err?.message ||
          'No se pudo iniciar la conversación en vivo con Agent Platform. Revisa tu conexión e inténtalo de nuevo.'
      );
    } finally {
      setIsLlmTyping(false);
    }
  };

  useEffect(() => {
    fetchCareersFromSupabase().then(({ careers }) => {
      setCareersCatalog(careers);
    });

    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      startDynamicInterview();
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLlmTyping]);

  // Last valid (non-guardrail) assistant message in the chat stream
  const lastValidAssistantMsg = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant' && !m.isGuardrailIntervention);

  const lastValidAssistantQuestion = lastValidAssistantMsg
    ? formatMessageForHistory(lastValidAssistantMsg)
    : '';

  const validMessagesCount = messages.filter((m) => !m.isGuardrailIntervention).length;

  // Send the student's message and let Agent Platform LLM dynamically generate the next scenario/question
  const handleSendTurn = async (overrideText?: string) => {
    if (isLlmTyping || isGeneratingFinal || isInitError || lastCompletedPayload) return;

    const freeText = (typeof overrideText === 'string' ? overrideText : chatInput).trim();
    if (!freeText) {
      setErrorMsg('Escribe tu respuesta en el chat para continuar la conversación con el Orientador IA.');
      return;
    }

    setErrorMsg(null);

    // LAYER 1 GUARDRAIL: Deterministic pre-LLM check for off-topic, jailbreaks, PII, or insistence
    const guardrailCheck = evaluateVocationalGuardrails(
      freeText,
      false,
      offTopicStrikes,
      'interview'
    );

    if (!guardrailCheck.allowed) {
      const nextStrikes = offTopicStrikes + 1;
      setOffTopicStrikes(nextStrikes);

      const userBlockedMsg: InterviewChatMessage = {
        id: `user-blocked-${studentTurnNumber}-${Date.now()}`,
        role: 'user',
        badge: 'FUERA DE CONTEXTO · NO CONTABILIZADO',
        content: freeText,
        isGuardrailIntervention: true,
        timestamp: 'Ahora'
      };

      const guardrailAssistantMsg: InterviewChatMessage = {
        id: `guardrail-${studentTurnNumber}-${Date.now()}`,
        role: 'assistant',
        badge:
          nextStrikes >= 2
            ? `🛡️ GUARDRAIL · INSISTENCIA DETECTADA (#${nextStrikes})`
            : '🛡️ GUARDRAIL VOCACIONAL · FOCO DEL ASISTENTE',
        reaction: guardrailCheck.redirectMessage,
        options: lastValidAssistantMsg?.options,
        content: lastValidAssistantMsg?.content || '',
        isGuardrailIntervention: true,
        timestamp: 'Ahora'
      };

      setMessages((prev) => [...prev, userBlockedMsg, guardrailAssistantMsg]);
      setChatInput('');
      return;
    }

    // Append student message optimistically (Message 2, 4, 6, ..., 20 of 20)
    const studentMsgIndexIn20 = studentTurnNumber * 2;
    const optimisticUserMsgId = `user-${studentTurnNumber}-${Date.now()}`;
    const userMsgObj: InterviewChatMessage = {
      id: optimisticUserMsgId,
      role: 'user',
      badge: `MENSAJE ${studentMsgIndexIn20} DE ${TOTAL_EXCHANGE_MESSAGES}`,
      content: freeText,
      timestamp: 'Ahora'
    };

    const updatedMessages = [...messages, userMsgObj];
    setMessages(updatedMessages);
    setChatInput('');
    setIsLlmTyping(true);

    try {
      const validHistoryForLlm = updatedMessages
        .filter((m) => !m.isGuardrailIntervention)
        .map((m) => ({
          role: m.role,
          content: formatMessageForHistory(m)
        }));

      const res = await fetch('/api/vocational/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          alias: anonymousAlias,
          grado: selectedGrado,
          turnNumber: studentTurnNumber,
          userMessage: freeText,
          accumulatedProfile,
          workingHypothesis,
          offTopicStrikes,
          conversationHistory: validHistoryForLlm
        })
      });

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(
            'El servidor activo en localhost:3000 es una instancia anterior que aún no cargó /api/vocational/interview. En tu terminal detén el servidor con Ctrl + C, ejecuta "npm run dev" nuevamente y pulsa Reintentar.'
          );
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData?.error || 'Error al comunicarse con el LLM de Agent Platform.'
        );
      }

      const data = await res.json();
      const llmFlaggedOffTopic = Boolean(data.isOffTopicOrInvalid);
      const llmGuardrailReason = data.guardrailReason || 'Consulta fuera del contexto vocacional';

      // LAYER 2 GUARDRAIL: If Agent Platform LLM flagged the message as off-topic/derailment, DO NOT advance turn
      if (llmFlaggedOffTopic) {
        const nextStrikes = offTopicStrikes + 1;
        setOffTopicStrikes(nextStrikes);

        const llmGuardrailMsg: InterviewChatMessage = {
          id: `llm-guardrail-${studentTurnNumber}-${Date.now()}`,
          role: 'assistant',
          badge: `🛡️ GUARDRAIL IA · ${llmGuardrailReason.toUpperCase()}`,
          reaction:
            data.reaction ||
            'Mi única función es ser tu Orientador Vocacional IA en Journey. No puedo responder consultas fuera de este ámbito.',
          options: lastValidAssistantMsg?.options,
          content: lastValidAssistantMsg?.content || data.nextQuestion || '',
          isGuardrailIntervention: true,
          timestamp: 'Ahora'
        };

        setMessages((prev) => [
          ...prev.map((m) =>
            m.id === optimisticUserMsgId
              ? {
                  ...m,
                  isGuardrailIntervention: true,
                  badge: 'FUERA DE CONTEXTO · NO CONTABILIZADO'
                }
              : m
          ),
          llmGuardrailMsg
        ]);
        setIsLlmTyping(false);
        return;
      }

      // Valid vocational turn -> reset strike counter, update profile & log Q&A
      setOffTopicStrikes(0);

      const nextProfileState: AccumulatedVocationalProfile = {
        intereses: data.updatedProfile?.intereses || accumulatedProfile.intereses || freeText,
        fortalezas: data.updatedProfile?.fortalezas || accumulatedProfile.fortalezas,
        estiloTrabajo: data.updatedProfile?.estiloTrabajo || accumulatedProfile.estiloTrabajo,
        cursosFuertes: data.updatedProfile?.cursosFuertes || accumulatedProfile.cursosFuertes,
        cursosOActividadesAEvitar:
          data.updatedProfile?.cursosOActividadesAEvitar ||
          accumulatedProfile.cursosOActividadesAEvitar,
        planFamiliarModalidad:
          data.updatedProfile?.planFamiliarModalidad ||
          accumulatedProfile.planFamiliarModalidad,
        presupuestoInferidoSoles:
          Number(data.updatedProfile?.presupuestoInferidoSoles) ||
          accumulatedProfile.presupuestoInferidoSoles ||
          0,
        preocupacion: data.updatedProfile?.preocupacion || accumulatedProfile.preocupacion
      };

      setAccumulatedProfile(nextProfileState);
      if (data.workingHypothesis) {
        setWorkingHypothesis(data.workingHypothesis);
      }

      const updatedQaLog = [
        ...qaLog,
        {
          situationId: studentTurnNumber,
          question: lastValidAssistantQuestion,
          answer: freeText
        }
      ];
      setQaLog(updatedQaLog);
      setIsLlmTyping(false);

      if (studentTurnNumber < TOTAL_STUDENT_TURNS) {
        // Append LLM dynamic response + next adaptive scenario (Messages 3, 5, 7, 9, 11, 13, 15, 17, 19)
        const nextTurn = studentTurnNumber + 1;
        const topicLabel = cleanBadge(data.currentTopicBadge) || 'SIGUIENTE ESCENARIO';
        const { options: turnOptions, cleanedQuestion: turnClosingQuestion } =
          normalizeInterviewOptions(data.options, data.nextQuestion);
        const assistantMsgObj: InterviewChatMessage = {
          id: `assistant-${nextTurn}-${Date.now()}`,
          role: 'assistant',
          badge: `MENSAJE ${studentMsgIndexIn20 + 1} DE ${TOTAL_EXCHANGE_MESSAGES} · ${topicLabel}`,
          reaction: data.reaction || '',
          options: turnOptions,
          content: withConfidenceNote(turnClosingQuestion, turnOptions.length > 0),
          insight: data.extractedInsight || '',
          timestamp: 'Ahora'
        };
        setMessages((prev) => [...prev, assistantMsgObj]);
        setStudentTurnNumber(nextTurn);
      } else {
        // 20th message (Student #10) completed! Do NOT append message #21; proceed directly to 3 career recommendations
        const payload: RecommendationRequestPayload = {
          studentProfile: {
            alias: `${anonymousAlias.trim() || 'Estudiante Anónimo'} (${selectedGrado})`,
            edad: selectedGrado.includes('4') ? 15 : 16,
            grado: selectedGrado,
            ciudad:
              [selectedDistrito.trim(), selectedRegion].filter(Boolean).join(', ') || 'Perú',
            region: selectedRegion,
            distrito: selectedDistrito.trim(),
            intereses: nextProfileState.intereses || updatedQaLog[0]?.answer || '',
            fortalezas: nextProfileState.fortalezas || updatedQaLog[1]?.answer || '',
            estiloTrabajo: nextProfileState.estiloTrabajo || '',
            cursosFuertes: nextProfileState.cursosFuertes || '',
            cursosOActividadesAEvitar: nextProfileState.cursosOActividadesAEvitar || '',
            presupuestoMensualSoles: nextProfileState.presupuestoInferidoSoles || 1000,
            preferencia:
              nextProfileState.planFamiliarModalidad ||
              'Plan abierto/por definir en familia (comparar opción pública/beca, técnica de 3 años y universitaria)',
            preocupacion: nextProfileState.preocupacion || freeText,
            situationAnswers: updatedQaLog
          },
          conversationHistory: validHistoryForLlm
        };

        setLastCompletedPayload(payload);
        await generateVocationalRecommendations(payload);
      }
    } catch (err: any) {
      // Revert optimistic user message and restore text in input so student doesn't lose their message
      setMessages((prev) => prev.filter((m) => m.id !== optimisticUserMsgId));
      setChatInput(freeText);
      setIsLlmTyping(false);
      setErrorMsg(
        err?.message ||
          'Hubo un problema de conexión con Agent Platform. Tus datos siguen intactos, vuelve a enviar tu mensaje.'
      );
    }
  };

  const generateVocationalRecommendations = async (payload: RecommendationRequestPayload) => {
    setIsGeneratingFinal(true);
    setRecommendErrorMsg(null);

    try {
      const res = await fetch('/api/vocational/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentProfile: payload.studentProfile,
          careersCatalog,
          conversationHistory: payload.conversationHistory
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData?.error || 'No se pudieron generar los 3 caminos desde Agent Platform.'
        );
      }

      const data = await res.json();
      if (!data || !Array.isArray(data.recommendations) || data.recommendations.length < 3) {
        throw new Error('La respuesta de recomendaciones vocacionales llegó incompleta.');
      }

      const counselorGreeting = data.counselorGreeting || '';
      const enrichedRecommendations: RecommendedCareerPath[] = data.recommendations
        .slice(0, 3)
        .map((rec: any, index: number) => {
          const found =
            careersCatalog.find((c) => c.id === rec.careerId) ||
            careersCatalog.find(
              (c) => c.nombre.toLowerCase() === (rec.nombre || '').toLowerCase()
            ) ||
            careersCatalog[index];

          return {
            careerId: found.id,
            nombre: found.nombre,
            tipo: found.tipo,
            area: found.area,
            duracion_anios: found.duracion_anios,
            pension_mensual_min_soles_ref: found.pension_mensual_min_soles_ref,
            pension_mensual_max_soles_ref: found.pension_mensual_max_soles_ref,
            requisitos: found.requisitos,
            cursos_relacionados: found.cursos_relacionados,
            intereses_afines: found.intereses_afines,
            salidas_laborales: found.salidas_laborales,
            affinityScore: rec.affinityScore || 94 - index * 3,
            badgeLabel: rec.badgeLabel || `Camino ${index + 1} · Recomendado`,
            whyItFitsStudent: rec.whyItFitsStudent,
            familyPeaceOfMind: rec.familyPeaceOfMind,
            suggestedJobRoles:
              Array.isArray(rec.suggestedJobRoles) && rec.suggestedJobRoles.length > 0
                ? rec.suggestedJobRoles
                : found.salidas_laborales.split(';').map((s) => s.trim())
          };
        });

      const firstCareer = enrichedRecommendations[0];
      const sp = payload.studentProfile;

      const finalOnboardingData: OnboardingData = {
        fullName: sp.alias,
        email: 'anonimo@journey.vocacional',
        career: firstCareer.nombre,
        stage: 'estudiante',
        areaOfInterest: firstCareer.area,
        objective: 'Orientación Vocacional Secundaria',
        industry: firstCareer.area,
        currentPosition: '',
        profileId: sp.profileId,
        edad: sp.edad,
        grado: sp.grado,
        ciudad: sp.ciudad,
        region: sp.region || selectedRegion,
        distrito: sp.distrito ?? selectedDistrito.trim(),
        intereses: sp.intereses,
        fortalezas: sp.fortalezas,
        estiloTrabajo: sp.estiloTrabajo,
        cursosFuertes: sp.cursosFuertes,
        cursosOActividadesAEvitar: sp.cursosOActividadesAEvitar,
        presupuestoMensualSoles: sp.presupuestoMensualSoles,
        preferencia: sp.preferencia,
        preocupacion: sp.preocupacion,
        counselorGreeting,
        recommendedPaths: enrichedRecommendations,
        situationAnswers: sp.situationAnswers
      };

      setIsGeneratingFinal(false);
      onSubmit(finalOnboardingData);
    } catch (err: any) {
      setIsGeneratingFinal(false);
      setRecommendErrorMsg(
        err?.message ||
          'Ocurrió un error al generar tu Mesa de Decisión con Agent Platform. No perdiste tus 20 mensajes, puedes reintentarlo ahora.'
      );
    }
  };

  const progressPercentage = Math.round(
    (Math.max(1, validMessagesCount) / TOTAL_EXCHANGE_MESSAGES) * 100
  );

  if (isGeneratingFinal) {
    return (
      <div className="mx-auto max-w-3xl bg-[#FFFFFF] border-2 border-brand-charcoal p-8 sm:p-12 shadow-[6px_6px_0px_rgba(51,49,51,1)] relative overflow-hidden text-center">
        <CornerCuts size={16} color="text-brand-bg" />
        <div className="inline-flex p-4 bg-brand-light-blue border-2 border-brand-charcoal shadow-[3px_3px_0px_rgba(51,49,51,1)] mb-6">
          <Sparkles className="h-8 w-8 text-brand-blue animate-spin" />
        </div>
        <h3 className="text-xl sm:text-2xl font-black uppercase text-brand-charcoal">
          El LLM de Agent Platform está infiriendo tus 3 caminos tras los 20 mensajes...
        </h3>
        <p className="text-xs sm:text-sm text-brand-charcoal/70 mt-2 max-w-lg mx-auto font-medium">
          Cruzando toda nuestra conversación (tus intereses, fortalezas, estilo de trabajo, cursos fuertes, lo que prefieres evitar y el plan en casa) con las{' '}
          <strong>40 carreras universitarias y técnicas</strong>.
        </p>
        <div className="w-full max-w-md mx-auto bg-brand-bg border-2 border-brand-charcoal h-3 mt-8 overflow-hidden">
          <div className="bg-brand-blue h-full w-3/4 animate-pulse border-r border-brand-charcoal" />
        </div>
      </div>
    );
  }

  return (
    <div
      id="onboarding-card"
      className="mx-auto max-w-3xl bg-[#FFFFFF] border-2 border-brand-charcoal p-4 sm:p-7 shadow-[6px_6px_0px_rgba(51,49,51,1)] relative overflow-hidden"
    >
      <CornerCuts size={16} color="text-brand-bg" />

      {/* Top Chat Window Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 mb-4 border-b-2 border-brand-charcoal/15">
        <div className="flex items-center gap-2.5">
          <div className="bg-brand-blue text-white p-2 border-2 border-brand-charcoal relative">
            <Bot className="h-4 w-4" />
            <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 bg-emerald-500 border border-brand-charcoal rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-black uppercase font-mono text-brand-charcoal">
                Conversación Dinámica con tu Orientador IA
              </span>
              <span className="text-[9px] font-mono font-black uppercase bg-brand-light-blue text-brand-blue border border-brand-blue/30 px-1.5 py-0.5">
                Agent Platform LLM
              </span>
            </div>
            <p className="text-[10px] font-mono text-brand-charcoal/60">
              Cada respuesta tuya crea el siguiente escenario · En 20 mensajes (10 míos y 10 tuyos) inferimos tus 3 caminos
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
          <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-600/40 px-2 py-1 text-[10px] font-mono font-bold text-amber-800 uppercase">
            <ShieldAlert className="h-3.5 w-3.5" /> Guardrails Activos
          </span>
          <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-600/30 px-2.5 py-1 text-[10px] font-mono font-bold text-emerald-700 uppercase">
            <ShieldCheck className="h-3.5 w-3.5" /> Sin datos personales
          </span>
        </div>
      </div>

      {/* Anonymous Alias, Grade, Region & District Bar */}
      <div className="mb-4 bg-brand-bg border-2 border-brand-charcoal p-3 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex-1">
            <label className="block text-[9px] font-black font-mono uppercase text-brand-charcoal/70 mb-1">
              TU APODO O ALIAS ANÓNIMO EN EL CHAT
            </label>
            <input
              type="text"
              value={anonymousAlias}
              onChange={(e) => setAnonymousAlias(e.target.value)}
              className="w-full border-2 border-brand-charcoal bg-white px-3 py-1 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
              placeholder="Ej. Explorador Gamer, Creativa16..."
            />
          </div>
          <div>
            <label className="block text-[9px] font-black font-mono uppercase text-brand-charcoal/70 mb-1">
              GRADO ESCOLAR
            </label>
            <div className="flex gap-1.5">
              {['4.° de secundaria', '5.° de secundaria'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGrado(g)}
                  className={`px-2.5 py-1 text-[10px] font-mono font-black uppercase border-2 border-brand-charcoal cursor-pointer ${
                    selectedGrado === g
                      ? 'bg-brand-blue text-white'
                      : 'bg-white text-brand-charcoal'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-brand-charcoal/15 pt-2.5">
          <div>
            <label
              htmlFor="onboarding-region-select"
              className="block text-[9px] font-black font-mono uppercase text-brand-charcoal/70 mb-1"
            >
              REGIÓN (PARA BUSCAR UNIVERSIDADES CERCANAS)
            </label>
            <select
              id="onboarding-region-select"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full border-2 border-brand-charcoal bg-white px-2.5 py-1 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
            >
              <option value="">— Selecciona tu región —</option>
              {PERU_REGIONS.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="onboarding-distrito-input"
              className="block text-[9px] font-black font-mono uppercase text-brand-charcoal/70 mb-1"
            >
              DISTRITO O PROVINCIA (OPCIONAL)
            </label>
            <input
              id="onboarding-distrito-input"
              type="text"
              value={selectedDistrito}
              onChange={(e) => setSelectedDistrito(e.target.value)}
              className="w-full border-2 border-brand-charcoal bg-white px-3 py-1 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
              placeholder="Ej. Los Olivos, San Juan de Lurigancho, Trujillo..."
            />
          </div>
        </div>
      </div>

      {/* 20-Message Dynamic Progress Bar */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-black font-mono uppercase tracking-wider text-brand-blue bg-brand-light-blue border border-brand-blue/30 px-2.5 py-0.5">
          [ CONVERSACIÓN GENERADA POR IA · TURNO {studentTurnNumber} DE {TOTAL_STUDENT_TURNS} ]
        </span>
        <span className="text-[10px] font-mono font-bold text-brand-charcoal/70">
          {validMessagesCount} de {TOTAL_EXCHANGE_MESSAGES} mensajes intercambiados
        </span>
      </div>

      <div className="w-full bg-[#FFFFFF] border-2 border-brand-charcoal h-2 mb-3 overflow-hidden relative">
        <motion.div
          className="bg-brand-blue h-full border-r border-brand-charcoal"
          initial={{ width: '5%' }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.25 }}
        />
      </div>

      {/* Live Discovered Profile Pills */}
      {(accumulatedProfile.intereses ||
        accumulatedProfile.fortalezas ||
        accumulatedProfile.estiloTrabajo ||
        accumulatedProfile.cursosFuertes ||
        accumulatedProfile.cursosOActividadesAEvitar ||
        accumulatedProfile.planFamiliarModalidad) && (
        <div className="mb-3 bg-brand-light-blue/30 border border-brand-charcoal/30 px-3 py-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-mono font-black uppercase text-brand-blue mr-1">
            🧠 Lo que la IA va descubriendo:
          </span>
          {accumulatedProfile.intereses && (
            <span className="text-[9px] font-mono font-bold bg-white border border-brand-charcoal px-2 py-0.5 text-brand-charcoal">
              🎯 Interés detectado
            </span>
          )}
          {accumulatedProfile.fortalezas && (
            <span className="text-[9px] font-mono font-bold bg-white border border-brand-charcoal px-2 py-0.5 text-brand-charcoal">
              ⚡ Rol práctico
            </span>
          )}
          {accumulatedProfile.estiloTrabajo && (
            <span className="text-[9px] font-mono font-bold bg-white border border-brand-charcoal px-2 py-0.5 text-brand-charcoal">
              🏢 Entorno: {accumulatedProfile.estiloTrabajo.slice(0, 24)}
            </span>
          )}
          {accumulatedProfile.cursosFuertes && (
            <span className="text-[9px] font-mono font-bold bg-white border border-brand-charcoal px-2 py-0.5 text-brand-charcoal">
              📚 Cursos: {accumulatedProfile.cursosFuertes.slice(0, 26)}
            </span>
          )}
          {accumulatedProfile.cursosOActividadesAEvitar && (
            <span className="text-[9px] font-mono font-bold bg-rose-50 border border-rose-600/40 px-2 py-0.5 text-rose-800">
              🚫 Evitar: {accumulatedProfile.cursosOActividadesAEvitar.slice(0, 24)}
            </span>
          )}
          {accumulatedProfile.planFamiliarModalidad && (
            <span className="text-[9px] font-mono font-bold bg-emerald-50 border border-emerald-700/40 px-2 py-0.5 text-emerald-800">
              🏠 {accumulatedProfile.planFamiliarModalidad.slice(0, 32)}
            </span>
          )}
        </div>
      )}

      {/* LIVE CONVERSATION STREAM */}
      <div className="bg-brand-bg/60 border-2 border-brand-charcoal p-3.5 sm:p-4 max-h-[420px] min-h-[220px] overflow-y-auto space-y-3.5 mb-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isAssistant = msg.role === 'assistant';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex items-start gap-2.5 ${
                  isAssistant ? 'justify-start' : 'justify-end'
                }`}
              >
                {isAssistant && (
                  <div className="bg-brand-blue text-white border-2 border-brand-charcoal p-1.5 shrink-0 mt-0.5">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[82%] border-2 p-3.5 relative ${
                    msg.isGuardrailIntervention
                      ? 'bg-amber-50/90 border-amber-700 text-brand-charcoal shadow-[3px_3px_0px_rgba(180,83,9,1)]'
                      : isAssistant
                      ? 'bg-white border-brand-charcoal text-brand-charcoal shadow-[3px_3px_0px_rgba(51,49,51,1)]'
                      : 'bg-brand-charcoal border-brand-charcoal text-white shadow-[3px_3px_0px_rgba(0,66,255,1)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[9px] font-mono font-black uppercase ${
                        msg.isGuardrailIntervention
                          ? 'text-amber-800'
                          : isAssistant
                          ? 'text-brand-blue'
                          : 'text-brand-light-blue'
                      }`}
                    >
                      {msg.isGuardrailIntervention
                        ? '🛡️ Guardrail Vocacional · Protección de Contexto'
                        : isAssistant
                        ? '🤖 Orientador IA · Agent Platform'
                        : `🧑 ${anonymousAlias || 'Estudiante'} (${selectedGrado})`}
                    </span>
                    {msg.badge && (
                      <span
                        className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 border ${
                          msg.isGuardrailIntervention
                            ? 'bg-amber-100 text-amber-900 border-amber-700/50'
                            : isAssistant
                            ? 'bg-brand-light-blue text-brand-blue border-brand-blue/30'
                            : 'bg-white/15 text-white border-white/30'
                        }`}
                      >
                        {msg.badge}
                      </span>
                    )}
                  </div>

                  {/* Concise LLM bridge & scenario intro */}
                  {msg.reaction && (
                    <p
                      className={`text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line ${
                        msg.isGuardrailIntervention && (msg.options?.length || msg.content)
                          ? 'text-brand-charcoal mb-2 pb-2 border-b border-amber-700/20'
                          : 'text-brand-charcoal'
                      }`}
                    >
                      {msg.reaction}
                    </p>
                  )}

                  {/* Structured Option A / Option B bullet list */}
                  {isAssistant && msg.options && msg.options.length > 0 && (
                    <ul className="my-2.5 space-y-1.5 border-l-2 border-brand-blue/40 pl-3">
                      {msg.options.map((opt, idx) => (
                        <li
                          key={`${msg.id}-opt-${idx}`}
                          className="text-xs sm:text-sm leading-snug text-brand-charcoal/90"
                        >
                          <span className="font-black text-brand-charcoal">
                            - {opt.label}:
                          </span>{' '}
                          <span className="font-medium">{opt.description}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Closing open question or user answer */}
                  {msg.content && (
                    <p
                      className={`text-xs sm:text-sm leading-snug whitespace-pre-line ${
                        isAssistant
                          ? 'font-black text-brand-charcoal mt-2'
                          : 'font-medium text-white'
                      }`}
                    >
                      {msg.content}
                    </p>
                  )}

                  {msg.insight && (
                    <div className="mt-2 inline-flex items-center gap-1 bg-emerald-50 border border-emerald-600/30 px-2 py-0.5 text-[9px] font-mono font-bold text-emerald-800">
                      ✓ Inferido por IA: {msg.insight}
                    </div>
                  )}
                </div>

                {!isAssistant && (
                  <div className="bg-brand-charcoal text-white border-2 border-brand-charcoal p-1.5 shrink-0 mt-0.5">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing indicator while waiting for Agent Platform LLM */}
        {isLlmTyping && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2.5"
          >
            <div className="bg-brand-blue text-white border-2 border-brand-charcoal p-1.5 shrink-0">
              <Sparkles className="h-3.5 w-3.5 animate-spin" />
            </div>
            <div className="bg-white border-2 border-brand-charcoal px-3.5 py-2.5 text-xs font-mono font-bold text-brand-blue shadow-[2px_2px_0px_rgba(51,49,51,1)]">
              {messages.length === 0
                ? 'Conectando con Agent Platform para crear tu primer escenario...'
                : 'El Orientador IA (Agent Platform) está pensando el siguiente escenario...'}
            </div>
          </motion.div>
        )}

        {/* Retry box if initial connection failed */}
        {isInitError && !isLlmTyping && (
          <div className="bg-red-50 border-2 border-red-600 p-4 text-center space-y-3">
            <p className="text-xs font-mono font-bold text-red-700">
              ⚠️ {errorMsg || 'No se pudo iniciar el chat con Agent Platform.'}
            </p>
            <button
              type="button"
              onClick={startDynamicInterview}
              className="brutalist-button brutalist-button-primary text-xs py-2 px-4 font-mono font-black uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reintentar conexión con Agent Platform
            </button>
          </div>
        )}

        {/* Retry box if final 3-path recommendation failed after 20 messages */}
        {recommendErrorMsg && lastCompletedPayload && (
          <div className="bg-red-50 border-2 border-red-600 p-4 text-center space-y-3">
            <p className="text-xs font-mono font-bold text-red-700">
              ⚠️ {recommendErrorMsg}
            </p>
            <button
              type="button"
              onClick={() => generateVocationalRecommendations(lastCompletedPayload)}
              className="brutalist-button brutalist-button-primary text-xs py-2.5 px-5 font-mono font-black uppercase inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reintentar generación de mis 3 Caminos con Agent Platform
            </button>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* PRIMARY CHAT INPUT BOX */}
      <div className="bg-brand-bg border-2 border-brand-charcoal p-3">
        <label className="block text-[10px] font-black font-mono uppercase text-brand-charcoal/80 mb-1.5">
          💬 Responde con tus propias palabras (Mensaje {studentTurnNumber * 2} de {TOTAL_EXCHANGE_MESSAGES}):
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            disabled={isLlmTyping || isInitError || Boolean(lastCompletedPayload)}
            value={chatInput}
            onChange={(e) => {
              setErrorMsg(null);
              setChatInput(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSendTurn();
              }
            }}
            placeholder="Escribe aquí tu respuesta y presiona Enter..."
            className="flex-1 border-2 border-brand-charcoal bg-white px-3.5 py-2.5 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none disabled:opacity-50"
          />
          <button
            type="button"
            disabled={isLlmTyping || isInitError || Boolean(lastCompletedPayload)}
            onClick={() => handleSendTurn()}
            className="brutalist-button brutalist-button-primary text-xs py-2.5 px-5 font-mono font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <CornerCuts size={6} color="text-brand-blue" />
            <Send className="h-3.5 w-3.5" />
            {studentTurnNumber === TOTAL_STUDENT_TURNS
              ? 'Enviar (20/20) y Ver mis 3 Caminos'
              : 'Enviar'}
          </button>
        </div>
      </div>

      {errorMsg && !isInitError && (
        <p className="mt-3 text-red-600 font-mono text-xs font-bold bg-red-50 border-2 border-red-600 p-2.5">
          ⚠️ {errorMsg}
        </p>
      )}

      {/* Footer Actions */}
      <div className="mt-5 pt-3.5 border-t-2 border-brand-charcoal/20 flex justify-between items-center">
        <button
          type="button"
          onClick={onCancel}
          className="brutalist-button brutalist-button-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 uppercase"
        >
          <CornerCuts size={6} color="text-white" />
          <ArrowLeft className="h-3.5 w-3.5" />
          Cerrar
        </button>

        {(studentTurnNumber > 1 || messages.length > 1) && (
          <button
            type="button"
            disabled={isLlmTyping || isGeneratingFinal}
            onClick={startDynamicInterview}
            className="text-[10px] font-mono font-black uppercase text-brand-charcoal/70 hover:text-brand-blue flex items-center gap-1 cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="h-3 w-3" /> Nueva conversación
          </button>
        )}
      </div>
    </div>
  );
}
