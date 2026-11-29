import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, Clock, DollarSign, GraduationCap, Briefcase, BookOpen, Compass, Database } from 'lucide-react';
import { VocationalCareer } from '../types';
import { fetchCareersFromSupabase } from '../lib/supabaseClient';
import { MANANTIAL_CAREERS } from '../data/manantialData';
import CornerCuts from './CornerCuts';

interface ComparisonCardsProps {
  onSelectCareerForOnboarding?: () => void;
}

export default function ComparisonCards({ onSelectCareerForOnboarding }: ComparisonCardsProps) {
  const [careers, setCareers] = useState<VocationalCareer[]>(MANANTIAL_CAREERS);
  const [dbSource, setDbSource] = useState<'supabase' | 'local_fallback'>('local_fallback');
  const [areaFilter, setAreaFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'Carrera universitaria' | 'Programa técnico'>('all');
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    fetchCareersFromSupabase().then(({ careers: loaded, source }) => {
      setCareers(loaded);
      setDbSource(source);
    });
  }, []);

  const areas = ['all', 'Tecnología', 'Ingeniería', 'Salud', 'Negocios', 'Sociales y comunicación', 'Arte y diseño', 'Industria', 'Servicios'];

  const filteredCareers = careers.filter((c) => {
    const matchesArea = areaFilter === 'all' || c.area === areaFilter;
    const matchesType = typeFilter === 'all' || c.tipo === typeFilter;
    return matchesArea && matchesType;
  });

  const visibleCareers = showAll ? filteredCareers : filteredCareers.slice(0, 9);

  return (
    <section 
      id="comparador" 
      className="bg-brand-bg py-16 sm:py-24 border-t-2 border-brand-charcoal"
      data-scroll-section
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-charcoal bg-[#FFFFFF] border-2 border-brand-charcoal px-3 py-1 shadow-[2px_2px_0px_rgba(51,49,51,1)] inline-flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-brand-blue" />
              <span>[ CATÁLOGO OFICIAL · 40 CARRERAS Y PROGRAMAS TÉCNICOS ]</span>
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border-2 border-brand-charcoal px-2.5 py-1 inline-flex items-center gap-1">
              <Database className="h-3 w-3" />
              <span>{dbSource === 'supabase' ? 'Supabase DB Activa' : 'Base de Datos Sincronizada'}</span>
            </span>
          </div>

          <h2 className="text-3xl font-black uppercase text-brand-charcoal tracking-tight sm:text-4xl mt-4">
            explora las 40 opciones con costos, duración y salidas laborales
          </h2>
          <p className="mt-3 text-brand-charcoal/80 text-xs sm:text-sm font-medium">
            Compara carreras universitarias (5 a 7 años) y programas técnicos de rápida inserción (3 años), sus pensiones referenciales en soles, cursos del colegio afines y puestos de trabajo.
          </p>
        </div>

        {/* Type Filter */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-5 select-none">
          {(['all', 'Carrera universitaria', 'Programa técnico'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`brutalist-button text-xs py-2 px-4 shadow-[2px_2px_0px_rgba(51,49,51,1)] ${
                typeFilter === t
                  ? 'bg-brand-charcoal text-white'
                  : 'bg-white text-brand-charcoal'
              }`}
            >
              <CornerCuts size={6} color="text-brand-bg" />
              {t === 'all' ? '🎓 Todas las Modalidades (40)' : t === 'Carrera universitaria' ? '🏛️ Carreras Universitarias (26)' : '⚡ Programas Técnicos (14)'}
            </button>
          ))}
        </div>

        {/* Area Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 select-none">
          {areas.map((area) => (
            <button
              key={area}
              onClick={() => setAreaFilter(area)}
              className={`brutalist-button text-[11px] py-1.5 px-3 shadow-[2px_2px_0px_rgba(51,49,51,1)] ${
                areaFilter === area
                  ? 'bg-brand-blue text-white'
                  : 'bg-white text-brand-charcoal'
              }`}
            >
              <CornerCuts size={6} color="text-brand-bg" />
              {area === 'all' ? 'Todas las Áreas' : area}
            </button>
          ))}
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCareers.map((career) => {
            const isTech = career.tipo.toLowerCase().includes('técnico');
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.25 }}
                key={career.id}
                className="relative border-2 border-brand-charcoal bg-white p-6 flex flex-col justify-between shadow-[4px_4px_0px_rgba(51,49,51,1)] hover:shadow-[6px_6px_0px_rgba(0,66,255,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200 group overflow-hidden"
              >
                <CornerCuts size={12} color="text-brand-bg" />

                <div>
                  {/* Header info */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-brand-charcoal/50 uppercase">
                        {career.area}
                      </span>
                      <h3 className="text-base font-black uppercase text-brand-charcoal group-hover:text-brand-blue transition-colors mt-0.5">
                        {career.nombre}
                      </h3>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 border-2 font-mono font-bold uppercase shrink-0 ${
                      isTech
                        ? 'bg-emerald-500/10 text-emerald-700 border-emerald-600/30'
                        : 'bg-brand-light-blue text-brand-blue border-brand-blue/30'
                    }`}>
                      {isTech ? 'Técnica · 3 Años' : `Univ · ${career.duracion_anios} Años`}
                    </span>
                  </div>

                  {/* Cost & Duration Box */}
                  <div className="grid grid-cols-2 gap-2 my-4 bg-brand-bg p-3 border-2 border-brand-charcoal">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-brand-charcoal/60 font-mono font-black block">
                        PENSIÓN REF. (MES)
                      </span>
                      <span className="text-xs font-mono font-black text-brand-charcoal flex items-center gap-1 mt-0.5">
                        <DollarSign className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                        S/ {career.pension_mensual_min_soles_ref} - S/ {career.pension_mensual_max_soles_ref}
                      </span>
                      {career.pension_mensual_min_soles_ref === 0 && (
                        <span className="text-[8px] font-mono font-bold text-emerald-700 block">
                          *Opción Pública S/ 0 disponible
                        </span>
                      )}
                    </div>
                    <div className="border-l border-brand-charcoal/20 pl-2.5">
                      <span className="text-[9px] uppercase tracking-wider text-brand-charcoal/60 font-mono font-black block">
                        DURACIÓN Y REQUISITO
                      </span>
                      <span className="text-xs font-mono font-black text-brand-charcoal flex items-center gap-1 mt-0.5">
                        <Clock className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        {career.duracion_anios} años
                      </span>
                      <span className="text-[8px] font-mono text-brand-charcoal/70 block truncate" title={career.requisitos}>
                        {career.requisitos}
                      </span>
                    </div>
                  </div>

                  {/* Cursos del Cole & Intereses */}
                  <div className="mb-4">
                    <span className="text-[9px] font-black text-brand-charcoal block mb-1.5 uppercase tracking-wide font-mono flex items-center gap-1">
                      <BookOpen className="h-3 w-3 text-brand-blue" /> Cursos del Cole Relacionados
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {career.cursos_relacionados.split(';').map((curso) => (
                        <span key={curso.trim()} className="text-[9px] font-mono font-bold bg-white text-brand-charcoal border border-brand-charcoal px-2 py-0.5">
                          {curso.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-[9px] font-black text-brand-charcoal/70 block mb-1.5 uppercase tracking-wide font-mono">
                      [ Te gustará si te interesa ]
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {career.intereses_afines.split(';').map((interes) => (
                        <span key={interes.trim()} className="text-[9px] font-mono font-bold bg-purple-50 text-purple-700 border border-purple-500/30 px-2 py-0.5">
                          #{interes.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Salidas Laborales */}
                <div className="pt-3 border-t-2 border-brand-charcoal/10 mt-auto">
                  <span className="text-[9px] font-black text-brand-blue block mb-1.5 uppercase tracking-wide font-mono flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> Salidas Laborales Reales
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {career.salidas_laborales.split(';').map((role) => (
                      <span key={role.trim()} className="text-[9px] font-mono font-bold bg-brand-light-blue text-brand-blue border border-brand-blue/30 px-2 py-0.5">
                        {role.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Show More / CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          {filteredCareers.length > 9 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="brutalist-button brutalist-button-secondary text-xs py-3 px-6 uppercase font-mono font-black"
            >
              <CornerCuts size={6} color="text-brand-bg" />
              {showAll ? 'Mostrar menos carreras' : `Ver las ${filteredCareers.length} carreras del catálogo`}
            </button>
          )}
          {onSelectCareerForOnboarding && (
            <button
              onClick={onSelectCareerForOnboarding}
              className="brutalist-button brutalist-button-primary text-xs py-3 px-6 uppercase font-mono font-black flex items-center gap-2"
            >
              <CornerCuts size={6} color="text-brand-bg" />
              <Compass className="h-4 w-4" />
              ¿No sabes cuál elegir? Averígualo aquí
            </button>
          )}
        </div>

      </div>
    </section>
  );
}
