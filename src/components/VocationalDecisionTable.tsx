import React, { useState } from 'react';
import {
  Sparkles,
  Scale,
  Clock,
  DollarSign,
  GraduationCap,
  Briefcase,
  BookOpen,
  MessageSquare,
  Send,
  ShieldCheck,
  ShieldAlert,
  GitBranch,
  RotateCcw,
  Users,
  HeartHandshake,
  ChevronDown,
  X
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
  const [isCounselorOpen, setIsCounselorOpen] = useState<boolean>(false);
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

        {/* Short student profile summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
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
        </div>
      </div>

      {/* 2. COMPARADOR: solo las tres carreras quedan visibles hasta desplegar cada camino */}
      <section className="bg-white border-2 border-brand-charcoal shadow-[6px_6px_0px_rgba(51,49,51,1)] overflow-hidden">
        <header className="bg-brand-charcoal text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-brand-light-blue" />
            <h3 className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider">Mesa de decisión · 3 caminos recomendados</h3>
          </div>
          <span className="text-[10px] font-mono text-brand-light-blue">Abre un camino para ver toda su información</span>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 items-start">
          {paths.map((path, idx) => {
            const isActive = path.nombre === activeCareerName;
            const isTech = path.tipo.toLowerCase().includes('técnico');
            return (
              <details
                key={path.careerId}
                className={`group self-start border-2 border-brand-charcoal ${isActive ? 'bg-brand-light-blue/20' : 'bg-white'}`}
                onToggle={(event) => { if (event.currentTarget.open) onSelectCareerForRoadmap(path); }}
              >
                <summary className="list-none cursor-pointer p-4 hover:bg-brand-light-blue/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 bg-brand-charcoal text-white">CAMINO {idx + 1} · {path.affinityScore}% AFINIDAD</span>
                    <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </div>
                  <span className="block text-base font-black uppercase text-brand-charcoal">{path.nombre}</span>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                    <span className="text-[10px] font-mono font-bold text-brand-charcoal/65">Área: {path.area}</span>
                    <span className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 border ${isTech ? 'bg-emerald-500/15 text-emerald-800 border-emerald-600/40' : 'bg-brand-blue/10 text-brand-blue border-brand-blue/30'}`}>{path.tipo}</span>
                  </div>
                </summary>
                <div className="border-t-2 border-brand-charcoal p-4 space-y-4 text-xs">
                  <section>
                    <h4 className="font-mono text-[10px] font-black uppercase text-brand-blue mb-1">¿Por qué podría encajar?</h4>
                    <p className="leading-relaxed font-medium text-brand-charcoal whitespace-pre-line">{path.whyItFitsStudent}</p>
                  </section>
                  <section className="border-t border-brand-charcoal/15 pt-3">
                    <h4 className="font-mono text-[10px] font-black uppercase text-brand-charcoal mb-1">Duración y costo referencial</h4>
                    <p className="font-bold">{path.duracion_anios} años · {path.tipo}</p>
                    <p className="font-bold text-brand-blue">Pensión: S/ {path.pension_mensual_min_soles_ref} a S/ {path.pension_mensual_max_soles_ref} / mes</p>
                  </section>
                  <section className="border-t border-brand-charcoal/15 pt-3">
                    <h4 className="font-mono text-[10px] font-black uppercase text-brand-charcoal mb-1">Requisitos y cursos del cole</h4>
                    <p className="font-bold mb-2">{path.requisitos}</p>
                    <div className="flex flex-wrap gap-1">{path.cursos_relacionados.split(';').map((course) => <span key={course.trim()} className="text-[9px] font-mono font-bold bg-brand-bg border border-brand-charcoal px-2 py-0.5">{course.trim()}</span>)}</div>
                  </section>
                  <section className="border-t border-brand-charcoal/15 pt-3">
                    <h4 className="font-mono text-[10px] font-black uppercase text-brand-blue mb-2">Salidas y puestos laborales</h4>
                    <div className="flex flex-wrap gap-1.5 mb-3">{path.salidas_laborales.split(';').map((role) => <span key={role.trim()} className="text-[9px] font-mono font-bold bg-brand-light-blue text-brand-blue border border-brand-blue/30 px-2 py-0.5">{role.trim()}</span>)}</div>
                    <button type="button" onClick={() => onSelectCareerForRoadmap(path)} className={`w-full brutalist-button text-[10px] py-2 px-3 font-mono font-black uppercase flex items-center justify-center gap-1.5 ${isActive ? 'bg-brand-blue text-white' : 'bg-white text-brand-charcoal hover:bg-brand-light-blue'}`}>
                      <GitBranch className="h-3.5 w-3.5" />{isActive ? 'Viendo mapa y puestos abajo' : `Explorar puestos de ${path.nombre}`}
                    </button>
                  </section>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* FAMILY GUIDE: separated from the student's side-by-side career comparison */}
      <section className="bg-emerald-50/50 border-2 border-brand-charcoal p-5 sm:p-6 shadow-[6px_6px_0px_rgba(51,49,51,1)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 mb-1">
              <HeartHandshake className="h-4 w-4" />
              <span className="text-[10px] font-mono font-black uppercase tracking-wide">Guía breve para conversar en familia</span>
            </div>
            <h3 className="text-base sm:text-lg font-black uppercase text-brand-charcoal">Costos y opciones para evaluar juntos</h3>
          </div>
          <div className="text-[11px] font-mono font-bold text-brand-charcoal/70">
            Referencia conversada: hasta S/ {budget}/mes · {onboardingData.preferencia || 'plan familiar por definir'}
          </div>
        </div>
        <p className="text-xs text-brand-charcoal/75 mb-4">
          Tema que les preocupa: <strong className="text-brand-charcoal">{onboardingData.preocupacion || 'elegir una opción con buenas oportunidades laborales'}</strong>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
          {paths.map((path, idx) => {
            const fitsMin = path.pension_mensual_min_soles_ref <= budget;
            return (
              <details key={`${path.careerId}-family-guide`} className="group self-start bg-white border-2 border-brand-charcoal">
                <summary className="list-none cursor-pointer p-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-black uppercase text-brand-charcoal">Camino {idx + 1}: {path.nombre}</h4>
                    <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </div>
                <p className="text-[11px] font-mono font-bold text-brand-blue mb-1.5">
                  {path.duracion_anios} años · S/ {path.pension_mensual_min_soles_ref}–{path.pension_mensual_max_soles_ref} al mes
                </p>
                  <span className={`inline-flex text-[8px] font-mono font-black uppercase px-1.5 py-1 border ${fitsMin ? 'bg-emerald-50 text-emerald-800 border-emerald-700/30' : 'bg-amber-50 text-amber-800 border-amber-700/30'}`}>
                    {path.pension_mensual_min_soles_ref === 0 ? 'Pública / beca' : fitsMin ? 'En rango ref.' : 'Evaluar apoyo'}
                  </span>
                  <span className="sr-only">{` Desplegar información del camino ${idx + 1}`}</span>
                </summary>
                <div className="border-t border-brand-charcoal/20 p-3.5">
                  <p className="text-[11px] leading-relaxed text-brand-charcoal/80 whitespace-pre-line">{path.familyPeaceOfMind || 'Conversen en familia sobre costos, becas y opciones públicas para este camino.'}</p>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button type="button" onClick={() => setIsCounselorOpen(true)} className="brutalist-button brutalist-button-primary inline-flex items-center gap-2 px-4 py-3 text-xs font-mono font-black uppercase">
          <MessageSquare className="h-4 w-4" /> Preguntar al Orientador IA
        </button>
      </div>

      {isCounselorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Orientador vocacional IA"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setIsCounselorOpen(false); }}
          onKeyDown={(event) => { if (event.key === 'Escape') setIsCounselorOpen(false); }}
          className="fixed inset-0 z-[100] bg-brand-charcoal/55 p-3 sm:p-6 flex items-center justify-center"
        >
          <section className="w-full max-w-3xl max-h-[92vh] bg-white border-2 border-brand-charcoal shadow-[8px_8px_0px_rgba(51,49,51,1)] flex flex-col">
            <header className="flex items-center justify-between gap-3 p-4 border-b-2 border-brand-charcoal/10">
              <div className="flex items-center gap-2">
                <span className="bg-brand-blue text-white p-2 border border-brand-charcoal"><MessageSquare className="h-4 w-4" /></span>
                <div><h3 className="text-xs sm:text-sm font-black uppercase font-mono">Orientador vocacional IA</h3><p className="text-[10px] text-brand-charcoal/65">Pregunta sobre tus caminos y puestos laborales.</p></div>
              </div>
              <button type="button" onClick={() => setIsCounselorOpen(false)} aria-label="Cerrar orientador" className="p-2 border-2 border-brand-charcoal hover:bg-brand-bg"><X className="h-4 w-4" /></button>
            </header>
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`p-3 border-2 text-xs leading-relaxed ${msg.isGuardrailIntervention ? 'bg-amber-50 border-amber-700 text-brand-charcoal' : msg.role === 'assistant' ? 'bg-brand-light-blue/40 border-brand-charcoal text-brand-charcoal' : 'bg-brand-charcoal text-white border-brand-charcoal ml-auto max-w-2xl'}`}>
                  <span className="text-[9px] font-mono font-black uppercase block mb-1 opacity-75">{msg.isGuardrailIntervention ? 'Guardrail vocacional' : msg.role === 'assistant' ? 'Orientador IA' : onboardingData.fullName}</span>
                  <div className="font-medium whitespace-pre-line">{msg.content}</div>
                </div>
              ))}
              {isAsking && <div className="p-3 border-2 border-brand-charcoal bg-brand-bg text-xs font-mono font-bold text-brand-blue flex items-center gap-2"><Sparkles className="h-4 w-4 animate-spin" />Analizando tus caminos...</div>}
            </div>
            <div className="p-4 border-t-2 border-brand-charcoal/10">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {suggestedQuestions.map((sq, i) => <button key={i} type="button" onClick={() => handleAskQuestion(sq)} disabled={isAsking} className="text-left text-[9px] font-mono font-bold bg-brand-bg hover:bg-brand-light-blue text-brand-charcoal border border-brand-charcoal px-2 py-1.5 disabled:opacity-50">{sq}</button>)}
              </div>
              <div className="flex gap-2">
                <input type="text" value={questionInput} onChange={(event) => setQuestionInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); handleAskQuestion(); } }} placeholder={`Ej. ¿Qué diferencia hay entre ${firstPathName} y ${secondPathName}?`} className="min-w-0 flex-1 border-2 border-brand-charcoal bg-white px-3 py-2.5 text-xs font-mono font-bold focus:border-brand-blue focus:outline-none" />
                <button type="button" onClick={() => handleAskQuestion()} disabled={isAsking || !questionInput.trim()} className="brutalist-button brutalist-button-primary px-3 sm:px-5 text-xs font-mono font-black uppercase inline-flex items-center gap-1 disabled:opacity-50"><Send className="h-3.5 w-3.5" /><span className="hidden sm:inline">Preguntar</span></button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
