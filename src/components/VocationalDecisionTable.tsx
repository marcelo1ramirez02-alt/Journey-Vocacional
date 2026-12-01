import React, { useEffect, useState } from 'react';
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
  ExternalLink,
  CalendarClock,
  MapPin,
  FileText,
  RefreshCw,
  X
} from 'lucide-react';
import { OnboardingData, RecommendedCareerPath } from '../types';
import { evaluateVocationalGuardrails } from '../lib/vocationalGuardrails';
import { ANNUAL_SCHOLARSHIPS, AnnualScholarship } from '../data/scholarships';
import { TECHNICAL_INSTITUTES, TechnicalInstitute } from '../data/institutes';
import {
  LICENSED_UNIVERSITIES,
  LicensedUniversity,
  PERU_REGIONS
} from '../data/universities';
import {
  fetchScholarshipsFromSupabase,
  fetchUniversitiesFromSupabase,
  fetchInstitutesFromSupabase
} from '../lib/supabaseClient';
import {
  evaluateOptionsForPath,
  filterScholarshipsForStudent,
  getCompatiblePathsForScholarship,
  getTopScholarshipsForPath,
  isScholarshipInSeason
} from '../lib/scholarshipMatcher';
import {
  getRecommendedUniversitiesForPath,
  resolveStudentLocation
} from '../lib/universityMatcher';
import { getRecommendedInstitutesForPath } from '../lib/instituteMatcher';
import CornerCuts from './CornerCuts';

interface VocationalDecisionTableProps {
  onboardingData: OnboardingData;
  activeCareerName: string;
  onSelectCareerForRoadmap: (path: RecommendedCareerPath) => void;
  onRegenerateByLocation?: (region: string, distrito: string) => Promise<void> | void;
  isRegeneratingLocation?: boolean;
  onExportPDF?: () => void;
  isExporting?: boolean;
  onReset: () => void;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
  isGuardrailIntervention?: boolean;
}

interface LinkedInstitutionView {
  university: { id: number; nombre: string; sitioWeb?: string };
  matchedCareerName: string;
  locationLabel: string;
}

export default function VocationalDecisionTable({
  onboardingData,
  activeCareerName,
  onSelectCareerForRoadmap,
  onRegenerateByLocation,
  isRegeneratingLocation = false,
  onExportPDF,
  isExporting = false,
  onReset
}: VocationalDecisionTableProps) {
  const paths = onboardingData.recommendedPaths || [];
  const budget = onboardingData.presupuestoMensualSoles || 800;
  const appliedLoc = resolveStudentLocation(onboardingData);

  const [draftRegion, setDraftRegion] = useState<string>(appliedLoc.region);
  const [draftDistrito, setDraftDistrito] = useState<string>(appliedLoc.distrito);
  const [appliedRegion, setAppliedRegion] = useState<string>(appliedLoc.region);
  const [appliedDistrito, setAppliedDistrito] = useState<string>(appliedLoc.distrito);
  const [justRegenerated, setJustRegenerated] = useState<boolean>(false);

  useEffect(() => {
    const resolved = resolveStudentLocation(onboardingData);
    setDraftRegion(resolved.region);
    setDraftDistrito(resolved.distrito);
    setAppliedRegion(resolved.region);
    setAppliedDistrito(resolved.distrito);
  }, [onboardingData.region, onboardingData.distrito]);

  const locationSummaryText =
    [appliedDistrito.trim(), appliedRegion].filter(Boolean).join(', ') ||
    'Todo el Perú (selecciona región o distrito)';

  const draftLocationSummary =
    [draftDistrito.trim(), draftRegion].filter(Boolean).join(', ') || 'Todo el Perú';

  const hasPendingLocationChanges =
    draftRegion !== appliedRegion || draftDistrito.trim() !== appliedDistrito.trim();

  const effectiveOnboardingData: OnboardingData = {
    ...onboardingData,
    region: appliedRegion,
    distrito: appliedDistrito,
    ciudad: [appliedDistrito.trim(), appliedRegion].filter(Boolean).join(', ') || 'Perú'
  };

  const handleTriggerRegenerate = async () => {
    if (isRegeneratingLocation) return;
    setAppliedRegion(draftRegion);
    setAppliedDistrito(draftDistrito.trim());
    setJustRegenerated(false);
    await onRegenerateByLocation?.(draftRegion, draftDistrito.trim());
    setJustRegenerated(true);
  };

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
  const [scholarships, setScholarships] = useState<AnnualScholarship[]>(ANNUAL_SCHOLARSHIPS);
  const [universities, setUniversities] =
    useState<LicensedUniversity[]>(LICENSED_UNIVERSITIES);
  const [institutes, setInstitutes] = useState<TechnicalInstitute[]>(TECHNICAL_INSTITUTES);
  const visibleScholarships = filterScholarshipsForStudent(
    scholarships,
    effectiveOnboardingData
  );

  useEffect(() => {
    let active = true;
    fetchScholarshipsFromSupabase().then(({ scholarships: loaded }) => {
      if (active && loaded.length > 0) {
        setScholarships(loaded);
      }
    });
    fetchUniversitiesFromSupabase().then(({ universities: loadedUnis }) => {
      if (active && loadedUnis.length > 0) {
        setUniversities(loadedUnis);
      }
    });
    fetchInstitutesFromSupabase().then(({ institutes: loadedInstitutes }) => {
      if (active && loadedInstitutes.length > 0) setInstitutes(loadedInstitutes);
    });
    return () => {
      active = false;
    };
  }, []);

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
      const targetPath = paths.find((p) => p.nombre === activeCareerName) || p1;
      if (targetPath) {
        const [optAccessible, optBest] = evaluateOptionsForPath(
          targetPath,
          effectiveOnboardingData,
          undefined,
          visibleScholarships,
          universities,
          institutes
        );
        const namesList = visibleScholarships.map((s) => s.programa).join(', ');
        return `Con un presupuesto familiar de **S/ ${budget}/mes**, para **${targetPath.nombre}** la opción más accesible es **${optAccessible.title}** (${optAccessible.institution}) y la opción que mejor calza contigo es **${optBest.title}** (${optBest.institution}). Además, debajo de *Costos y opciones para evaluar juntos* puedes desplegar las ${visibleScholarships.length} becas anuales (${namesList}) con sus enlaces oficiales para verificar si su convocatoria está vigente.`;
      }
      return `Con un presupuesto familiar de **S/ ${budget}/mes**, tienes opciones muy seguras: las carreras que muestran pensión mínima **S/ 0** están disponibles en universidades o institutos públicos (solo pagas matrícula/admisión) o puedes postular a **Beca 18**, **Beca Perú** o **Becas BCP** si tienes buen rendimiento (${onboardingData.cursosFuertes || 'notas A/AD'}).`;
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

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
            {onExportPDF && (
              <button
                type="button"
                onClick={onExportPDF}
                disabled={isExporting}
                className="brutalist-button brutalist-button-primary text-xs py-2 px-4 flex items-center justify-center gap-2 uppercase font-mono font-black disabled:opacity-60"
              >
                <CornerCuts size={6} color="text-brand-blue" />
                {isExporting ? (
                  <>
                    <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generando PDF...
                  </>
                ) : (
                  <>
                    <FileText className="h-3.5 w-3.5" />
                    Exportar PDF
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onReset}
              className="brutalist-button brutalist-button-secondary text-xs py-2 px-4 flex items-center gap-1.5 uppercase font-mono font-black"
            >
              <CornerCuts size={6} color="text-white" />
              <RotateCcw className="h-3.5 w-3.5" />
              Volver a Explorar Situaciones
            </button>
          </div>
        </div>

        {/* Student profile summary (expanded to display 100% of interests & strengths without truncation) */}
        <div className="grid grid-cols-1 md:grid-cols-[1.85fr_1fr] gap-3.5 text-xs items-stretch">
          <div className="bg-brand-bg border-2 border-brand-charcoal p-4 sm:p-5 flex flex-col justify-center">
            <span className="text-[10px] font-mono font-black uppercase tracking-wide text-brand-blue block mb-1.5">
              🎯 Tus Intereses y Fortalezas
            </span>
            {onboardingData.intereses && onboardingData.fortalezas ? (
              <div className="space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-brand-charcoal whitespace-normal break-words">
                <p className="font-bold">
                  <span className="font-mono font-black uppercase text-[10px] text-brand-blue/90 mr-1.5">
                    Intereses:
                  </span>
                  {onboardingData.intereses}
                </p>
                <p className="font-bold">
                  <span className="font-mono font-black uppercase text-[10px] text-brand-blue/90 mr-1.5">
                    Fortalezas:
                  </span>
                  {onboardingData.fortalezas}
                </p>
                {onboardingData.estiloTrabajo && (
                  <p className="font-semibold text-brand-charcoal/85 text-xs">
                    <span className="font-mono font-black uppercase text-[10px] text-brand-charcoal/70 mr-1.5">
                      Estilo de trabajo:
                    </span>
                    {onboardingData.estiloTrabajo}
                  </p>
                )}
              </div>
            ) : (
              <p className="font-bold text-xs sm:text-[13.5px] leading-relaxed text-brand-charcoal whitespace-normal break-words">
                {[onboardingData.intereses, onboardingData.fortalezas, onboardingData.estiloTrabajo]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
          </div>
          <div className="bg-brand-bg border-2 border-brand-charcoal p-4 sm:p-5 flex flex-col justify-center">
            <span className="text-[10px] font-mono font-black uppercase tracking-wide text-purple-700 block mb-1.5">
              📚 Cursos Fuertes del Cole
            </span>
            <p className="font-bold text-xs sm:text-[13.5px] leading-relaxed text-brand-charcoal whitespace-normal break-words">
              {onboardingData.cursosFuertes || 'Matemática y Comunicación'}
            </p>
          </div>
        </div>

        <div className="mt-3 bg-brand-light-blue/25 border-2 border-brand-charcoal p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[9.5px] font-mono font-black uppercase text-brand-charcoal">
              Tu ubicación para priorizar universidades y sedes cercanas (se refleja aquí y en tu PDF)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="decision-region-select"
                className="block text-[8.5px] font-mono font-black uppercase text-brand-charcoal/70 mb-1"
              >
                Región
              </label>
              <select
                id="decision-region-select"
                value={draftRegion}
                onChange={(e) => {
                  setDraftRegion(e.target.value);
                  setJustRegenerated(false);
                }}
                className="w-full border-2 border-brand-charcoal bg-white px-2.5 py-1.5 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
              >
                <option value="">— Selecciona una región (Todo el Perú) —</option>
                {PERU_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="decision-distrito-input"
                className="block text-[8.5px] font-mono font-black uppercase text-brand-charcoal/70 mb-1"
              >
                Distrito o provincia
              </label>
              <input
                id="decision-distrito-input"
                type="text"
                value={draftDistrito}
                onChange={(e) => {
                  setDraftDistrito(e.target.value);
                  setJustRegenerated(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleTriggerRegenerate();
                  }
                }}
                placeholder="Ej. Huamanga, Los Olivos, San Juan de Lurigancho..."
                className="w-full border-2 border-brand-charcoal bg-white px-3 py-1.5 text-xs font-mono font-bold text-brand-charcoal focus:border-brand-blue focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-[10px] font-mono font-bold text-brand-charcoal/75">
            {isRegeneratingLocation ? (
              <span className="text-brand-blue">
                Actualizando recomendaciones, universidades cercanas, costos y pizarra para{' '}
                <strong>{draftLocationSummary}</strong>...
              </span>
            ) : hasPendingLocationChanges ? (
              <span className="text-amber-800">
                Ubicación lista para aplicar: <strong>{draftLocationSummary}</strong> · Pulsa el botón para regenerar.
              </span>
            ) : justRegenerated ? (
              <span className="text-emerald-800">
                ✓ Contenido regenerado con respecto a <strong>{locationSummaryText}</strong>.
              </span>
            ) : (
              <span>
                Filtro activo: <strong>{locationSummaryText}</strong>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleTriggerRegenerate}
            disabled={isRegeneratingLocation}
            className={`brutalist-button text-xs py-2 px-4 flex items-center justify-center gap-2 uppercase font-mono font-black self-end sm:self-auto shrink-0 disabled:opacity-60 ${
              hasPendingLocationChanges
                ? 'brutalist-button-primary'
                : 'brutalist-button-dark'
            }`}
          >
            <CornerCuts
              size={6}
              color={hasPendingLocationChanges ? 'text-brand-blue' : 'text-brand-charcoal'}
            />
            <RefreshCw
              className={`h-3.5 w-3.5 ${isRegeneratingLocation ? 'animate-spin' : ''}`}
            />
            {isRegeneratingLocation
              ? 'Regenerando contenido...'
              : 'Regenerar según región / distrito'}
          </button>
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
            const linkedInstitutions: { publicas: LinkedInstitutionView[]; privadas: LinkedInstitutionView[] } = isTech
              ? (() => {
                  const matches = getRecommendedInstitutesForPath(path, effectiveOnboardingData, institutes, 3);
                  const mapInstitute = (item: typeof matches.publicas[number]): LinkedInstitutionView => ({
                    university: { id: item.institute.id, nombre: item.institute.nombre },
                    matchedCareerName: item.matchedProgram,
                    locationLabel: item.locationLabel
                  });
                  return { publicas: matches.publicas.map(mapInstitute), privadas: matches.privadas.map(mapInstitute) };
                })()
              : getRecommendedUniversitiesForPath(path, effectiveOnboardingData, universities, 3);
            const linkedScholarships = getTopScholarshipsForPath(
              path,
              effectiveOnboardingData,
              visibleScholarships,
              3
            );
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
                    <div className="flex flex-wrap gap-1.5">{path.salidas_laborales.split(';').map((role) => <span key={role.trim()} className="text-[9px] font-mono font-bold bg-brand-light-blue text-brand-blue border border-brand-blue/30 px-2 py-0.5">{role.trim()}</span>)}</div>
                  </section>

                  <section className="border-t-2 border-brand-charcoal pt-3 space-y-2">
                    <div>
                      <h4 className="font-mono text-[10px] font-black uppercase text-brand-charcoal">
                        {isTech ? 'Institutos y Becas Vinculadas al Programa Técnico' : 'Universidades y Becas Vinculadas en la Carrera'}
                      </h4>
                      <p className="text-[9.5px] font-mono text-brand-charcoal/65">
                        Priorizadas según {locationSummaryText}
                        {isTech ? ' · Oferta técnica del catálogo curado MINEDU' : ''}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {/* 3 Públicas */}
                      <div className="border border-brand-charcoal bg-emerald-50/40 p-2">
                        <span className="block text-[8.5px] font-mono font-black uppercase bg-emerald-700 text-white px-1.5 py-0.5 mb-1.5 w-fit">
                          Públicas ({linkedInstitutions.publicas.length})
                        </span>
                        {linkedInstitutions.publicas.length > 0 ? (
                          <div className="space-y-1.5">
                            {linkedInstitutions.publicas.map((uItem, uIdx) => (
                              <div key={`pub-${path.careerId}-${uItem.university.id}`} className="bg-white border border-brand-charcoal/30 p-1.5">
                                <div className="flex items-start justify-between gap-1">
                                  <span className="text-[10px] font-black text-brand-charcoal leading-tight">
                                    {uIdx + 1}. {uItem.university.nombre}
                                  </span>
                                  {uItem.university.sitioWeb && <a
                                    href={uItem.university.sitioWeb}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Web de ${uItem.university.nombre}`}
                                    className="text-brand-blue hover:underline shrink-0"
                                  >
                                    <ExternalLink className="h-3 w-3" />
                                  </a>}
                                </div>
                                <span className="block text-[8.5px] font-mono font-bold text-emerald-800 mt-0.5">
                                  {uItem.locationLabel}
                                </span>
                                <span className="block text-[8.5px] text-brand-charcoal/70 truncate">
                                  {uItem.matchedCareerName}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[9.5px] text-brand-charcoal/70">Sin oferta pública registrada para esta especialidad.</p>
                        )}
                      </div>

                      {/* 3 Privadas */}
                      <div className="border border-brand-charcoal bg-brand-light-blue/25 p-2">
                        <span className="block text-[8.5px] font-mono font-black uppercase bg-brand-blue text-white px-1.5 py-0.5 mb-1.5 w-fit">
                          Privadas ({linkedInstitutions.privadas.length})
                        </span>
                        {linkedInstitutions.privadas.length > 0 ? (
                          <div className="space-y-1.5">
                            {linkedInstitutions.privadas.map((uItem, uIdx) => (
                              <div key={`priv-${path.careerId}-${uItem.university.id}`} className="bg-white border border-brand-charcoal/30 p-1.5">
                                <div className="flex items-start justify-between gap-1">
                                  <span className="text-[10px] font-black text-brand-charcoal leading-tight">
                                    {uIdx + 1}. {uItem.university.nombre}
                                  </span>
                                  {uItem.university.sitioWeb && <a
                                    href={uItem.university.sitioWeb}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Web de ${uItem.university.nombre}`}
                                    className="text-brand-blue hover:underline shrink-0"
                                  >
                                    <ExternalLink className="h-3 w-3" />
                                  </a>}
                                </div>
                                <span className="block text-[8.5px] font-mono font-bold text-brand-blue mt-0.5">
                                  {uItem.locationLabel}
                                </span>
                                <span className="block text-[8.5px] text-brand-charcoal/70 truncate">
                                  {uItem.matchedCareerName}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[9.5px] text-brand-charcoal/70">Sin oferta privada registrada para esta especialidad.</p>
                        )}
                      </div>

                      {/* 3 Becas */}
                      <div className="border border-brand-charcoal bg-amber-50/50 p-2">
                        <span className="block text-[8.5px] font-mono font-black uppercase bg-brand-charcoal text-white px-1.5 py-0.5 mb-1.5 w-fit">
                          Becas ({linkedScholarships.length})
                        </span>
                        <div className="space-y-1.5">
                          {linkedScholarships.map((bItem, bIdx) => (
                            <div key={`beca-${path.careerId}-${bItem.id}`} className="bg-white border border-brand-charcoal/30 p-1.5">
                              <div className="flex items-start justify-between gap-1">
                                <span className="text-[10px] font-black text-brand-charcoal leading-tight">
                                  {bIdx + 1}. {bItem.programa}
                                </span>
                                <a
                                  href={bItem.enlaceOficial}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Web de ${bItem.programa}`}
                                  className="text-brand-blue hover:underline shrink-0"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                              <span className="block text-[8.5px] font-mono font-bold text-amber-900 mt-0.5">
                                {bItem.institucion} · {bItem.epocaConvocatoria}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button type="button" onClick={() => onSelectCareerForRoadmap(path)} className={`w-full brutalist-button text-[10px] py-2 px-3 font-mono font-black uppercase flex items-center justify-center gap-1.5 mt-2 ${isActive ? 'bg-brand-blue text-white' : 'bg-white text-brand-charcoal hover:bg-brand-light-blue'}`}>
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
            const [optionAccessible, optionBest] = evaluateOptionsForPath(
              path,
              effectiveOnboardingData,
              undefined,
              visibleScholarships,
              universities,
              institutes
            );
            const hasSeasonScholarship = Boolean(
              optionAccessible.isInSeason || optionBest.isInSeason
            );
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
                <div className="border-t-2 border-brand-charcoal/20 p-3.5 space-y-3">
                  <div className="border border-brand-charcoal/25 bg-brand-bg/50 p-2.5">
                    <span className="block text-[9px] font-mono font-black uppercase text-brand-charcoal/70 mb-1">
                      Detalles
                    </span>
                    <p className="text-[11px] leading-relaxed text-brand-charcoal/85 whitespace-pre-line">
                      {path.familyPeaceOfMind || 'Conversen en familia sobre costos, becas y opciones públicas para este camino.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[optionAccessible, optionBest].map((opt, optIdx) => {
                      const isAccessibleCard = opt.roleLabel === 'Más accesible';
                      return (
                        <div
                          key={`${path.careerId}-opt-${opt.id}-${optIdx}`}
                          className={`border-2 border-brand-charcoal p-2.5 flex flex-col justify-between gap-1.5 ${
                            isAccessibleCard ? 'bg-emerald-50/60' : 'bg-brand-light-blue/30'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                              <span
                                className={`text-[8px] font-mono font-black uppercase px-1.5 py-0.5 border ${
                                  isAccessibleCard
                                    ? 'bg-emerald-700 text-white border-brand-charcoal'
                                    : 'bg-brand-blue text-white border-brand-charcoal'
                                }`}
                              >
                                Opción {optIdx + 1} · {opt.roleLabel}
                              </span>
                              <span className="text-[8px] font-mono font-bold uppercase text-brand-charcoal/70">
                                {opt.kind === 'beca' ? 'Beca' : opt.kind === 'instituto' ? 'Instituto' : 'Universidad'}
                              </span>
                            </div>
                            <p className="text-[11px] font-black text-brand-charcoal leading-snug">
                              {opt.title}
                            </p>
                            <p className="text-[9.5px] font-mono font-bold text-brand-charcoal/75">
                              {opt.institution}
                            </p>
                            <p className="text-[9.5px] font-mono font-bold text-brand-blue mt-0.5">
                              {opt.timingOrCost}
                            </p>
                            <p className="text-[10px] leading-snug text-brand-charcoal/80 mt-1">
                              {opt.reason}
                            </p>
                          </div>

                          {opt.officialUrl && (
                            <a
                              href={opt.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-mono font-black uppercase text-brand-blue hover:underline"
                            >
                              Ir a web oficial <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {hasSeasonScholarship && (
                    <div className="bg-amber-50 border border-amber-700/40 p-2 text-[10px] leading-snug text-amber-950 flex items-start gap-1.5">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-800" />
                      <span>
                        <strong>Revisa si está vigente:</strong> el periodo de convocatoria es referencial; entra al enlace oficial para confirmar si la inscripción ya está abierta hoy o si aún está por aperturarse.
                      </span>
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* ANNUAL SCHOLARSHIPS ACCORDION SECTION (below Family Guide) */}
      <details
        aria-label="Más opciones de accesibilidad a estudios superiores"
        className="group/section"
      >
        <summary className="list-none cursor-pointer bg-white border-2 border-brand-charcoal px-5 py-4 shadow-[6px_6px_0px_rgba(51,49,51,1)] hover:bg-brand-bg/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue [&::-webkit-details-marker]:hidden">
          <div className="flex items-center justify-between gap-3">
            <span aria-hidden="true" className="w-5 hidden sm:block" />
            <div className="text-center flex-1">
              <h3 className="text-sm sm:text-base font-black text-brand-charcoal">
                Más opciones de accesibilidad a estudios superiores
              </h3>
              <p className="text-[11px] font-mono text-brand-charcoal/70 mt-0.5">
                Haz clic para desplegar las {visibleScholarships.length} becas generales anuales con requisitos y enlaces oficiales
              </p>
            </div>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-brand-charcoal transition-transform group-open/section:rotate-180"
            />
          </div>
        </summary>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start pt-4">
          {visibleScholarships.map((scholarship) => {
            const inSeason = isScholarshipInSeason(scholarship);
            const matchingPaths = getCompatiblePathsForScholarship(scholarship, paths);

            return (
              <details
                key={scholarship.id}
                className="group/beca self-start bg-white border-2 border-brand-charcoal shadow-[4px_4px_0px_rgba(51,49,51,1)]"
              >
                <summary className="list-none cursor-pointer px-4 py-3.5 hover:bg-brand-bg/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-black text-brand-charcoal">
                      {scholarship.programa}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-brand-charcoal transition-transform group-open/beca:rotate-180"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    <span className="text-[8.5px] font-mono font-bold uppercase px-1.5 py-0.5 bg-brand-bg border border-brand-charcoal/30 text-brand-charcoal/80">
                      {scholarship.tipoCarreraLabel}
                    </span>
                    {inSeason ? (
                      <span className="text-[8.5px] font-mono font-black uppercase px-1.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-700/40">
                        Convocatoria abierta (época ref.)
                      </span>
                    ) : (
                      <span className="text-[8.5px] font-mono font-bold uppercase px-1.5 py-0.5 bg-slate-50 text-brand-charcoal/65 border border-brand-charcoal/20">
                        {scholarship.epocaConvocatoria}
                      </span>
                    )}
                  </div>
                </summary>

                <div className="border-t-2 border-brand-charcoal p-3.5 space-y-2.5 text-xs">
                  <div>
                    <span className="block text-[9px] font-mono font-black uppercase text-brand-blue">
                      Institución
                    </span>
                    <p className="font-bold text-brand-charcoal">{scholarship.institucion}</p>
                  </div>

                  <div>
                    <span className="block text-[9px] font-mono font-black uppercase text-brand-charcoal/70">
                      Requisitos principales
                    </span>
                    <p className="text-[11px] leading-relaxed text-brand-charcoal/85">
                      {scholarship.requisitos}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-charcoal/15 pt-2">
                    <div>
                      <span className="block text-[9px] font-mono font-black uppercase text-brand-charcoal/70">
                        Época de convocatoria
                      </span>
                      <p className="text-[11px] font-mono font-bold text-brand-charcoal">
                        {scholarship.epocaConvocatoria}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-brand-charcoal/15 pt-2">
                    <span className="block text-[9px] font-mono font-black uppercase text-emerald-800 mb-1">
                      Caminos compatibles en tu mesa
                    </span>
                    {matchingPaths.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {matchingPaths.map((mp) => (
                          <span
                            key={`${scholarship.id}-${mp.careerId}`}
                            className="text-[9px] font-mono font-bold bg-emerald-50 text-emerald-900 border border-emerald-700/30 px-1.5 py-0.5"
                          >
                            {mp.nombre}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-brand-charcoal/70">
                        Orientada a modalidad {scholarship.tipoCarreraLabel.toLowerCase()} en áreas afines.
                      </p>
                    )}
                  </div>

                  {inSeason ? (
                    <div className="bg-amber-50 border border-amber-700/40 p-2.5 text-[10.5px] leading-snug text-amber-950 flex items-start gap-1.5">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-800" />
                      <span>
                        <strong>Verifica si la convocatoria está abierta hoy:</strong> el periodo ({scholarship.epocaConvocatoria}) solo muestra la temporalidad habitual de la beca cada año. Ingresa al enlace oficial para confirmar si sigue vigente en esta fecha o si aún no se apertura.
                      </span>
                    </div>
                  ) : (
                    <div className="bg-brand-bg border border-brand-charcoal/20 p-2 text-[10px] leading-snug text-brand-charcoal/75">
                      <strong>Nota sobre fechas:</strong> el periodo ({scholarship.epocaConvocatoria}) es referencial. Revisa la página oficial para conocer el cronograma exacto de la próxima apertura.
                    </div>
                  )}

                  <a
                    href={scholarship.enlaceOficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full brutalist-button bg-brand-light-blue/50 hover:bg-brand-light-blue text-brand-charcoal border-2 border-brand-charcoal py-2 px-3 text-[10px] font-mono font-black uppercase inline-flex items-center justify-center gap-1.5"
                  >
                    <span>{scholarship.enlaceLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </details>
            );
          })}
        </div>
      </details>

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
