import React from 'react';
import { Scale, Cpu, ShieldCheck, Sparkles, TrendingUp, Layers, MessageSquare } from 'lucide-react';
import CornerCuts from './CornerCuts';

export default function ValueProps() {
  const props = [
    {
      icon: <MessageSquare className="h-6 w-6 text-brand-blue" />,
      title: "Descubre tu Vocación",
      desc: "Sin preguntas aburridas ni tecnicismos complicados. Identificamos tus intereses y talentos reales a través de una conversación cercana sobre lo que te gusta hacer en tu día a día."
    },
    {
      icon: <Scale className="h-6 w-6 text-brand-blue" />,
      title: "Mesa de Decisión Lado a Lado",
      desc: "Recibe al menos 3 caminos posibles (carreras universitarias de 5-7 años y programas técnicos de 3 años) explicados en lenguaje simple para ti y tu familia."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-blue" />,
      title: "Realidad Familiar y Costos",
      desc: "Cruzamos tus intereses con el presupuesto mensual de casa, mostrándote opciones desde S/ 0 (públicas/becas) hasta institutos y universidades con alta salida laboral."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-brand-blue" />,
      title: "Consulta Puestos Reales",
      desc: "Pregúntale al chatbot cuál es la diferencia entre una carrera de 5 años y una técnica de 3 años, o qué puestos laborales existen exactamente según lo que te gusta."
    },
    {
      icon: <Cpu className="h-6 w-6 text-brand-blue" />,
      title: "Árbol de Futuro Journey",
      desc: "Al elegir cualquiera de tus 3 caminos recomendados, explora en vivo el mapa interactivo con las herramientas, prácticas y puestos a los que podrás llegar."
    }
  ];

  return (
    <section 
      id="propuesta" 
      className="bg-brand-bg py-16 sm:py-24 border-t-2 border-brand-charcoal relative overflow-hidden"
      data-scroll-section
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="lg:text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-charcoal bg-[#FFFFFF] border-2 border-brand-charcoal px-3 py-1 shadow-[2px_2px_0px_rgba(51,49,51,1)] inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-brand-blue" />
            <span>[ ADIÓS A LOS TEST VOCACIONALES GENÉRICOS ]</span>
          </span>
          <h2 className="text-3xl font-black uppercase text-brand-charcoal tracking-tight sm:text-4xl mt-4">
            la herramienta te orienta con datos reales. la decisión siempre es tuya.
          </h2>
          <p className="mt-3 text-brand-charcoal/80 text-xs sm:text-sm leading-relaxed font-medium">
            Muchos jóvenes de 4.° y 5.° de secundaria abandonan en el primer año porque eligieron a ciegas o por presión. Journey conecta tus intereses, tus cursos del cole y la economía familiar con 40 carreras y programas técnicos de su catálogo educativo.
          </p>
        </div>

        {/* Features Bento/Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Main big value card (High Contrast Blue) */}
          <div className="md:col-span-2 lg:col-span-1 border-2 border-brand-charcoal bg-brand-blue text-white p-8 flex flex-col justify-between relative overflow-hidden shadow-[4px_4px_0px_rgba(51,49,51,1)]">
            <CornerCuts size={16} color="text-brand-bg" />
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-white text-brand-charcoal border border-brand-charcoal px-2 py-0.5 inline-block">
                PARA EL JOVEN Y SU FAMILIA
              </span>
              <h3 className="text-2xl font-black uppercase mt-4 leading-[1.1] font-sans">
                Entiende por qué cada camino encaja contigo
              </h3>
              <p className="text-xs text-brand-light-blue mt-4 leading-relaxed font-medium">
                No te damos un resultado frío. Te explicamos por qué cada carrera o programa técnico aprovecha tus fortalezas escolares, cuánto dura, qué requisitos pide y cómo encaja con la tranquilidad económica de tu hogar.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 pt-4 border-t border-white/20">
              <span className="text-3xl font-black font-mono">40</span>
              <span className="text-[9px] font-mono font-bold uppercase text-brand-light-blue/80 leading-snug">
                Carreras universitarias y programas técnicos comparados en tiempo real
              </span>
            </div>
          </div>

          {/* Individual Feature Cards */}
          {props.map((prop, idx) => (
            <div
              key={idx}
              className="relative border-2 border-brand-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_rgba(51,49,51,1)] hover:shadow-[6px_6px_0px_rgba(0,66,255,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200 overflow-hidden"
            >
              <CornerCuts size={16} color="text-brand-bg" />
              <div className="flex h-12 w-12 items-center justify-center border-2 border-brand-charcoal bg-brand-light-blue mb-6">
                {prop.icon}
              </div>
              <h3 className="text-base sm:text-lg font-black uppercase text-brand-charcoal font-mono mb-2">
                {prop.title}
              </h3>
              <p className="text-xs text-brand-charcoal/70 leading-relaxed font-medium">
                {prop.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
