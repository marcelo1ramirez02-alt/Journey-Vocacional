import React, { useState } from 'react';
import {
  Sparkles,
  Scale,
  Clock,
  DollarSign,
  GraduationCap,
  Briefcase,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  Send,
  ShieldCheck,
  ShieldAlert,
  GitBranch,
  RotateCcw,
  Users,
  HeartHandshake
} from 'lucide-react';
import { OnboardingData, RecommendedCareerPath } from '../types';
import { evaluateVocationalGuardrails } from '../lib/vocationalGuardrails';
import CornerCuts from './CornerCuts';

interface VocationalDecisionTableProps {
  onboardingData: OnboardingData;
  activeCareerName: string;
  onSelectCareerForRoadmap: (path: RecommendedCareerPath) => void;
  onReset: () => void;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
  isGuardrailIntervention?: boolean;
}

export default function VocationalDecisionTable({
  onboardingData,
  activeCareerName,
  onSelectCareerForRoadmap,
  onReset
}: VocationalDecisionTableProps) {
  const paths = onboardingData.recommendedPaths || [];
  const budget = onboardingData.presupuestoMensualSoles || 800;

  const firstPathName = paths[0]?.nombre || 'Ingeniería de Software';
  const secondPathName = paths[1]?.nombre || 'Desarrollo de Software';

  const defaultSuggestedQuestions = [
    `¿Cuál es la diferencia entre ${firstPathName} (${paths[0]?.duracion_anios || 5} años) y ${secondPathName} (${paths[1]?.duracion_anios || 3} años)?`,
    `¿Cuáles serían mis puestos laborales reales en ${activeCareerName} según lo que me gusta?`,
    `¿Cómo podemos financiar o postular a una opción pública/beca con nuestro presupuesto de S/ ${budget}/mes?`,
    `¿Qué le puedo explicar a mi familia si les preocupa "${onboardingData.preocupacion || 'la salida laboral'}"?`
  ];

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        onboardingData.counselorGreeting ||
        `¡Hola! Aquí tienes tu Mesa de Decisión con 3 caminos seleccionados de las 40 carreras oficiales. Recuerda que yo te oriento con datos claros, pero la decisión final la tomas tú con tu familia. ¿Qué te gustaría comparar o preguntar sobre los puestos laborales?`
    }
  ]);
  const [questionInput, setQuestionInput] = useState<string>('');
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>(defaultSuggestedQuestions);
  const [offTopicStrikes, setOffTopicStrikes] = useState<number>(0);

  const buildLocalFallbackAnswer = (q: string): string => {
    const lower = q.toLowerCase();
    const p1 = paths[0];
    const p2 = paths[1] || paths[0];
    const p3 = paths[2] || paths[0];

    if (lower.includes('diferencia') && p1 && p2) {
      return `La diferencia principal está en el tiempo, costo y enfoque: **${p1.nombre}** (${p1.tipo}, ${p1.duracion_anios} años, pensión S/ ${p1.pension_mensual_min_soles_ref} a S/ ${p1.pension_mensual_max_soles_ref}) te da una formación más amplia si apuntas a cargos de gestión o investigación; mientras que **${p2.nombre}** (${p2.tipo}, ${p2.duracion_anios} años, pensión S/ ${p2.pension_mensual_min_soles_ref} a S/ ${p2.pension_mensual_max_soles_ref}) va directo a la práctica desde el primer ciclo para que empieces a trabajar y ganar experiencia más rápido.`;
    }

    if (lower.includes('puesto') || lower.includes('trabaj') || lower.includes('salida')) {
      const activePath = paths.find((p) => p.nombre === activeCareerName) || p1;
      if (activePath) {
        return `En **${activePath.nombre}**, según tus intereses en *${onboardingData.intereses || activePath.intereses_afines}*, podrías empezar como practicante o asistente en: **${activePath.salidas_laborales.replace(/;/g, ', ')}**. Abajo en el Árbol de Carrera interactivo puedes hacer clic en cada puesto (Practicante ➔ Junior ➔ Especialista) para ver qué herramientas usarías en tu día a día.`;
      }
    }

    if (lower.includes('presupuesto') || lower.includes('beca') || lower.includes('públic') || lower.includes('familia')) {
      return `Con un presupuesto familiar de **S/ ${budget}/mes**, tienes opciones muy seguras: las carreras que muestran pensión mínima **S/ 0** están disponibles en universidades o institutos públicos (solo pagas matrícula/admisión) o puedes postular a **Beca 18 de Pronabec** si tienes buen rendimiento (${onboardingData.cursosFuertes || 'notas A/AD'}). Además, los programas técnicos de 3 años permiten trabajar medio tiempo mucho antes.`;
    }

    return `Comparando tus 3 caminos (**${p1?.nombre}**, **${p2?.nombre}** y **${p3?.nombre}**): todos conectan con tus fortalezas en *${onboardingData.cursosFuertes || 'el colegio'}*. Te sugiero elegir arriba cuál de los 3 quieres inspeccionar a fondo para que el Mapa de Puestos Laborales de abajo te muestre los roles exactos desde el primer empleo.`;
  };

  const handleAskQuestion = async (customQ?: string) => {
    const q = (customQ !== undefined ? customQ : questionInput).trim();
    if (!q || isAsking) return;

    const updatedHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: q }];
    setChatHistory(updatedHistory);
    setQuestionInput('');

    // LAYER 1 GUARDRAIL: Deterministic pre-LLM check for off-topic, jailbreaks, PII, or insistence
    const guardrailCheck = evaluateVocationalGuardrails(
      q,
      customQ !== undefined,
      offTopicStrikes,
      'decision_table'
    );

    if (!guardrailCheck.allowed) {
      const nextStrikes = offTopicStrikes + 1;
      setOffTopicStrikes(nextStrikes);
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: guardrailCheck.redirectMessage,
          isGuardrailIntervention: true
        }
      ]);
      return;
    }

    setIsAsking(true);

    try {
      const res = await fetch('/api/vocational/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          offTopicStrikes,
          studentProfile: {
            alias: onboardingData.fullName,
            edad: onboardingData.edad,
            grado: onboardingData.grado,
            ciudad: onboardingData.ciudad,
            intereses: onboardingData.intereses,
            fortalezas: onboardingData.fortalezas,
            cursosFuertes: onboardingData.cursosFuertes,
            presupuestoMensualSoles: onboardingData.presupuestoMensualSoles,
            preferencia: onboardingData.preferencia,
            preocupacion: onboardingData.preocupacion
          },
          recommendedPaths: paths,
          chatHistory: updatedHistory
        })
      });

      if (!res.ok) throw new Error('Fallback local answer');
      const data = await res.json();
      if (data && data.reply) {
        const flaggedOffTopic = Boolean(data.isOffTopic) && customQ === undefined;
        if (flaggedOffTopic) {
          setOffTopicStrikes((prev) => prev + 1);
        } else {
          setOffTopicStrikes(0);
        }

        setChatHistory((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.reply,
            isGuardrailIntervention: flaggedOffTopic
          }
        ]);
        if (Array.isArray(data.suggestedFollowUps) && data.suggestedFollowUps.length > 0) {
          setSuggestedQuestions(data.suggestedFollowUps.slice(0, 3));
        }
      } else {
        throw new Error('Respuesta vacía');
      }
    } catch (_) {
      setOffTopicStrikes(0);
      const fallbackReply = buildLocalFallbackAnswer(q);
      setChatHistory((prev) => [...prev, { role: 'assistant', content: fallbackReply }]);
    } finally {
      setIsAsking(false);
    }
  };

  if (paths.length === 0) return null;

  return (
    <div className="mb-10 space-y-6">
      {/* 1. STUDENT PROFILE & ORIENTATION BANNER */}
      <div className="bg-white border-2 border-brand-charcoal p-5 sm:p-6 shadow-[6px_6px_0px_rgba(51,49,51,1)] relative overflow-hidden">
        <CornerCuts size={14} color="text-brand-bg" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b-2 border-brand-charcoal/10 pb-4 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono font-black uppercase bg-brand-blue text-white px-2.5 py-0.5 border border-brand-charcoal flex items-center gap-1">
                <Scale className="h-3 w-3" /> [ MESA DE DECISIÓN · TUS 3 CAMINOS POSIBLES ]
              </span>
              <span className="text-[10px] font-mono font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-600/30 px-2.5 py-0.5 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> La herramienta orienta, tú decides
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase text-brand-charcoal tracking-tight">
              Resultados Vocacionales para:{' '}
              <span className="text-brand-blue">{onboardingData.fullName}</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="brutalist-button brutalist-button-secondary text-xs py-2 px-4 flex items-center gap-1.5 uppercase font-mono font-black self-start lg:self-auto"
          >
            <CornerCuts size={6} color="text-white" />
            <RotateCcw className="h-3.5 w-3.5" />
            Volver a Explorar Situaciones
          </button>
        </div>

        {/* Summary Pills of Detected Strengths & Family Context */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-brand-bg border-2 border-brand-charcoal p-3">
            <span className="text-[9px] font-mono font-black uppercase text-brand-blue block">
              🎯 Tus Intereses y Fortalezas
            </span>
            <p className="font-bold text-brand-charcoal mt-0.5 line-clamp-2">
              {onboardingData.intereses} · {onboardingData.fortalezas}
            </p>
          </div>
          <div className="bg-brand-bg border-2 border-brand-charcoal p-3">
            <span className="text-[9px] font-mono font-black uppercase text-purple-700 block">
              📚 Cursos Fuertes del Cole
            </span>
            <p className="font-bold text-brand-charcoal mt-0.5 line-clamp-2">
              {onboardingData.cursosFuertes || 'Matemática y Comunicación'}
            </p>
          </div>
          <div className="bg-brand-bg border-2 border-brand-charcoal p-3">
            <span className="text-[9px] font-mono font-black uppercase text-emerald-700 block">
              💰 Presupuesto Familiar Ref.
            </span>
            <p className="font-bold text-brand-charcoal mt-0.5">
              Hasta S/ {budget} / mes ({onboardingData.preferencia || 'abierto a opciones'})
            </p>
          </div>
          <div className="bg-brand-bg border-2 border-brand-charcoal p-3">
            <span className="text-[9px] font-mono font-black uppercase text-rose-600 block">
              👨‍👩‍👧 Preocupación que Resolvemos
            </span>
            <p className="font-bold text-brand-charcoal mt-0.5 line-clamp-2">
              "{onboardingData.preocupacion || 'Elegir con seguridad y salida laboral'}"
            </p>
          </div>
        </div>
      </div>

      {/* 2. SIDE-BY-SIDE COMPARISON TABLE ("MESA DE DECISIÓN" - 3 CAMINOS) */}
      <div className="bg-white border-2 border-brand-charcoal shadow-[6px_6px_0px_rgba(51,49,51,1)] overflow-hidden">
        <div className="bg-brand-charcoal text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-brand-light-blue" />
            <h3 className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider">
              Comparador Lado a Lado ("Mesa de Decisión" · 3 Caminos Recomendados)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-brand-light-blue">
            Haz clic en cualquier camino para cargar abajo su Mapa de Puestos Laborales
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[760px]">
            <thead>
              <tr className="border-b-2 border-brand-charcoal bg-brand-bg">
                <th className="p-4 w-44 border-r-2 border-brand-charcoal font-mono text-[10px] font-black uppercase text-brand-charcoal/70">
                  Criterio de Decisión
                </th>
                {paths.map((path, idx) => {
                  const isActive = path.nombre === activeCareerName;
                  const isTech = path.tipo.toLowerCase().includes('técnico');
                  return (
                    <th
                      key={path.careerId}
                      onClick={() => onSelectCareerForRoadmap(path)}
                      className={`p-4 border-r-2 last:border-r-0 border-brand-charcoal align-top cursor-pointer transition-colors ${
                        isActive ? 'bg-brand-light-blue/70' : 'bg-white hover:bg-brand-light-blue/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 bg-brand-charcoal text-white">
                          CAMINO {idx + 1} · {path.affinityScore}% AFINIDAD
                        </span>
                        <span
                          className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 border ${
                            isTech
                              ? 'bg-emerald-500/15 text-emerald-800 border-emerald-600/40'
                              : 'bg-brand-blue/10 text-brand-blue border-brand-blue/30'
                          }`}
                        >
                          {path.tipo}
                        </span>
                      </div>
                      <div className="text-base font-black uppercase text-brand-charcoal flex items-center justify-between gap-2">
                        <span>{path.nombre}</span>
                        {isActive && (
                          <CheckCircle2 className="h-4.5 w-4.5 text-brand-blue shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] font-mono font-bold text-brand-charcoal/60 mt-0.5">
                        Área: {path.area}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-brand-charcoal text-xs">
              {/* Row 1: Why it fits the 16yo student */}
              <tr>
                <td className="p-3.5 border-r-2 border-brand-charcoal bg-brand-bg font-mono text-[10px] font-black uppercase text-brand-blue">
                  👦 ¿Por qué encaja contigo? (16 años)
                </td>
                {paths.map((path) => (
                  <td
                    key={`${path.careerId}-why`}
                    className="p-3.5 border-r-2 last:border-r-0 border-brand-charcoal align-top leading-relaxed font-medium text-brand-charcoal"
                  >
                    {path.whyItFitsStudent}
                  </td>
                ))}
              </tr>

              {/* Row 2: Family Peace of Mind & Budget */}
              <tr>
                <td className="p-3.5 border-r-2 border-brand-charcoal bg-brand-bg font-mono text-[10px] font-black uppercase text-emerald-700">
                  👨‍👩‍👧 Para tu Familia y Presupuesto
                </td>
                {paths.map((path) => {
                  const fitsMin = path.pension_mensual_min_soles_ref <= budget;
                  return (
                    <td
                      key={`${path.careerId}-family`}
                      className="p-3.5 border-r-2 last:border-r-0 border-brand-charcoal align-top leading-relaxed text-brand-charcoal"
                    >
                      <div className="mb-1.5 flex items-center gap-1.5">
                        <span
                          className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 border ${
                            fitsMin
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-600/40'
                              : 'bg-amber-50 text-amber-800 border-amber-600/40'
                          }`}
                        >
                          {path.pension_mensual_min_soles_ref === 0
                            ? '✓ Opción Pública S/ 0 o Beca'
                            : fitsMin
                            ? '✓ Dentro de tu presupuesto'
                            : '⚡ Requiere Beca / Crédito'}
                        </span>
                      </div>
                      <p className="font-medium">{path.familyPeaceOfMind}</p>
                    </td>
                  );
                })}
              </tr>

              {/* Row 3: Duration & Monthly Cost */}
              <tr>
                <td className="p-3.5 border-r-2 border-brand-charcoal bg-brand-bg font-mono text-[10px] font-black uppercase text-brand-charcoal">
                  ⏱️ Duración y Costo Referencial
                </td>
                {paths.map((path) => (
                  <td
                    key={`${path.careerId}-cost`}
                    className="p-3.5 border-r-2 last:border-r-0 border-brand-charcoal align-top font-mono"
                  >
                    <div className="font-black text-brand-charcoal flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-purple-600" />
                      {path.duracion_anios} años ({path.tipo})
                    </div>
                    <div className="font-bold text-brand-blue flex items-center gap-1.5 mt-1">
                      <DollarSign className="h-3.5 w-3.5" />
                      Pensión: S/ {path.pension_mensual_min_soles_ref} a S/{' '}
                      {path.pension_mensual_max_soles_ref} / mes
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 4: Requirements & School Courses */}
              <tr>
                <td className="p-3.5 border-r-2 border-brand-charcoal bg-brand-bg font-mono text-[10px] font-black uppercase text-brand-charcoal">
                  📋 Requisitos y Cursos del Cole
                </td>
                {paths.map((path) => (
                  <td
                    key={`${path.careerId}-req`}
                    className="p-3.5 border-r-2 last:border-r-0 border-brand-charcoal align-top"
                  >
                    <div className="text-[11px] font-bold text-brand-charcoal mb-2">
                      {path.requisitos}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {path.cursos_relacionados.split(';').map((c) => (
                        <span
                          key={c.trim()}
                          className="text-[9px] font-mono font-bold bg-brand-bg border border-brand-charcoal px-2 py-0.5"
                        >
                          {c.trim()}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 5: Job Outcomes & Action Button to Load Roadmap */}
              <tr>
                <td className="p-3.5 border-r-2 border-brand-charcoal bg-brand-bg font-mono text-[10px] font-black uppercase text-brand-blue">
                  💼 Salidas y Puestos Laborales
                </td>
                {paths.map((path) => {
                  const isActive = path.nombre === activeCareerName;
                  return (
                    <td
                      key={`${path.careerId}-jobs`}
                      className="p-3.5 border-r-2 last:border-r-0 border-brand-charcoal align-top"
                    >
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {path.salidas_laborales.split(';').map((role) => (
                          <span
                            key={role.trim()}
                            className="text-[9px] font-mono font-bold bg-brand-light-blue text-brand-blue border border-brand-blue/30 px-2 py-0.5"
                          >
                            {role.trim()}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCareerForRoadmap(path)}
                        className={`w-full brutalist-button text-[10px] py-2 px-3 font-mono font-black uppercase flex items-center justify-center gap-1.5 ${
                          isActive
                            ? 'bg-brand-blue text-white'
                            : 'bg-white text-brand-charcoal hover:bg-brand-light-blue'
                        }`}
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        {isActive
                          ? 'Viendo Mapa y Puestos Abajo'
                          : `Explorar Puestos de ${path.nombre}`}
                      </button>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. INTERACTIVE FOLLOW-UP CHATBOT ON THE DECISION TABLE */}
      <div className="bg-white border-2 border-brand-charcoal p-5 sm:p-6 shadow-[6px_6px_0px_rgba(0,66,255,1)] relative overflow-hidden">
        <CornerCuts size={12} color="text-brand-bg" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-brand-charcoal/10">
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue text-white p-1.5 border border-brand-charcoal">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-black uppercase text-brand-charcoal font-mono">
                Pregúntale al Orientador IA sobre tus 3 Caminos o Puestos Laborales
              </h4>
              <p className="text-[11px] text-brand-charcoal/70 font-medium">
                Resuelve dudas entre carreras de 5 años vs. técnicas de 3 años, sueldos iniciales o de qué trata cada trabajo.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase bg-amber-50 text-amber-800 px-2 py-1 border border-amber-600/40">
              <ShieldAlert className="h-3 w-3" /> Guardrails Activos
            </span>
            <span className="text-[9px] font-mono font-bold uppercase bg-brand-light-blue text-brand-blue px-2.5 py-1 border border-brand-blue/30">
              Respuestas en lenguaje simple
            </span>
          </div>
        </div>

        {/* Chat Messages Feed */}
        <div className="max-h-60 overflow-y-auto space-y-3 mb-4 pr-1">
          {chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3.5 border-2 text-xs leading-relaxed ${
                msg.isGuardrailIntervention
                  ? 'bg-amber-50 border-amber-700 text-brand-charcoal'
                  : msg.role === 'assistant'
                  ? 'bg-brand-light-blue/40 border-brand-charcoal text-brand-charcoal'
                  : 'bg-brand-charcoal text-white border-brand-charcoal ml-auto max-w-2xl'
              }`}
            >
              <span
                className={`text-[9px] font-mono font-black uppercase block mb-1 ${
                  msg.isGuardrailIntervention ? 'text-amber-800' : 'opacity-75'
                }`}
              >
                {msg.isGuardrailIntervention
                  ? '🛡️ Guardrail Vocacional · Protección de Foco'
                  : msg.role === 'assistant'
                  ? '🤖 Orientador Vocacional IA'
                  : `🧑 ${onboardingData.fullName}`}
              </span>
              <div className="font-medium whitespace-pre-line">{msg.content}</div>
            </div>
          ))}
          {isAsking && (
            <div className="p-3 border-2 border-brand-charcoal bg-brand-bg text-xs font-mono font-bold text-brand-blue flex items-center gap-2">
              <Sparkles className="h-4 w-4 animate-spin" />
              Analizando tus 3 caminos para explicarte de forma sencilla...
            </div>
          )}
        </div>

        {/* Quick Question Chips */}
        <div className="mb-3">
          <span className="text-[9px] font-mono font-black uppercase text-brand-charcoal/60 block mb-1.5">
            💡 Preguntas frecuentes sugeridas (Haz clic para preguntar):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {suggestedQuestions.map((sq, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleAskQuestion(sq)}
                disabled={isAsking}
                className="text-left text-[10px] font-mono font-bold bg-brand-bg hover:bg-brand-light-blue text-brand-charcoal border border-brand-charcoal px-2.5 py-1.5 transition-colors cursor-pointer"
              >
                "{sq}"
              </button>
            ))}
          </div>
        </div>

        {/* Input Box */}
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAskQuestion();
              }
            }}
            placeholder={`Ej. ¿Cuál es la diferencia entre ${firstPathName} y ${secondPathName}? ¿Qué puestos tendría?`}
            className="flex-1 border-2 border-brand-charcoal bg-white px-3.5 py-2.5 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
          />
          <button
            type="button"
            onClick={() => handleAskQuestion()}
            disabled={isAsking || !questionInput.trim()}
            className="brutalist-button brutalist-button-primary text-xs py-2.5 px-5 font-mono font-black uppercase flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            Preguntar
          </button>
        </div>
      </div>
    </div>
  );
}
