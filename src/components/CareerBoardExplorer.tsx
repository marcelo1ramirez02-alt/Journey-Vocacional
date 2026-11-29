import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, FileText, Info, Wrench } from 'lucide-react';
import type { GraphNode } from '../data';

interface CareerBoardExplorerProps {
  nodes: GraphNode[];
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

interface BoardColumn {
  key: string;
  title: string;
  nodes: GraphNode[];
}

const STUDENT_COLUMNS = [
  'Carrera base',
  'Fundamentos',
  'Herramientas',
  '1. Puestos de prácticas',
  '2. Herramientas / habilidades',
  '',
  '3. Puestos junior',
  '4. Competencias senior',
  '5. Certificaciones / posgrado',
  '6. Puestos senior / especialista'
];

const PROFESSIONAL_COLUMNS = [
  '1. Puestos de prácticas',
  '2. Herramientas / habilidades',
  '',
  '3. Puestos junior',
  '4. Competencias senior',
  '5. Certificaciones / posgrado',
  '6. Puestos senior / especialista'
];

export default function CareerBoardExplorer({
  nodes,
  selectedNodeId,
  onSelectNode
}: CareerBoardExplorerProps) {
  const columns = useMemo<BoardColumn[]>(() => {
    const hasCareerBase = nodes.some((node) => node.id === 'dynamic-base');
    const expectedX = hasCareerBase
      ? [120, 380, 640, 940, 1220, 1500, 1780, 2060, 2340, 2620]
      : [150, 430, 710, 990, 1270, 1550, 1830];
    const titles = hasCareerBase ? STUDENT_COLUMNS : PROFESSIONAL_COLUMNS;
    const alternativeIndex = hasCareerBase ? 5 : 2;

    return expectedX
      .map((x, index) => ({
        key: String(x),
        title: titles[index],
        nodes: nodes.filter((node) => node.x === x)
      }))
      .filter((column, index) => column.nodes.length > 0 && index !== alternativeIndex);
  }, [nodes]);

  const [activeColumnKey, setActiveColumnKey] = useState(columns[0]?.key || '');
  const selectedNode = nodes.find((node) => node.id === selectedNodeId) || null;
  const activeColumn = columns.find((column) => column.key === activeColumnKey) || columns[0];

  useEffect(() => {
    if (columns.length === 0) return;
    const selectedColumn = columns.find((column) =>
      column.nodes.some((node) => node.id === selectedNodeId)
    );
    if (selectedColumn) setActiveColumnKey(selectedColumn.key);
  }, [columns, selectedNodeId]);

  const chooseColumn = (column: BoardColumn) => {
    setActiveColumnKey(column.key);
    if (!column.nodes.some((node) => node.id === selectedNodeId)) {
      onSelectNode(column.nodes[0].id);
    }
  };

  if (!activeColumn || !selectedNode) return null;

  return (
    <section className="mt-4 bg-white border-2 border-brand-charcoal shadow-[6px_6px_0px_rgba(51,49,51,1)] overflow-hidden">
      <header className="bg-brand-charcoal text-white px-4 py-3">
        <h3 className="text-xs sm:text-sm font-mono font-black uppercase">Explora el contenido de la pizarra</h3>
        <p className="text-[10px] text-white/70 mt-1">Elige una etapa, luego un elemento y revisa su información.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr_1.7fr] min-h-[420px]">
        <nav aria-label="Etapas de la pizarra" className="border-b-2 lg:border-b-0 lg:border-r-2 border-brand-charcoal p-3">
          <h4 className="text-[9px] font-mono font-black uppercase text-brand-charcoal/55 mb-2">1 · Etapas</h4>
          <div className="space-y-1.5">
            {columns.map((column) => (
              <button
                key={column.key}
                type="button"
                onClick={() => chooseColumn(column)}
                className={`w-full text-left border-2 px-3 py-2.5 text-[10px] font-mono font-black uppercase transition-colors ${
                  activeColumn.key === column.key
                    ? 'bg-brand-blue text-white border-brand-charcoal'
                    : 'bg-white text-brand-charcoal border-brand-charcoal/20 hover:border-brand-blue hover:bg-brand-light-blue/30'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  {column.title}
                  <span className="text-[9px] opacity-75">{column.nodes.length}</span>
                </span>
              </button>
            ))}
          </div>
        </nav>

        <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-brand-charcoal p-3">
          <h4 className="text-[9px] font-mono font-black uppercase text-brand-charcoal/55 mb-2">2 · {activeColumn.title}</h4>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {activeColumn.nodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  className={`w-full text-left border-2 p-2.5 transition-colors ${
                    isSelected
                      ? 'border-brand-blue bg-brand-light-blue/30 shadow-[2px_2px_0px_rgba(51,49,51,1)]'
                      : 'border-brand-charcoal/20 bg-white hover:border-brand-blue/60'
                  }`}
                >
                  <span className="inline-flex text-[8px] font-mono font-black uppercase px-1.5 py-0.5 border border-brand-blue/25 bg-brand-light-blue/30 text-brand-blue mb-1.5">
                    {node.type}
                  </span>
                  <span className="block text-[11px] leading-snug font-black text-brand-charcoal">{node.title}</span>
                  <span className="mt-2 flex items-center justify-between text-[8px] font-mono uppercase text-brand-blue">
                    <span>{node.priority}</span>
                    <span className="flex items-center gap-1">Ver detalles <ArrowRight className="h-2.5 w-2.5" /></span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <article className="p-4 sm:p-5 min-w-0">
          <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-brand-charcoal/10">
            <div>
              <span className="inline-flex items-center gap-1 text-[9px] font-mono font-black uppercase text-brand-blue mb-1">
                <Info className="h-3 w-3" /> 3 · Detalle seleccionado
              </span>
              <h4 className="text-base sm:text-lg font-black uppercase leading-tight text-brand-charcoal">{selectedNode.title}</h4>
            </div>
            <span className="shrink-0 text-[8px] font-mono font-black uppercase px-2 py-1 border border-brand-charcoal/20">{selectedNode.type}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
            <div className="bg-brand-bg border border-brand-charcoal/10 p-3">
              <h5 className="text-[9px] font-mono font-black uppercase text-brand-charcoal/60 mb-1">¿Qué es?</h5>
              <p className="text-[11px] leading-relaxed text-brand-charcoal/85">{selectedNode.description}</p>
            </div>
            <div className="bg-brand-light-blue/20 border border-brand-blue/20 p-3">
              <h5 className="text-[9px] font-mono font-black uppercase text-brand-blue mb-1">¿Por qué es fundamental?</h5>
              <p className="text-[11px] leading-relaxed text-brand-charcoal/85">{selectedNode.whyItMatters}</p>
            </div>
          </div>

          {selectedNode.howToDevelop && (
            <div className="bg-emerald-50/30 border border-emerald-600/20 p-3 mb-3">
              <h5 className="text-[9px] font-mono font-black uppercase text-emerald-700 mb-1">¿Cómo desarrollarlo?</h5>
              <p className="text-[11px] leading-relaxed whitespace-pre-line text-brand-charcoal/85">{selectedNode.howToDevelop}</p>
            </div>
          )}

          {selectedNode.relatedTools.length > 0 && (
            <div className="mb-3">
              <h5 className="text-[9px] font-mono font-black uppercase text-cyan-700 mb-1.5 flex items-center gap-1"><Wrench className="h-3 w-3" /> Herramientas asociadas</h5>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.relatedTools.map((tool) => <span key={tool} className="text-[9px] font-mono font-bold bg-cyan-50 text-cyan-800 border border-cyan-700/20 px-2 py-1">{tool}</span>)}
              </div>
            </div>
          )}

          {selectedNode.suggestedProject && (
            <div className="bg-emerald-50/40 border border-emerald-600/25 p-3 mb-3">
              <h5 className="text-[9px] font-mono font-black uppercase text-emerald-800 mb-1 flex items-center gap-1"><FileText className="h-3 w-3" /> Proyecto para tu CV</h5>
              <p className="text-[11px] leading-relaxed text-brand-charcoal/85">{selectedNode.suggestedProject}</p>
            </div>
          )}

          {(selectedNode.requiredTechSkills || selectedNode.requiredSoftSkills || selectedNode.practiceReq || selectedNode.juniorReq || selectedNode.industries?.length) && (
            <details className="border-t border-brand-charcoal/10 pt-2">
              <summary className="cursor-pointer text-[9px] font-mono font-black uppercase text-brand-blue">Requisitos y contexto adicional</summary>
              <div className="space-y-2 pt-2 text-[11px] leading-relaxed text-brand-charcoal/80">
                {selectedNode.requiredTechSkills && <p><strong>Habilidades técnicas:</strong> {selectedNode.requiredTechSkills}</p>}
                {selectedNode.requiredSoftSkills && <p><strong>Habilidades personales:</strong> {selectedNode.requiredSoftSkills}</p>}
                {selectedNode.practiceReq && <p><strong>Prácticas:</strong> {selectedNode.practiceReq}</p>}
                {selectedNode.juniorReq && <p><strong>Puesto junior:</strong> {selectedNode.juniorReq}</p>}
                {selectedNode.industries?.map((industry) => <p key={industry.name}><strong>{industry.name}:</strong> {industry.detail}</p>)}
              </div>
            </details>
          )}
        </article>
      </div>
    </section>
  );
}
