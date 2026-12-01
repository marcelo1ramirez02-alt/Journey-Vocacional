import { jsPDF } from 'jspdf';
import { CareerTemplate, generateDynamicGraph, GraphNode } from '../data';
import { ANNUAL_SCHOLARSHIPS, AnnualScholarship } from '../data/scholarships';
import { LICENSED_UNIVERSITIES, LicensedUniversity } from '../data/universities';
import { TECHNICAL_INSTITUTES, TechnicalInstitute } from '../data/institutes';
import { mockRoadmaps } from '../data/mockRoadmaps';
import {
  evaluateOptionsForPath,
  filterScholarshipsForStudent,
  getCompatiblePathsForScholarship,
  getTopScholarshipsForPath,
  isScholarshipInSeason
} from './scholarshipMatcher';
import {
  getRecommendedUniversitiesForPath,
  resolveStudentLocation
} from './universityMatcher';
import { getRecommendedInstitutesForPath } from './instituteMatcher';
import { OnboardingData, RecommendedCareerPath } from '../types';

export interface GenerateVocationalPdfParams {
  onboardingData: OnboardingData;
  activeCareerName: string;
  activeTemplate?: CareerTemplate | null;
  scholarships?: AnnualScholarship[];
  universities?: LicensedUniversity[];
  institutes?: TechnicalInstitute[];
}

type RGB = [number, number, number];

interface PdfInstitutionOption {
  university: { id: number; nombre: string; sitioWeb?: string };
  matchedCareerName: string;
  locationLabel: string;
}

// Paleta exacta del sistema de diseño de la UI de Journey (src/index.css)
const COLORS = {
  bg: [248, 248, 249] as RGB, // --color-brand-bg (#F8F8F9)
  white: [255, 255, 255] as RGB,
  charcoal: [51, 49, 51] as RGB, // --color-brand-charcoal (#333133)
  mutedText: [95, 98, 106] as RGB,
  blue: [0, 66, 255] as RGB, // --color-brand-blue (#0042FF)
  lightBlue: [230, 236, 255] as RGB, // --color-brand-light-blue (#E6ECFF)
  softBlueBg: [242, 246, 255] as RGB,
  emerald: [4, 120, 87] as RGB,
  emeraldBg: [236, 253, 245] as RGB,
  emeraldSoft: [243, 253, 248] as RGB,
  amber: [180, 83, 9] as RGB,
  amberBg: [255, 251, 235] as RGB,
  purple: [109, 40, 217] as RGB,
  purpleBg: [245, 243, 255] as RGB,
  cyan: [14, 116, 144] as RGB,
  cyanBg: [236, 254, 255] as RGB,
  borderLight: [209, 213, 219] as RGB
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 12;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 186 mm

// SVG exacto de src/components/JourneyLogo.tsx para estampar el isotipo oficial en el pie de página
const JOURNEY_LOGO_SVG = `<svg viewBox="0 0 500 500" width="256" height="256" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
  <path d="M467.41,52.851l-310.694,325.749c-3.842,4.029 -10.568,4.633 -15.01,1.349c-4.442,-3.284 -4.928,-9.221 -1.085,-13.25l310.694,-325.749c3.842,-4.029 10.568,-4.633 15.01,-1.349c4.442,3.284 4.928,9.221 1.085,13.25Z" fill="#0042ff"/>
  <path d="M466.895,50.08l-344.533,298.834c-4.157,3.606 -10.837,3.58 -14.908,-0.058c-4.07,-3.638 -4,-9.519 0.158,-13.125l344.533,-298.834c4.157,-3.606 10.837,-3.58 14.908,0.058c4.07,3.638 4,9.519 -0.158,13.125Z" fill="#0042ff"/>
  <path d="M468.478,51.645l-200.764,337.379c-2.909,4.889 -9.442,6.934 -14.58,4.564c-5.138,-2.37 -6.947,-8.263 -4.037,-13.152l200.764,-337.379c2.909,-4.889 9.442,-6.934 14.58,-4.564c5.138,2.37 6.947,8.263 4.037,13.152Z" fill="#0042ff"/>
  <path d="M251.63,275.894l13.985,107.307c0.743,5.704 -3.298,10.805 -9.019,11.383c-5.721,0.578 -10.97,-3.584 -11.713,-9.288l-13.985,-107.307c-0.743,-5.704 3.298,-10.805 9.019,-11.383c5.721,-0.578 10.97,3.584 11.713,9.288Z" fill="#0042ff"/>
  <path d="M248.182,281.229l-128.188,69.057c-4.667,2.514 -10.895,1.044 -13.901,-3.281c-3.006,-4.325 -1.657,-9.877 3.01,-12.391l128.188,-69.057c4.667,-2.514 10.895,-1.044 13.901,3.281c3.006,4.325 1.657,9.877 -3.01,12.391Z" fill="#0042ff"/>
  <clipPath id="jclip"><path d="M357.429,16.372l-170.043,433.994l-217.314,-66.006l170.043,-433.994l217.314,66.006Z"/></clipPath>
  <g clip-path="url(#jclip)">
    <path d="M411.449,19.567c27.471,-14.598 52.553,18.12 53.243,17.939c-16.096,22.689 -273.366,275.445 -301.86,306.989c-29.719,32.9 -52.179,42.98 -72.105,29.798c-20.535,-13.585 -21.467,-54.171 13.764,-124.293m360.202,-212.494c1.594,1.433 -193.868,220.475 -194.011,221.382c-54.576,53.268 -87.648,92.625 -114.443,120.864c-23.704,24.982 -60.139,28.575 -75.264,23.521c-55.432,-18.521 -61.972,-116.165 -19.681,-224.101c1.486,-3.794 394.433,-144.883 398.17,-146.914" fill="#0042ff"/>
  </g>
</svg>`;

async function renderJourneyLogoPngDataUrl(): Promise<string | null> {
  if (typeof document === 'undefined') return null;
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 192;
          canvas.height = 192;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(JOURNEY_LOGO_SVG)}`;
    } catch {
      resolve(null);
    }
  });
}

function cleanPdfText(input?: string | null): string {
  if (typeof input !== 'string' || !input) return '';
  return input
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/[➔➜➝➞⟶→]/g, '->')
    .replace(/[↓⬇]/g, 'v')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, '-')
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function getBaseUrl(input?: string): string {
  if (!input) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    return url.hostname.replace(/^www\./i, '');
  } catch {
    return input.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0];
  }
}

function setFill(pdf: jsPDF, rgb: RGB) {
  pdf.setFillColor(rgb[0], rgb[1], rgb[2]);
}

function setStroke(pdf: jsPDF, rgb: RGB) {
  pdf.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function setTextCol(pdf: jsPDF, rgb: RGB) {
  pdf.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function initJourneyPageBackground(pdf: jsPDF) {
  setFill(pdf, COLORS.bg);
  pdf.rect(0, 0, PAGE_W, PAGE_H, 'F');
}

/**
 * Estampa el pie de página oficial de Journey (isotipo + JOURNEY + badge VOCACIONAL) en todas las páginas.
 */
function stampAllJourneyFooters(pdf: jsPDF, logoPng: string | null) {
  const total = pdf.getNumberOfPages();
  const footerTopY = PAGE_H - 13.5;

  for (let i = 1; i <= total; i++) {
    pdf.setPage(i);

    // Línea divisoria superior estilo Navbar/Footer de Journey
    setFill(pdf, COLORS.white);
    pdf.rect(0, footerTopY, PAGE_W, 13.5, 'F');
    setStroke(pdf, COLORS.charcoal);
    pdf.setLineWidth(0.5);
    pdf.line(0, footerTopY, PAGE_W, footerTopY);

    // Logo oficial Journey a la izquierda
    const logoX = MARGIN_X;
    const logoY = footerTopY + 2.6;
    if (logoPng) {
      pdf.addImage(logoPng, 'PNG', logoX, logoY, 8, 8);
    } else {
      // Respaldo vectorial del avión/cohete de Journey si Image no cargara
      setFill(pdf, COLORS.blue);
      pdf.triangle(logoX + 7.5, logoY + 0.8, logoX + 0.6, logoY + 4.4, logoX + 3.6, logoY + 5.4, 'F');
      pdf.triangle(logoX + 7.5, logoY + 0.8, logoX + 3.6, logoY + 5.4, logoX + 4.8, logoY + 7.6, 'F');
    }

    // Texto "JOURNEY" idéntico a Navbar.tsx
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    setTextCol(pdf, COLORS.charcoal);
    pdf.text('JOURNEY', logoX + 9.6, footerTopY + 8);

    // Badge azul "VOCACIONAL" con borde #333133 idéntico a Navbar.tsx
    const badgeX = logoX + 30.2;
    const badgeY = footerTopY + 4.2;
    setFill(pdf, COLORS.blue);
    setStroke(pdf, COLORS.charcoal);
    pdf.setLineWidth(0.35);
    pdf.rect(badgeX, badgeY, 18.5, 4.7, 'FD');
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(6.2);
    setTextCol(pdf, COLORS.white);
    pdf.text('VOCACIONAL', badgeX + 9.25, badgeY + 3.25, { align: 'center' });

    // Lema central + numeración derecha en fuente monospace
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(6.8);
    setTextCol(pdf, COLORS.mutedText);
    pdf.text(
      `[ LA HERRAMIENTA ORIENTA, TU DECIDES · PAGINA ${i} DE ${total} ]`,
      PAGE_W - MARGIN_X,
      footerTopY + 7.6,
      { align: 'right' }
    );
  }
}

/**
 * Dibuja los cortes angulares característicos (<CornerCuts />) en las 4 esquinas de las tarjetas principales.
 */
function drawCornerCuts(pdf: jsPDF, x: number, y: number, w: number, h: number, size: number = 2.6, cutColor: RGB = COLORS.bg) {
  setFill(pdf, cutColor);
  // Top-left
  pdf.triangle(x - 0.1, y - 0.1, x + size, y - 0.1, x - 0.1, y + size, 'F');
  // Top-right
  pdf.triangle(x + w + 0.1, y - 0.1, x + w - size, y - 0.1, x + w + 0.1, y + size, 'F');
  // Bottom-right
  pdf.triangle(x + w + 0.1, y + h + 0.1, x + w - size, y + h + 0.1, x + w + 0.1, y + h - size, 'F');
  // Bottom-left
  pdf.triangle(x - 0.1, y + h + 0.1, x + size, y + h + 0.1, x - 0.1, y + h - size, 'F');
}

function drawBrutalistCard(
  pdf: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  options?: {
    fill?: RGB;
    shadowOffset?: number;
    shadowColor?: RGB;
    borderColor?: RGB;
    lineWidth?: number;
    accentTopColor?: RGB;
    cornerCuts?: boolean;
    cornerCutSize?: number;
  }
) {
  const shadow = options?.shadowOffset ?? 1.25;
  const shadowCol = options?.shadowColor ?? COLORS.charcoal;
  const fill = options?.fill ?? COLORS.white;
  const border = options?.borderColor ?? COLORS.charcoal;
  const lw = options?.lineWidth ?? 0.55;

  if (shadow > 0) {
    setFill(pdf, shadowCol);
    pdf.rect(x + shadow, y + shadow, w, h, 'F');
  }

  setFill(pdf, fill);
  setStroke(pdf, border);
  pdf.setLineWidth(lw);
  pdf.rect(x, y, w, h, 'FD');

  if (options?.accentTopColor) {
    setFill(pdf, options.accentTopColor);
    pdf.rect(x + 0.28, y + 0.28, w - 0.56, 1.8, 'F');
  }

  if (options?.cornerCuts) {
    drawCornerCuts(pdf, x, y, w, h, options.cornerCutSize ?? 2.5, COLORS.bg);
  }
}

function drawBadge(
  pdf: jsPDF,
  text: string,
  x: number,
  y: number,
  bg: RGB,
  fg: RGB,
  bordered: boolean = true,
  borderCol: RGB = COLORS.charcoal,
  fontSize: number = 6.5,
  font: 'helvetica' | 'courier' = 'courier'
): number {
  const clean = cleanPdfText(text).toUpperCase();
  pdf.setFont(font, 'bold');
  pdf.setFontSize(fontSize);
  const w = pdf.getTextWidth(clean) + 4;
  const h = Math.max(4.6, fontSize * 0.55 + 1.2);
  setFill(pdf, bg);
  if (bordered) {
    setStroke(pdf, borderCol);
    pdf.setLineWidth(0.32);
    pdf.rect(x, y, w, h, 'FD');
  } else {
    pdf.rect(x, y, w, h, 'F');
  }
  setTextCol(pdf, fg);
  pdf.text(clean, x + 2, y + Math.max(3.2, fontSize * 0.49));
  return w;
}

function drawClampedText(
  pdf: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  maxLines: number,
  options?: {
    font?: 'helvetica' | 'courier';
    style?: 'normal' | 'bold';
    fontSize?: number;
    lineHeightMm?: number;
    color?: RGB;
  }
): number {
  const clean = cleanPdfText(text);
  if (!clean) return y;
  const font = options?.font ?? 'helvetica';
  const style = options?.style ?? 'normal';
  const fontSize = options?.fontSize ?? 8;
  const lineHeight = options?.lineHeightMm ?? fontSize * 0.43;
  const color = options?.color ?? COLORS.charcoal;

  pdf.setFont(font, style);
  pdf.setFontSize(fontSize);
  setTextCol(pdf, color);

  const rawLines: string[] = pdf.splitTextToSize(clean, maxWidth);
  const lines = rawLines.slice(0, maxLines);
  if (rawLines.length > maxLines && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length > 3 ? `${last.slice(0, Math.max(1, last.length - 3)).trim()}...` : `${last}...`;
  }

  lines.forEach((ln, idx) => {
    pdf.text(ln, x, y + idx * lineHeight);
  });

  return y + lines.length * lineHeight;
}

function drawDownArrow(pdf: jsPDF, centerX: number, topY: number, bottomY: number, color: RGB = COLORS.charcoal) {
  setStroke(pdf, color);
  setFill(pdf, color);
  pdf.setLineWidth(0.75);
  pdf.line(centerX, topY, centerX, bottomY - 2);
  pdf.triangle(
    centerX - 1.9,
    bottomY - 2.4,
    centerX + 1.9,
    bottomY - 2.4,
    centerX,
    bottomY,
    'F'
  );
}

function buildFallbackTemplateForPath(path: RecommendedCareerPath): CareerTemplate {
  const normKey = path.nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_');

  const mockMatch = Object.values(mockRoadmaps).find((m) =>
    normKey.includes(
      m.careerName
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .split(' ')[0]
    )
  );

  const courses = path.cursos_relacionados
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);
  const roles = (
    path.suggestedJobRoles && path.suggestedJobRoles.length > 0
      ? path.suggestedJobRoles
      : path.salidas_laborales.split(';').map((s) => s.trim())
  ).filter(Boolean);

  const foundations = [0, 1, 2].map((i) => {
    const mockBase = mockMatch?.commonBases?.[i];
    const courseRef = courses[i % Math.max(1, courses.length)] || 'Fundamentos de especialidad';
    return {
      title: mockBase?.title || `Fundamentos de ${courseRef} aplicados a ${path.nombre}`,
      desc:
        mockBase?.description ||
        `Base conceptual indispensable de ${path.nombre} conectada con tus habilidades en ${courseRef.toLowerCase()}.`,
      tool: mockBase?.skills?.[0] || courseRef,
      why: `Te da criterio técnico sólido para destacar desde los primeros ciclos de ${path.nombre}.`,
      project: `Desarrollar un caso práctico documentado resolviendo un problema introductorio de ${path.area.toLowerCase()}.`
    };
  });

  const defaultToolsByArea: Record<string, string[]> = {
    Tecnología: ['Git y GitHub', 'SQL y Bases de Datos', 'Python / VS Code'],
    Ingeniería: ['Excel Avanzado y KPIs', 'AutoCAD / Modelado Técnico', 'Power BI / Simulación'],
    Industria: ['Lectura de Planos y PLC', 'Instrumentación y Seguridad', 'Gestión de Mantenimiento'],
    Salud: ['Protocolos Clínicos y Bioseguridad', 'Historia Clínica Digital', 'Análisis de Casos de Salud'],
    Negocios: ['Excel Financiero y Tablas Dinámicas', 'Power BI / Dashboards', 'CRM y Gestión Ágil (Trello/Notion)'],
    'Sociales y comunicación': ['Redacción Estratégica e Investigación', 'Suite Digital / Edición', 'Gestión de Proyectos Sociales'],
    'Arte y diseño': ['Figma y Prototipado UI', 'Suite Gráfica / Ilustración Digital', 'Presentación de Portafolio'],
    Servicios: ['Gestión Operativa y Costos', 'Estándares de Calidad y Servicio', 'Herramientas Digitales de Reservas/Ventas']
  };

  const areaTools = defaultToolsByArea[path.area] || [
    'Excel Profesional',
    'Gestión de Proyectos',
    'Análisis de Información'
  ];

  const tools = [0, 1, 2].map((i) => ({
    title: areaTools[i] || `Herramienta clave ${i + 1}`,
    desc: `Dominio práctico de ${areaTools[i]} para resolver tareas reales en equipos de ${path.area.toLowerCase()}.`,
    tool: areaTools[i],
    why: `Es una de las herramientas más pedidas en convocatorias de primeras prácticas de ${path.nombre}.`,
    project: `Construir un entregable aplicado con ${areaTools[i]} orientado a ${roles[i % Math.max(1, roles.length)] || path.area}.`
  }));

  const areas = [0, 1, 2].map((i) => {
    const roleName = roles[i] || roles[0] || `Especialidad ${i + 1} en ${path.nombre}`;
    const practiceTitle = roleName.toLowerCase().startsWith('practicante')
      ? roleName
      : `Practicante de ${roleName}`;
    return {
      id: `area_${i + 1}`,
      name: roleName,
      description: `Línea laboral enfocada en ${roleName.toLowerCase()} dentro del sector de ${path.area.toLowerCase()}.`,
      why: `Alta proyección de empleabilidad para estudiantes de ${path.nombre}.`,
      subareas: [
        {
          name: roleName,
          desc: `Aplicación directa en ${roleName.toLowerCase()}.`,
          tools: [areaTools[i % areaTools.length], areaTools[(i + 1) % areaTools.length]],
          skills: 'Resolución de problemas, trabajo en equipo y comunicación efectiva'
        }
      ],
      practiceRole: {
        title: practiceTitle,
        desc: `Rol de primer empleo o prácticas preprofesionales apoyando en ${roleName.toLowerCase()}, elaboración de reportes y ejecución operativa guiada.`,
        why: `Puerta de entrada ideal para ganar experiencia real mientras cursas los ciclos intermedios o finales de ${path.nombre}.`,
        tools: [areaTools[i % areaTools.length], areaTools[(i + 1) % areaTools.length]],
        project: `Crear un proyecto demostrativo de ${roleName.toLowerCase()} con datos reales o simulados, documentando el problema, las herramientas usadas (${areaTools[i % areaTools.length]}) y los resultados logrados.`,
        req: `${path.requisitos}. Dominio inicial de ${areaTools[i % areaTools.length]} y disposición para aprender en equipo.`
      },
      juniorRole: {
        title: `Analista / Asistente Junior de ${roleName}`,
        desc: `Ejecución autónoma de procesos y proyectos en ${roleName.toLowerCase()}.`,
        why: `Consolidación profesional tras tus primeras prácticas.`,
        tools: areaTools,
        project: `Portafolio con indicadores de impacto en ${roleName.toLowerCase()}.`,
        req: `6 a 12 meses de prácticas previas en ${roleName.toLowerCase()}.`
      },
      specRole: {
        title: `Especialista Senior en ${roleName}`,
        desc: `Liderazgo técnico y toma de decisiones estratégicas en ${roleName.toLowerCase()}.`,
        why: `Crecimiento de largo plazo.`,
        tools: areaTools,
        project: `Liderazgo de implementación integral.`,
        req: `Experiencia consolidada y especialización continua.`
      },
      industries: [
        {
          name: `Sector ${path.area}`,
          detail: `Empresas e instituciones que demandan perfiles de ${roleName.toLowerCase()}.`
        }
      ],
      certification: {
        title: `Certificación Aplicada en ${roleName}`,
        description: `Acreditación complementaria para potenciar tu perfil.`,
        howToDevelop: `Completar proyectos prácticos y evaluación técnica.`,
        relatedTools: [areaTools[i % areaTools.length]]
      }
    };
  });

  return {
    title: path.nombre,
    description: path.whyItFitsStudent,
    foundations,
    tools,
    areas
  };
}

function getCareerLevelRoles(path: RecommendedCareerPath, template: CareerTemplate): string {
  const areas = template.areas || [];
  const collect = (pick: (area: CareerTemplate['areas'][number]) => string) =>
    [...new Set(areas.map(pick).map((role) => cleanPdfText(role)).filter(Boolean))].slice(0, 2);
  const fallback = path.suggestedJobRoles.filter(Boolean);
  const roles = [
    ['Practicantes', collect((area) => area.practiceRole?.title)],
    ['Junior', collect((area) => area.juniorRole?.title)],
    ['Senior', collect((area) => area.specRole?.title)]
  ] as const;
  return roles.map(([level, titles], index) => {
    const selected = titles.length ? titles : [fallback[index] || path.nombre];
    return `${level}: ${selected.join(' · ')}`;
  }).join('\n');
}

function getPathSkills(template: CareerTemplate): string {
  const skills = [
    ...(Array.isArray(template.tools) ? template.tools.map((tool) => tool?.title) : []),
    ...(Array.isArray(template.areas)
      ? template.areas.flatMap((area) =>
          Array.isArray(area?.subareas) ? area.subareas.map((subarea) => subarea?.skills) : []
        )
      : [])
  ]
    .filter((skill): skill is string => typeof skill === 'string')
    .map((skill) => cleanPdfText(skill))
    .filter(Boolean);
  return [...new Set(skills)].slice(0, 3).join(' · ') || 'Comunicación, análisis y trabajo en equipo';
}

function completeTemplateForPdfGraph(path: RecommendedCareerPath, template: CareerTemplate): CareerTemplate {
  const fallback = buildFallbackTemplateForPath(path);
  const areas = [0, 1, 2].map((index) => {
    const area = template.areas?.[index];
    return area?.practiceRole ? area : fallback.areas[index];
  });

  return {
    ...template,
    foundations: Array.isArray(template.foundations) ? template.foundations : fallback.foundations,
    tools: Array.isArray(template.tools) ? template.tools : fallback.tools,
    areas
  };
}

async function resolveTemplateForPath(
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  activeCareerName: string,
  activeTemplate?: CareerTemplate | null
): Promise<CareerTemplate> {
  if (
    activeTemplate &&
    path.nombre.trim().toLowerCase() === activeCareerName.trim().toLowerCase()
  ) {
    return activeTemplate;
  }

  const careerKey = path.nombre.trim().replace(/\s+/g, '_').toLowerCase();
  const industryKey = (path.area || onboardingData.industry || 'general')
    .trim()
    .replace(/\s+/g, '_')
    .toLowerCase();
  const positionKey = (onboardingData.currentPosition || '')
    .trim()
    .replace(/\s+/g, '_')
    .toLowerCase();
  const locLabel = [onboardingData.distrito?.trim(), onboardingData.region?.trim()]
    .filter(Boolean)
    .join(', ');
  const locSlug = locLabel ? `_${locLabel.replace(/\s+/g, '_').toLowerCase()}` : '';

  const candidateCacheKeys = [
    `journey_template_${careerKey}_${industryKey}_${positionKey}${locSlug}_v4`,
    `journey_template_${careerKey}_${(onboardingData.industry || 'general').trim().replace(/\s+/g, '_').toLowerCase()}_${positionKey}${locSlug}_v4`,
    `journey_template_${careerKey}_${industryKey}_${positionKey}_v4`
  ];

  for (const key of candidateCacheKeys) {
    try {
      const cached = localStorage.getItem(key);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.areas) && parsed.areas.length > 0) {
          return parsed as CareerTemplate;
        }
      }
    } catch (_) {}
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch('/api/roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        career: path.nombre,
        industry: path.area || onboardingData.industry || 'General',
        currentPosition: onboardingData.currentPosition || '',
        stage: onboardingData.stage || 'estudiante',
        location: locLabel
      }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.template && Array.isArray(data.template.areas)) {
        try {
          localStorage.setItem(candidateCacheKeys[0], JSON.stringify(data.template));
        } catch (_) {}
        return data.template as CareerTemplate;
      }
    }
  } catch (_) {}

  return buildFallbackTemplateForPath(path);
}

function buildFallbackRecommendedPath(
  onboardingData: OnboardingData,
  careerName: string
): RecommendedCareerPath {
  return {
    careerId: 'C01',
    nombre: careerName,
    tipo: 'Carrera universitaria',
    area: onboardingData.industry || onboardingData.areaOfInterest || 'General',
    duracion_anios: 5,
    pension_mensual_min_soles_ref: 0,
    pension_mensual_max_soles_ref: 2200,
    requisitos: 'Secundaria completa; examen de admisión',
    cursos_relacionados: onboardingData.cursosFuertes || 'Matemática; Comunicación',
    intereses_afines: onboardingData.intereses || 'Desarrollo profesional',
    salidas_laborales: 'Practicante profesional; Analista Junior; Especialista de área',
    affinityScore: 95,
    badgeLabel: 'Camino Principal',
    whyItFitsStudent: `Ruta alineada a tu interés en ${onboardingData.areaOfInterest || careerName}.`,
    familyPeaceOfMind: `Cuenta con alternativas públicas, becas e instituciones licenciadas para planificar en familia.`,
    suggestedJobRoles: ['Practicante profesional', 'Asistente de área', 'Analista Junior']
  };
}

export async function generateVocationalJourneyPDF({
  onboardingData,
  activeCareerName,
  activeTemplate,
  scholarships = ANNUAL_SCHOLARSHIPS,
  universities = LICENSED_UNIVERSITIES,
  institutes = TECHNICAL_INSTITUTES
}: GenerateVocationalPdfParams): Promise<void> {
  const paths: RecommendedCareerPath[] =
    onboardingData.recommendedPaths && onboardingData.recommendedPaths.length > 0
      ? onboardingData.recommendedPaths.slice(0, 3)
      : [buildFallbackRecommendedPath(onboardingData, activeCareerName)];

  const resolvedLoc = resolveStudentLocation(onboardingData);
  const locationDisplay =
    [resolvedLoc.distrito, resolvedLoc.region].filter(Boolean).join(', ') ||
    'Todo el Peru (sin filtro regional)';

  const effectiveData: OnboardingData = {
    ...onboardingData,
    region: resolvedLoc.region,
    distrito: resolvedLoc.distrito,
    ciudad: locationDisplay
  };

  const visibleScholarships = filterScholarshipsForStudent(scholarships, effectiveData);
  const budget = effectiveData.presupuestoMensualSoles || 800;
  const gradoDisplay = effectiveData.grado || '5.° de secundaria';

  // Renderizamos en paralelo las plantillas de los 3 caminos y el isotipo oficial JourneyLogo
  const [templates, logoPng] = await Promise.all([
    Promise.all(
      paths.map((p) => resolveTemplateForPath(p, effectiveData, activeCareerName, activeTemplate))
    ),
    renderJourneyLogoPngDataUrl()
  ]);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // =========================================================================
  // PÁGINA 1: PORTADA + INTERESES/FORTALEZAS + CURSOS + MESA DE DECISIÓN
  // =========================================================================
  initJourneyPageBackground(pdf);

  // 1) Bloque Superior: Título RESULTADOS VOCACIONALES PARA (...) (estilo Banner UI)
  drawBrutalistCard(pdf, MARGIN_X, 12, CONTENT_W, 44, {
    fill: COLORS.white,
    shadowOffset: 1.6,
    cornerCuts: true,
    cornerCutSize: 3
  });

  const wPill1 = drawBadge(
    pdf,
    '[ MESA DE DECISION · TUS 3 CAMINOS POSIBLES ]',
    MARGIN_X + 6,
    18,
    COLORS.blue,
    COLORS.white
  );
  drawBadge(
    pdf,
    `UBICACION: ${locationDisplay}`,
    MARGIN_X + 8 + wPill1,
    18,
    COLORS.emeraldBg,
    COLORS.emerald
  );

  drawClampedText(
    pdf,
    `RESULTADOS VOCACIONALES PARA: ${effectiveData.fullName || 'ESTUDIANTE'} (${gradoDisplay.toUpperCase()})`,
    MARGIN_X + 6,
    31.5,
    CONTENT_W - 12,
    2,
    { font: 'helvetica', style: 'bold', fontSize: 14, lineHeightMm: 6, color: COLORS.charcoal }
  );

  drawClampedText(
    pdf,
    'Orientacion vocacional personalizada con datos reales de empleabilidad, universidades licenciadas cercanas y becas anuales.',
    MARGIN_X + 6,
    46.5,
    CONTENT_W - 12,
    2,
    { font: 'courier', style: 'bold', fontSize: 7.2, lineHeightMm: 3.6, color: COLORS.mutedText }
  );

  // 2) Fila Media: Izquierda "Intereses y Fortalezas" (más ancha y alta para mostrar 100% del texto) | Derecha "Cursos fuertes del cole"
  const leftProfileW = 112;
  const rightProfileX = MARGIN_X + leftProfileW + 6;
  const rightProfileW = CONTENT_W - leftProfileW - 6;

  const interesesBody =
    [
      effectiveData.intereses ? `Intereses: ${effectiveData.intereses}` : '',
      effectiveData.fortalezas ? `Fortalezas: ${effectiveData.fortalezas}` : '',
      effectiveData.estiloTrabajo ? `Estilo de trabajo: ${effectiveData.estiloTrabajo}` : ''
    ]
      .filter(Boolean)
      .join('\n') || 'Interes por resolver retos reales y desarrollar habilidades practicas.';

  // Ajuste adaptativo de fuente según longitud para no truncar intereses ni fortalezas
  const cleanInteresesBody = cleanPdfText(interesesBody);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.6);
  const testLines86 = pdf.splitTextToSize(cleanInteresesBody, leftProfileW - 9) as string[];
  const interesesFontCfg =
    testLines86.length <= 12
      ? { fontSize: 8.6, lineHeightMm: 4.3, maxLines: 13 }
      : testLines86.length <= 16
        ? { fontSize: 7.8, lineHeightMm: 3.7, maxLines: 16 }
        : { fontSize: 7.1, lineHeightMm: 3.3, maxLines: 18 };

  // Caja izquierda: Intereses y Fortalezas (h = 76mm, ocupa de y=64 a y=140 sin tocar Mesa de Decisión en y=146)
  drawBrutalistCard(pdf, MARGIN_X, 64, leftProfileW, 76, {
    fill: COLORS.white,
    shadowOffset: 1.4,
    accentTopColor: COLORS.blue
  });
  drawBadge(
    pdf,
    'TUS INTERESES Y FORTALEZAS',
    MARGIN_X + 4.5,
    70,
    COLORS.lightBlue,
    COLORS.blue
  );
  drawClampedText(
    pdf,
    interesesBody,
    MARGIN_X + 4.5,
    80.5,
    leftProfileW - 9,
    interesesFontCfg.maxLines,
    {
      font: 'helvetica',
      style: 'bold',
      fontSize: interesesFontCfg.fontSize,
      lineHeightMm: interesesFontCfg.lineHeightMm,
      color: COLORS.charcoal
    }
  );

  // Caja derecha: Cursos fuertes del cole (h = 54, centrada verticalmente respecto al bloque superior)
  drawBrutalistCard(pdf, rightProfileX, 72, rightProfileW, 54, {
    fill: COLORS.white,
    shadowOffset: 1.4,
    accentTopColor: COLORS.purple
  });
  drawBadge(
    pdf,
    'CURSOS FUERTES DEL COLE',
    rightProfileX + 4.5,
    78,
    COLORS.purpleBg,
    COLORS.purple
  );
  drawClampedText(
    pdf,
    effectiveData.cursosFuertes || 'Matematica y Comunicacion',
    rightProfileX + 4.5,
    89.5,
    rightProfileW - 9,
    8,
    { font: 'helvetica', style: 'bold', fontSize: 9.2, lineHeightMm: 4.6, color: COLORS.charcoal }
  );

  // 3) Bloque MESA DE DECISIÓN (cabecera oscura idéntica a la UI)
  drawBrutalistCard(pdf, MARGIN_X, 146, CONTENT_W, 24, {
    fill: COLORS.charcoal,
    shadowOffset: 1.5,
    shadowColor: COLORS.blue
  });
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  setTextCol(pdf, COLORS.white);
  pdf.text('MESA DE DECISION · 3 CAMINOS RECOMENDADOS', PAGE_W / 2, 156.5, {
    align: 'center'
  });
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7.2);
  setTextCol(pdf, COLORS.lightBlue);
  pdf.text(
    'Resumen de tus 3 rutas seleccionadas (cada camino se detalla a fondo en las siguientes paginas)',
    PAGE_W / 2,
    164,
    { align: 'center' }
  );

  // 4) Las 3 cajas resumen limpias: Camino 1 | Camino 2 | Camino 3 (idénticas a las tarjetas cerradas de la UI)
  const gap3 = 5;
  const card3W = (CONTENT_W - gap3 * 2) / 3;
  paths.forEach((path, idx) => {
    const cx = MARGIN_X + idx * (card3W + gap3);
    const cy = 179;
    const ch = 101;
    const isTech =
      path.tipo.toLowerCase().includes('técnic') || path.tipo.toLowerCase().includes('tecnic');
    const isSelected = path.nombre.trim().toLowerCase() === activeCareerName.trim().toLowerCase();
    const summaryInstitutions = isTech
      ? (() => {
          const matches = getRecommendedInstitutesForPath(path, effectiveData, institutes, 2);
          return [...matches.publicas, ...matches.privadas].map((item) => item.institute.nombre).slice(0, 2);
        })()
      : (() => {
          const matches = getRecommendedUniversitiesForPath(path, effectiveData, universities, 2);
          return [...matches.publicas, ...matches.privadas].map((item) => item.university.nombre).slice(0, 2);
        })();

    drawBrutalistCard(pdf, cx, cy, card3W, ch, {
      fill: isSelected ? COLORS.softBlueBg : COLORS.white,
      shadowOffset: 1.4,
      accentTopColor: isTech ? COLORS.emerald : COLORS.blue
    });

    drawBadge(
      pdf,
      `CAMINO ${idx + 1}`,
      cx + 4,
      cy + 6,
      COLORS.charcoal,
      COLORS.white,
      false
    );
    drawBadge(
      pdf,
      `${path.affinityScore}% AFINIDAD`,
      cx + 4,
      cy + 12,
      COLORS.blue,
      COLORS.white,
      false,
      COLORS.blue,
      9,
      'helvetica'
    );

    const endTitleY = drawClampedText(
      pdf,
      path.nombre.toUpperCase(),
      cx + 4,
      cy + 24,
      card3W - 8,
      4,
      { font: 'helvetica', style: 'bold', fontSize: 13, lineHeightMm: 5.8, color: COLORS.charcoal }
    );

    const institutionLabelY = Math.max(endTitleY + 3, cy + 33);
    drawClampedText(
      pdf,
      isTech ? 'INSTITUTOS RELACIONADOS' : 'UNIVERSIDADES RELACIONADAS',
      cx + 4,
      institutionLabelY,
      card3W - 8,
      1,
      { font: 'helvetica', style: 'bold', fontSize: 6.5, color: isTech ? COLORS.emerald : COLORS.blue }
    );
    const institutionsEndY = drawClampedText(
      pdf,
      summaryInstitutions.length ? summaryInstitutions.join(' · ') : 'Consulta opciones en las páginas de detalle',
      cx + 4,
      institutionLabelY + 5,
      card3W - 8,
      2,
      { font: 'helvetica', style: 'normal', fontSize: 6.5, lineHeightMm: 3.2, color: COLORS.charcoal }
    );

    const areaY = Math.max(cy + 51, institutionsEndY + 3);
    drawClampedText(pdf, `Area: ${path.area}`, cx + 4, areaY, card3W - 8, 1, {
      font: 'courier',
      style: 'bold',
      fontSize: 7.8,
      color: COLORS.mutedText
    });

    drawBadge(
      pdf,
      path.tipo,
      cx + 4,
      areaY + 6,
      isTech ? COLORS.emeraldBg : COLORS.lightBlue,
      isTech ? COLORS.emerald : COLORS.blue
    );

    setStroke(pdf, COLORS.borderLight);
    pdf.setLineWidth(0.35);
    pdf.line(cx + 4, areaY + 17, cx + card3W - 4, areaY + 17);

    drawClampedText(
      pdf,
      `${path.duracion_anios} anos · S/ ${path.pension_mensual_min_soles_ref} a S/ ${path.pension_mensual_max_soles_ref}/mes`,
      cx + 4,
      areaY + 25,
      card3W - 8,
      2,
      { font: 'courier', style: 'bold', fontSize: 8.6, lineHeightMm: 4.2, color: COLORS.blue }
    );

  });

  // =========================================================================
  // PÁGINA 2: COSTOS Y OPCIONES PARA EVALUAR EN FAMILIA
  // =========================================================================
  pdf.addPage();
  initJourneyPageBackground(pdf);

  drawBrutalistCard(pdf, MARGIN_X, 12, CONTENT_W, 28, {
    fill: COLORS.emeraldSoft,
    shadowOffset: 1.5,
    accentTopColor: COLORS.emerald,
    cornerCuts: true,
    cornerCutSize: 2.5
  });
  drawBadge(
    pdf,
    'GUIA BREVE PARA CONVERSAR EN FAMILIA',
    MARGIN_X + 5,
    16.5,
    COLORS.emeraldBg,
    COLORS.emerald
  );
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  setTextCol(pdf, COLORS.charcoal);
  pdf.text('COSTOS Y OPCIONES PARA EVALUAR EN FAMILIA', MARGIN_X + 5, 26.5);

  drawClampedText(
    pdf,
    `Referencia conversada: hasta S/ ${budget}/mes · ${effectiveData.preferencia || 'Plan familiar por definir'}   |   Preocupacion: ${effectiveData.preocupacion || 'Elegir una opcion con buena salida laboral'}`,
    MARGIN_X + 5,
    33.5,
    CONTENT_W - 10,
    2,
    { font: 'courier', style: 'bold', fontSize: 6.9, lineHeightMm: 3.4, color: COLORS.charcoal }
  );

  paths.forEach((path, idx) => {
    const rowY = 46 + idx * 70;
    const leftW = 49;
    const rightColX = MARGIN_X + leftW + 4;
    const rightColW = CONTENT_W - leftW - 4;
    const fitsMin = path.pension_mensual_min_soles_ref <= budget;

    const [opt1, opt2] = evaluateOptionsForPath(
      path,
      effectiveData,
      undefined,
      visibleScholarships,
      universities,
      institutes
    );

    // Izquierda: Camino i
    drawBrutalistCard(pdf, MARGIN_X, rowY, leftW, 65, {
      fill: COLORS.white,
      shadowOffset: 1.1,
      accentTopColor: COLORS.blue
    });
    drawBadge(
      pdf,
      `CAMINO ${idx + 1}`,
      MARGIN_X + 3,
      rowY + 4.5,
      COLORS.charcoal,
      COLORS.white,
      false
    );
    const afterTitleY = drawClampedText(
      pdf,
      path.nombre.toUpperCase(),
      MARGIN_X + 3,
      rowY + 15,
      leftW - 6,
      4,
      { font: 'helvetica', style: 'bold', fontSize: 9.2, lineHeightMm: 4.1 }
    );
    drawClampedText(
      pdf,
      `${path.duracion_anios} anos\nS/ ${path.pension_mensual_min_soles_ref}-${path.pension_mensual_max_soles_ref} al mes`,
      MARGIN_X + 3,
      afterTitleY + 2.5,
      leftW - 6,
      3,
      { font: 'courier', style: 'bold', fontSize: 7.4, lineHeightMm: 3.8, color: COLORS.blue }
    );
    drawBadge(
      pdf,
      path.pension_mensual_min_soles_ref === 0
        ? 'PUBLICA / BECA'
        : fitsMin
          ? 'EN RANGO REF.'
          : 'EVALUAR APOYO',
      MARGIN_X + 3,
      rowY + 56,
      fitsMin ? COLORS.emeraldBg : COLORS.amberBg,
      fitsMin ? COLORS.emerald : COLORS.amber
    );

    // Derecha arriba: Detalles
    drawBrutalistCard(pdf, rightColX, rowY, rightColW, 24, {
      fill: COLORS.white,
      shadowOffset: 0.9
    });
    drawBadge(pdf, 'DETALLES', rightColX + 3, rowY + 2.5, COLORS.bg, COLORS.charcoal);
    drawClampedText(
      pdf,
      path.familyPeaceOfMind ||
        'Conversen en familia sobre costos, becas y opciones cercanas para este camino.',
      rightColX + 3,
      rowY + 10.5,
      rightColW - 6,
      4,
      { font: 'helvetica', style: 'normal', fontSize: 7.5, lineHeightMm: 3.5 }
    );

    // Derecha abajo: Opción 1 y Opción 2
    const optW = (rightColW - 3.5) / 2;
    const optY = rowY + 26.5;
    const optH = 38.5;

    [opt1, opt2].forEach((opt, oIdx) => {
      const ox = rightColX + oIdx * (optW + 3.5);
      const isAcc = opt.roleLabel === 'Más accesible';
      drawBrutalistCard(pdf, ox, optY, optW, optH, {
        fill: isAcc ? COLORS.emeraldBg : COLORS.softBlueBg,
        shadowOffset: 0.9
      });
      drawBadge(
        pdf,
        `OPCION ${oIdx + 1} · ${opt.roleLabel}`,
        ox + 2.5,
        optY + 2.5,
        isAcc ? COLORS.emerald : COLORS.blue,
        COLORS.white,
        false
      );
      const tEnd = drawClampedText(pdf, opt.title, ox + 2.5, optY + 10.8, optW - 5, 2, {
        font: 'helvetica',
        style: 'bold',
        fontSize: 8.1,
        lineHeightMm: 3.5
      });
      drawClampedText(
        pdf,
        `${opt.institution} · ${opt.timingOrCost}`,
        ox + 2.5,
        tEnd + 0.8,
        optW - 5,
        2,
        { font: 'courier', style: 'bold', fontSize: 6.4, lineHeightMm: 3, color: COLORS.blue }
      );
      drawClampedText(pdf, opt.reason, ox + 2.5, optY + 23.5, optW - 5, 3, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 6.9,
        lineHeightMm: 3.1,
        color: COLORS.charcoal
      });
      if (opt.officialUrl) {
        pdf.setFont('courier', 'bold');
        pdf.setFontSize(6.4);
        setTextCol(pdf, COLORS.blue);
        pdf.text('Ir a web oficial ->', ox + 2.5, optY + optH - 2.2);
        pdf.link(ox + 2, optY + optH - 5.5, 34, 4.5, { url: opt.officialUrl });
      }
    });
  });

  // Conector inferior + flecha ↓ hacia Página 3 (exacto al boceto Pág. 2)
  drawBrutalistCard(pdf, MARGIN_X + 14, 257, CONTENT_W - 28, 12, {
    fill: COLORS.white,
    shadowOffset: 1
  });
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.8);
  setTextCol(pdf, COLORS.charcoal);
  pdf.text(
    'MAS OPCIONES GENERALES PARA LOS 3 CAMINOS PLANTEADOS',
    PAGE_W / 2,
    264.4,
    { align: 'center' }
  );
  drawDownArrow(pdf, PAGE_W / 2, 270.2, 280.5, COLORS.charcoal);

  // =========================================================================
  // PÁGINA 3: TODAS LAS BECAS ANUALES EN UNA SOLA PÁGINA
  // =========================================================================
  pdf.addPage();
  initJourneyPageBackground(pdf);

  drawBrutalistCard(pdf, MARGIN_X, 12, CONTENT_W, 21, {
    fill: COLORS.white,
    shadowOffset: 1.4,
    accentTopColor: COLORS.blue,
    cornerCuts: true,
    cornerCutSize: 2.5
  });
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11.5);
  setTextCol(pdf, COLORS.charcoal);
  pdf.text('BECAS CON CONVOCATORIA ANUAL PARA LOS TRES CAMINOS', PAGE_W / 2, 21, {
    align: 'center'
  });
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(6.9);
  setTextCol(pdf, COLORS.mutedText);
  pdf.text(
    cleanPdfText(
      `Evaluadas para ${gradoDisplay} (${visibleScholarships.length} programas) · Verifica vigencia actual en cada enlace oficial`
    ),
    PAGE_W / 2,
    28,
    { align: 'center' }
  );

  // Cálculo dinámico de altura para que las 6 o 9 becas entren con total claridad en la única Página 3
  const countBecas = Math.max(1, visibleScholarships.length);
  const availableH = 241; // de y=37 a y=278
  const rowGap = countBecas > 6 ? 2.1 : 3.4;
  const rowH = (availableH - rowGap * (countBecas - 1)) / countBecas;
  const isCompactBeca = countBecas > 6;

  visibleScholarships.forEach((beca, bIdx) => {
    const by = 37.5 + bIdx * (rowH + rowGap);
    const leftBecaW = 55;
    const rightBecaX = MARGIN_X + leftBecaW + 4;
    const rightBecaW = CONTENT_W - leftBecaW - 4;
    const inSeason = isScholarshipInSeason(beca);
    const compat = getCompatiblePathsForScholarship(beca, paths);

    // Caja izquierda: Beca i
    drawBrutalistCard(pdf, MARGIN_X, by, leftBecaW, rowH, {
      fill: inSeason ? COLORS.emeraldBg : COLORS.white,
      shadowOffset: 0.8
    });
    drawBadge(
      pdf,
      `BECA ${bIdx + 1}`,
      MARGIN_X + 2.5,
      by + 2.2,
      COLORS.charcoal,
      COLORS.white,
      false
    );
    if (inSeason) {
      drawBadge(
        pdf,
        'EPOCA ACTIVA',
        MARGIN_X + 19.5,
        by + 2.2,
        COLORS.emerald,
        COLORS.white,
        false
      );
    }

    const nameEndY = drawClampedText(
      pdf,
      beca.programa,
      MARGIN_X + 2.5,
      by + (isCompactBeca ? 10.6 : 12.2),
      leftBecaW - 5,
      2,
      {
        font: 'helvetica',
        style: 'bold',
        fontSize: isCompactBeca ? 8.3 : 9.2,
        lineHeightMm: isCompactBeca ? 3.4 : 4
      }
    );
    drawClampedText(
      pdf,
      `${beca.institucion} · ${beca.tipoCarreraLabel}`,
      MARGIN_X + 2.5,
      nameEndY + 0.6,
      leftBecaW - 5,
      2,
      {
        font: 'courier',
        style: 'bold',
        fontSize: isCompactBeca ? 6.1 : 6.7,
        lineHeightMm: 2.9,
        color: COLORS.blue
      }
    );

    // Caja derecha: Detalles
    drawBrutalistCard(pdf, rightBecaX, by, rightBecaW, rowH, {
      fill: COLORS.white,
      shadowOffset: 0.8
    });

    const reqEndY = drawClampedText(
      pdf,
      `Requisitos: ${beca.requisitos}`,
      rightBecaX + 3,
      by + (isCompactBeca ? 5.2 : 6.5),
      rightBecaW - 6,
      isCompactBeca ? 2 : 3,
      {
        font: 'helvetica',
        style: 'normal',
        fontSize: isCompactBeca ? 7 : 7.6,
        lineHeightMm: isCompactBeca ? 3.1 : 3.5
      }
    );

    const compatShort =
      compat.length > 0
        ? compat.map((c) => c.nombre).join(', ')
        : beca.tipoCarreraLabel;
    const vigenciaShort = inSeason
      ? 'Revisa en la web si sigue abierta hoy o por aperturar'
      : 'Periodo referencial: confirma fechas en la web';

    drawClampedText(
      pdf,
      `Epoca: ${beca.epocaConvocatoria} (${vigenciaShort}) · Aplica: ${compatShort}`,
      rightBecaX + 3,
      Math.max(reqEndY + 0.7, by + (isCompactBeca ? 13.8 : 18.5)),
      rightBecaW - 6,
      2,
      {
        font: 'courier',
        style: 'bold',
        fontSize: isCompactBeca ? 6.1 : 6.6,
        lineHeightMm: 2.9,
        color: inSeason ? COLORS.amber : COLORS.emerald
      }
    );

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(isCompactBeca ? 6.2 : 6.7);
    setTextCol(pdf, COLORS.blue);
    const cleanUrl = beca.enlaceOficial.replace(/^https?:\/\//, '');
    pdf.text(cleanPdfText(`Web oficial: ${cleanUrl} ->`), rightBecaX + 3, by + rowH - 2.1);
    pdf.link(rightBecaX + 2.5, by + rowH - 5.2, rightBecaW - 5, 4.5, {
      url: beca.enlaceOficial
    });
  });

  // =========================================================================
  // PÁGINAS 4 A 12: 3 PÁGINAS POR CADA CAMINO (CAMINO 1, CAMINO 2 Y CAMINO 3)
  // =========================================================================
  paths.forEach((path, pIdx) => {
    const template = templates[pIdx];
    const isTech =
      path.tipo.toLowerCase().includes('técnic') || path.tipo.toLowerCase().includes('tecnic');
    const linkedUnis: { publicas: PdfInstitutionOption[]; privadas: PdfInstitutionOption[] } = isTech
      ? (() => {
          const matches = getRecommendedInstitutesForPath(path, effectiveData, institutes, 3);
          const mapInstitute = (item: typeof matches.publicas[number]) => ({
            university: { id: item.institute.id, nombre: item.institute.nombre },
            matchedCareerName: item.matchedProgram,
            locationLabel: item.locationLabel
          });
          return { publicas: matches.publicas.map(mapInstitute), privadas: matches.privadas.map(mapInstitute) };
        })()
      : getRecommendedUniversitiesForPath(path, effectiveData, universities, 3);
    const linkedBecas = getTopScholarshipsForPath(
      path,
      effectiveData,
      visibleScholarships,
      3
    );

    // -----------------------------------------------------------------------
    // PÁGINA A DEL CAMINO (Págs. 4, 7, 10): FICHA + UNIVERSIDADES Y BECAS
    // -----------------------------------------------------------------------
    pdf.addPage();
    initJourneyPageBackground(pdf);

    drawBrutalistCard(pdf, MARGIN_X, 12, CONTENT_W, 24, {
      fill: COLORS.white,
      shadowOffset: 1.4,
      accentTopColor: isTech ? COLORS.emerald : COLORS.blue,
      cornerCuts: true,
      cornerCutSize: 2.5
    });
    const wCaminoBadge = drawBadge(
      pdf,
      `CAMINO ${pIdx + 1} · ${path.affinityScore}% AFINIDAD`,
      MARGIN_X + 4.5,
      16.5,
      COLORS.charcoal,
      COLORS.white,
      false
    );
    drawBadge(
      pdf,
      `${path.tipo} · AREA: ${path.area}`,
      MARGIN_X + 6.5 + wCaminoBadge,
      16.5,
      isTech ? COLORS.emeraldBg : COLORS.lightBlue,
      isTech ? COLORS.emerald : COLORS.blue
    );
    drawClampedText(pdf, path.nombre.toUpperCase(), MARGIN_X + 4.5, 30, CONTENT_W - 9, 1, {
      font: 'helvetica',
      style: 'bold',
      fontSize: 13.2,
      color: COLORS.charcoal
    });

    // Mitad superior: Izquierda "¿Por qué podría encajar?" | Derecha 3 cajas apiladas
    const fitBoxW = 88;
    const stackX = MARGIN_X + fitBoxW + 5;
    const stackW = CONTENT_W - fitBoxW - 5;

    drawBrutalistCard(pdf, MARGIN_X, 42, fitBoxW, 93, {
      fill: COLORS.white,
      shadowOffset: 1.2,
      accentTopColor: COLORS.blue
    });
    drawBadge(pdf, '¿POR QUE PODRIA ENCAJAR?', MARGIN_X + 4, 47, COLORS.lightBlue, COLORS.blue);
    drawClampedText(pdf, path.whyItFitsStudent, MARGIN_X + 4, 57, fitBoxW - 8, 17, {
      font: 'helvetica',
      style: 'normal',
      fontSize: 8.3,
      lineHeightMm: 4.2,
      color: COLORS.charcoal
    });

    // Derecha 1: Duración y costo
    drawBrutalistCard(pdf, stackX, 42, stackW, 28, {
      fill: COLORS.white,
      shadowOffset: 1.1
    });
    drawBadge(pdf, 'DURACION Y COSTO', stackX + 3.5, 45.5, COLORS.bg, COLORS.charcoal);
    drawClampedText(
      pdf,
      `${path.duracion_anios} anos · ${path.tipo}\nPension ref.: S/ ${path.pension_mensual_min_soles_ref} a S/ ${path.pension_mensual_max_soles_ref} / mes`,
      stackX + 3.5,
      55,
      stackW - 7,
      3,
      { font: 'courier', style: 'bold', fontSize: 8, lineHeightMm: 4.2, color: COLORS.blue }
    );

    // Derecha 2: Requisitos / Cursos del cole
    drawBrutalistCard(pdf, stackX, 74.5, stackW, 28, {
      fill: COLORS.white,
      shadowOffset: 1.1
    });
    drawBadge(
      pdf,
      'REQUISITOS, CURSOS Y HABILIDADES',
      stackX + 3.5,
      78,
      COLORS.bg,
      COLORS.charcoal
    );
    drawClampedText(
      pdf,
      `${path.requisitos}\nCursos: ${path.cursos_relacionados.replace(/;/g, ' · ')}\nHabilidades: ${getPathSkills(template)}`,
      stackX + 3.5,
      87.5,
      stackW - 7,
      5,
      { font: 'helvetica', style: 'bold', fontSize: 7, lineHeightMm: 3 }
    );

    // Derecha 3: Salidas y puestos laborales
    drawBrutalistCard(pdf, stackX, 107, stackW, 28, {
      fill: COLORS.white,
      shadowOffset: 1.1
    });
    drawBadge(
      pdf,
      'SALIDAS Y PUESTOS LABORALES',
      stackX + 3.5,
      110.5,
      COLORS.lightBlue,
      COLORS.blue
    );
    drawClampedText(
      pdf,
      getCareerLevelRoles(path, template),
      stackX + 3.5,
      120,
      stackW - 7,
      3,
      { font: 'helvetica', style: 'bold', fontSize: 7.7, lineHeightMm: 3.6 }
    );

    // Banda media: Universidades y Becas Vinculadas en la Carrera
    drawBrutalistCard(pdf, MARGIN_X, 142, CONTENT_W, 17, {
      fill: COLORS.charcoal,
      shadowOffset: 1.3,
      shadowColor: COLORS.blue
    });
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11.5);
    setTextCol(pdf, COLORS.white);
    pdf.text(isTech ? 'INSTITUTOS Y BECAS VINCULADOS AL PROGRAMA TECNICO' : 'UNIVERSIDADES Y BECAS VINCULADAS EN LA CARRERA', PAGE_W / 2, 149, {
      align: 'center'
    });
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.8);
    setTextCol(pdf, COLORS.lightBlue);
    pdf.text(
      cleanPdfText(
        `Priorizadas segun tu ubicacion (${locationDisplay})${isTech ? ' · Oferta tecnica del catalogo curado MINEDU' : ''}`
      ),
      PAGE_W / 2,
      155,
      { align: 'center' }
    );

    // 3 Columnas: Públicas | Privadas | Becas
    const colGap = 4;
    const colW = (CONTENT_W - colGap * 2) / 3;
    const colHeaderY = 164;

    const colHeaders: Array<{ title: string; bg: RGB; fg: RGB }> = [
      { title: 'PUBLICAS', bg: COLORS.emerald, fg: COLORS.white },
      { title: 'PRIVADAS', bg: COLORS.blue, fg: COLORS.white },
      { title: 'BECAS', bg: COLORS.charcoal, fg: COLORS.white }
    ];

    colHeaders.forEach((ch, cIdx) => {
      const cx = MARGIN_X + cIdx * (colW + colGap);
      drawBrutalistCard(pdf, cx, colHeaderY, colW, 9.5, {
        fill: ch.bg,
        shadowOffset: 0.8
      });
      pdf.setFont('courier', 'bold');
      pdf.setFontSize(8);
      setTextCol(pdf, ch.fg);
      pdf.text(ch.title, cx + colW / 2, colHeaderY + 6.2, { align: 'center' });
    });

    // Filas 1..3 de Públicas
    for (let i = 0; i < 3; i++) {
      const item = linkedUnis.publicas[i];
      const iy = 177 + i * 33.5;
      drawBrutalistCard(pdf, MARGIN_X, iy, colW, 30, {
        fill: item ? COLORS.emeraldBg : COLORS.white,
        shadowOffset: 0.8
      });
      if (item) {
        const endName = drawClampedText(
          pdf,
          `${i + 1}. ${item.university.nombre}`,
          MARGIN_X + 2.5,
          iy + 5.5,
          colW - 5,
          2,
          { font: 'helvetica', style: 'bold', fontSize: 9.5, lineHeightMm: 4 }
        );
        drawClampedText(pdf, item.locationLabel, MARGIN_X + 2.5, endName + 0.8, colW - 5, 1, {
          font: 'courier',
          style: 'bold',
          fontSize: 7,
          color: COLORS.emerald
        });
        drawClampedText(pdf, item.matchedCareerName, MARGIN_X + 2.5, iy + 20.5, colW - 5, 2, {
          font: 'helvetica',
          style: 'normal',
          fontSize: 7.5,
          lineHeightMm: 3.3,
          color: COLORS.mutedText
        });
        pdf.setFont('courier', 'bold');
        pdf.setFontSize(5.7);
        setTextCol(pdf, COLORS.blue);
        if (item.university.sitioWeb) {
          pdf.text(cleanPdfText(`Sitio web -> ${getBaseUrl(item.university.sitioWeb)}`), MARGIN_X + 2.5, iy + 28);
          pdf.link(MARGIN_X + 2, iy + 24.5, colW - 4, 4.5, { url: item.university.sitioWeb });
        } else {
          pdf.text('Programa registrado', MARGIN_X + 2.5, iy + 28);
        }
      } else {
        drawClampedText(
          pdf,
          'Sin otra opcion publica registrada para esta carrera.',
          MARGIN_X + 3,
          iy + 13,
          colW - 6,
          3,
          { font: 'helvetica', style: 'normal', fontSize: 7, color: COLORS.mutedText }
        );
      }
    }

    // Filas 1..3 de Privadas
    const privColX = MARGIN_X + colW + colGap;
    for (let i = 0; i < 3; i++) {
      const item = linkedUnis.privadas[i];
      const iy = 177 + i * 33.5;
      drawBrutalistCard(pdf, privColX, iy, colW, 30, {
        fill: item ? COLORS.softBlueBg : COLORS.white,
        shadowOffset: 0.8
      });
      if (item) {
        const endName = drawClampedText(
          pdf,
          `${i + 1}. ${item.university.nombre}`,
          privColX + 2.5,
          iy + 5.5,
          colW - 5,
          2,
          { font: 'helvetica', style: 'bold', fontSize: 9.5, lineHeightMm: 4 }
        );
        drawClampedText(pdf, item.locationLabel, privColX + 2.5, endName + 0.8, colW - 5, 1, {
          font: 'courier',
          style: 'bold',
          fontSize: 7,
          color: COLORS.blue
        });
        drawClampedText(pdf, item.matchedCareerName, privColX + 2.5, iy + 20.5, colW - 5, 2, {
          font: 'helvetica',
          style: 'normal',
          fontSize: 7.5,
          lineHeightMm: 3.3,
          color: COLORS.mutedText
        });
        pdf.setFont('courier', 'bold');
        pdf.setFontSize(5.7);
        setTextCol(pdf, COLORS.blue);
        if (item.university.sitioWeb) {
          pdf.text(cleanPdfText(`Sitio web -> ${getBaseUrl(item.university.sitioWeb)}`), privColX + 2.5, iy + 28);
          pdf.link(privColX + 2, iy + 24.5, colW - 4, 4.5, { url: item.university.sitioWeb });
        } else {
          pdf.text('Programa registrado', privColX + 2.5, iy + 28);
        }
      } else {
        drawClampedText(
          pdf,
          'Sin otra opcion privada registrada para esta carrera.',
          privColX + 3,
          iy + 13,
          colW - 6,
          3,
          { font: 'helvetica', style: 'normal', fontSize: 7, color: COLORS.mutedText }
        );
      }
    }

    // Filas 1..3 de Becas
    const becaColX = MARGIN_X + (colW + colGap) * 2;
    for (let i = 0; i < 3; i++) {
      const bItem = linkedBecas[i];
      const iy = 177 + i * 33.5;
      drawBrutalistCard(pdf, becaColX, iy, colW, 30, {
        fill: bItem ? COLORS.amberBg : COLORS.white,
        shadowOffset: 0.8
      });
      if (bItem) {
        const endName = drawClampedText(
          pdf,
          `${i + 1}. ${bItem.programa}`,
          becaColX + 2.5,
          iy + 5.5,
          colW - 5,
          2,
          { font: 'helvetica', style: 'bold', fontSize: 8.7, lineHeightMm: 3.7 }
        );
        drawClampedText(pdf, bItem.institucion, becaColX + 2.5, endName + 1, colW - 5, 1, {
          font: 'courier',
          style: 'bold',
          fontSize: 7,
          color: COLORS.amber
        });
        drawClampedText(
          pdf,
          `Epoca ref.: ${bItem.epocaConvocatoria}`,
          becaColX + 2.5,
          iy + 20.5,
          colW - 5,
          2,
          { font: 'helvetica', style: 'normal', fontSize: 7.6, color: COLORS.charcoal }
        );
        pdf.setFont('courier', 'bold');
        pdf.setFontSize(5.6);
        setTextCol(pdf, COLORS.blue);
        pdf.text(cleanPdfText(`Bases y web -> ${getBaseUrl(bItem.enlaceOficial)}`), becaColX + 2.5, iy + 28);
        pdf.link(becaColX + 2, iy + 24.5, colW - 4, 4.5, { url: bItem.enlaceOficial });
      }
    }

    // -----------------------------------------------------------------------
    // PÁGINA B DEL CAMINO (Págs. 5, 8, 11): MAPA 3x3 HACIA PRÁCTICAS
    // -----------------------------------------------------------------------
    pdf.addPage();
    initJourneyPageBackground(pdf);

    drawBrutalistCard(pdf, MARGIN_X, 12, CONTENT_W, 24, {
      fill: COLORS.white,
      shadowOffset: 1.4,
      accentTopColor: COLORS.blue,
      cornerCuts: true,
      cornerCutSize: 2.5
    });
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(7.5);
    setTextCol(pdf, COLORS.blue);
    pdf.text(
      cleanPdfText(`[ CAMINO ${pIdx + 1} · RUTA DE CONOCIMIENTOS, HERRAMIENTAS Y PRACTICAS ]`),
      PAGE_W / 2,
      19.5,
      { align: 'center' }
    );
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13);
    setTextCol(pdf, COLORS.charcoal);
    pdf.text(cleanPdfText(path.nombre.toUpperCase()), PAGE_W / 2, 29.5, { align: 'center' });

    const graphTemplate = completeTemplateForPdfGraph(path, template);
    const graphNodes = generateDynamicGraph(
      path.nombre,
      'estudiante',
      path.area,
      graphTemplate,
      ''
    );

    const foundationNodes = [0, 1, 2].map((i) => {
      const f = template.foundations?.[i];
      return {
        title: f?.title || `Conocimiento Tecnico ${i + 1}`,
        desc: f?.desc || `Base fundamental de ${path.nombre}.`
      };
    });
    const toolNodes = [0, 1, 2].map((i) => {
      const t = template.tools?.[i];
      return {
        title: t?.title || `Herramienta Tecnica ${i + 1}`,
        desc: t?.desc || `Herramienta aplicada en ${path.nombre}.`
      };
    });
    const practiceGraphNodes: GraphNode[] = graphNodes
      .filter((n) => n.level === 'práctica')
      .slice(0, 3);

    const practicePreview = [0, 1, 2].map((i) => {
      const pNode = practiceGraphNodes[i];
      const areaItem = template.areas?.[i];
      return {
        title: pNode?.title || areaItem?.practiceRole?.title || `Practica Laboral ${i + 1}`,
        desc: pNode?.description || areaItem?.practiceRole?.desc || `Primer rol practico en ${path.nombre}.`
      };
    });

    const boxGapX = 5;
    const boxW = (CONTENT_W - boxGapX * 2) / 3;
    const boxH = 58;
    const row1Y = 44;
    const row2Y = 117;
    const row3Y = 190;

    for (let col = 0; col < 3; col++) {
      const bx = MARGIN_X + col * (boxW + boxGapX);
      const centerColX = bx + boxW / 2;

      // Fila 1: Conocimiento Técnico (estilo tarjeta TÉCNICO de la pizarra UI)
      const fItem = foundationNodes[col];
      drawBrutalistCard(pdf, bx, row1Y, boxW, boxH, {
        fill: COLORS.white,
        shadowOffset: 1.2,
        borderColor: COLORS.purple,
        accentTopColor: COLORS.purple
      });
      drawBadge(
        pdf,
        `CONOCIMIENTO TECNICO ${col + 1}`,
        bx + 3,
        row1Y + 5,
        COLORS.purpleBg,
        COLORS.purple,
        true,
        COLORS.purple
      );
      const fEnd = drawClampedText(pdf, fItem.title, bx + 3, row1Y + 15.5, boxW - 6, 3, {
        font: 'helvetica',
        style: 'bold',
        fontSize: 8.9,
        lineHeightMm: 4
      });
      drawClampedText(pdf, fItem.desc, bx + 3, fEnd + 1.5, boxW - 6, 5, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 7.4,
        lineHeightMm: 3.5,
        color: COLORS.mutedText
      });

      drawDownArrow(pdf, centerColX, row1Y + boxH + 2, row2Y - 1.5, COLORS.charcoal);

      // Fila 2: Herramienta Técnica (estilo tarjeta HERRAMIENTA de la pizarra UI)
      const tItem = toolNodes[col];
      drawBrutalistCard(pdf, bx, row2Y, boxW, boxH, {
        fill: COLORS.white,
        shadowOffset: 1.2,
        borderColor: COLORS.cyan,
        accentTopColor: COLORS.cyan
      });
      drawBadge(
        pdf,
        `HERRAMIENTA TECNICA ${col + 1}`,
        bx + 3,
        row2Y + 5,
        COLORS.cyanBg,
        COLORS.cyan,
        true,
        COLORS.cyan
      );
      const tEnd = drawClampedText(pdf, tItem.title, bx + 3, row2Y + 15.5, boxW - 6, 3, {
        font: 'helvetica',
        style: 'bold',
        fontSize: 8.9,
        lineHeightMm: 4
      });
      drawClampedText(pdf, tItem.desc, bx + 3, tEnd + 1.5, boxW - 6, 5, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 7.4,
        lineHeightMm: 3.5,
        color: COLORS.mutedText
      });

      drawDownArrow(pdf, centerColX, row2Y + boxH + 2, row3Y - 1.5, COLORS.charcoal);

      // Fila 3: Práctica Laboral (estilo tarjeta PRÁCTICA de la pizarra UI)
      const pItem = practicePreview[col];
      drawBrutalistCard(pdf, bx, row3Y, boxW, boxH, {
        fill: COLORS.white,
        shadowOffset: 1.2,
        borderColor: COLORS.amber,
        accentTopColor: COLORS.amber
      });
      drawBadge(
        pdf,
        `PRACTICA LABORAL ${col + 1}`,
        bx + 3,
        row3Y + 5,
        COLORS.amberBg,
        COLORS.amber,
        true,
        COLORS.amber
      );
      const pEnd = drawClampedText(pdf, pItem.title, bx + 3, row3Y + 15.5, boxW - 6, 3, {
        font: 'helvetica',
        style: 'bold',
        fontSize: 8.9,
        lineHeightMm: 4
      });
      drawClampedText(pdf, pItem.desc, bx + 3, pEnd + 1.5, boxW - 6, 5, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 7.4,
        lineHeightMm: 3.5,
        color: COLORS.charcoal
      });
    }

    // Conector inferior convergente └──┼──┘ ↓ exacto al boceto (Págs. 5, 7, 9)
    const leftCenterX = MARGIN_X + boxW / 2;
    const midCenterX = MARGIN_X + boxW + boxGapX + boxW / 2;
    const rightCenterX = MARGIN_X + (boxW + boxGapX) * 2 + boxW / 2;
    const bracketTopY = row3Y + boxH + 1.5;
    const bracketJoinY = bracketTopY + 9;

    setStroke(pdf, COLORS.charcoal);
    pdf.setLineWidth(0.8);
    pdf.line(leftCenterX, bracketTopY, leftCenterX, bracketJoinY);
    pdf.line(midCenterX, bracketTopY, midCenterX, bracketJoinY);
    pdf.line(rightCenterX, bracketTopY, rightCenterX, bracketJoinY);
    pdf.line(leftCenterX, bracketJoinY, rightCenterX, bracketJoinY);
    drawDownArrow(pdf, midCenterX, bracketJoinY, bracketJoinY + 12.5, COLORS.blue);

    // -----------------------------------------------------------------------
    // PÁGINA C DEL CAMINO (Págs. 6, 9, 12): DETALLE DE LAS 3 PRÁCTICAS
    // (3 bloques limpios ocupando la página como en el boceto Págs. 6, 8, 10)
    // -----------------------------------------------------------------------
    pdf.addPage();
    initJourneyPageBackground(pdf);

    for (let k = 0; k < 3; k++) {
      const pNode = practiceGraphNodes[k];
      const areaItem = template.areas?.[k];
      const roleTitle =
        pNode?.title || areaItem?.practiceRole?.title || `Practica Laboral ${k + 1}`;
      const roleDesc =
        pNode?.description ||
        areaItem?.practiceRole?.desc ||
        `Soporte operativo y analitico inicial en ${path.nombre}.`;
      const roleTools =
        pNode?.relatedTools && pNode.relatedTools.length > 0
          ? pNode.relatedTools
          : areaItem?.practiceRole?.tools || [];
      const roleProject =
        pNode?.suggestedProject ||
        areaItem?.practiceRole?.project ||
        'Desarrollar un proyecto aplicado con indicadores medibles para tu portafolio.';
      const roleHow = pNode?.howToDevelop
        ? ` · Como desarrollarlo: ${pNode.howToDevelop.replace(/\n+/g, ' ')}`
        : '';
      const roleReqParts = [
        pNode?.practiceReq || areaItem?.practiceRole?.req || path.requisitos,
        pNode?.requiredTechSkills ? `Habilidades tecnicas: ${pNode.requiredTechSkills}` : '',
        pNode?.requiredSoftSkills ? `Habilidades personales: ${pNode.requiredSoftSkills}` : '',
        areaItem?.industries?.[0]
          ? `Contexto sectorial: ${areaItem.industries[0].name} (${areaItem.industries[0].detail})`
          : ''
      ]
        .filter(Boolean)
        .join(' · ');

      const blockY = 12 + k * 90;
      const leftCardW = 46;
      const rightAreaX = MARGIN_X + leftCardW + 4;
      const rightAreaW = CONTENT_W - leftCardW - 4;

      // Izquierda: Tarjeta vertical Práctica Laboral k
      drawBrutalistCard(pdf, MARGIN_X, blockY, leftCardW, 84, {
        fill: COLORS.white,
        shadowOffset: 1.2,
        borderColor: COLORS.amber,
        accentTopColor: COLORS.amber
      });
      drawBadge(
        pdf,
        `PRACTICA LABORAL ${k + 1}`,
        MARGIN_X + 3,
        blockY + 5.5,
        COLORS.amberBg,
        COLORS.amber,
        true,
        COLORS.amber
      );
      const afterRoleY = drawClampedText(
        pdf,
        roleTitle.toUpperCase(),
        MARGIN_X + 3,
        blockY + 17,
        leftCardW - 6,
        5,
        { font: 'helvetica', style: 'bold', fontSize: 9.4, lineHeightMm: 4.2 }
      );
      if (areaItem?.name) {
        drawClampedText(
          pdf,
          `Rama: ${areaItem.name}`,
          MARGIN_X + 3,
          afterRoleY + 3,
          leftCardW - 6,
          3,
          { font: 'courier', style: 'bold', fontSize: 7, lineHeightMm: 3.4, color: COLORS.blue }
        );
      }
      drawBadge(
        pdf,
        `CAMINO ${pIdx + 1}: ${path.nombre.slice(0, 14)}`,
        MARGIN_X + 3,
        blockY + 75,
        COLORS.charcoal,
        COLORS.white,
        false
      );

      // Derecha Fila 1: "¿Qué es?" + "Herramientas asociadas"
      const queEsW = 79;
      const toolsBoxW = rightAreaW - queEsW - 3.5;
      drawBrutalistCard(pdf, rightAreaX, blockY, queEsW, 25.5, {
        fill: COLORS.white,
        shadowOffset: 0.8
      });
      drawBadge(pdf, '¿QUE ES?', rightAreaX + 2.5, blockY + 2.3, COLORS.bg, COLORS.charcoal);
      drawClampedText(pdf, roleDesc, rightAreaX + 2.5, blockY + 10, queEsW - 5, 4, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 7.3,
        lineHeightMm: 3.35
      });

      const toolsBoxX = rightAreaX + queEsW + 3.5;
      drawBrutalistCard(pdf, toolsBoxX, blockY, toolsBoxW, 25.5, {
        fill: COLORS.cyanBg,
        shadowOffset: 0.8
      });
      drawBadge(
        pdf,
        'HERRAMIENTAS ASOCIADAS',
        toolsBoxX + 2.5,
        blockY + 2.3,
        COLORS.white,
        COLORS.cyan,
        true,
        COLORS.cyan
      );
      drawClampedText(
        pdf,
        roleTools.length > 0 ? roleTools.join(' · ') : 'Herramientas base de la especialidad',
        toolsBoxX + 2.5,
        blockY + 10.5,
        toolsBoxW - 5,
        4,
        { font: 'courier', style: 'bold', fontSize: 7.1, lineHeightMm: 3.4, color: COLORS.cyan }
      );

      // Derecha Fila 2: "Proyecto para CV y cómo desarrollarlo"
      const projY = blockY + 28;
      drawBrutalistCard(pdf, rightAreaX, projY, rightAreaW, 28.5, {
        fill: COLORS.emeraldBg,
        shadowOffset: 0.8
      });
      drawBadge(
        pdf,
        'PROYECTO PARA CV Y COMO DESARROLLARLO',
        rightAreaX + 2.5,
        projY + 2.3,
        COLORS.emerald,
        COLORS.white,
        false
      );
      drawClampedText(
        pdf,
        `${roleProject}${roleHow}`,
        rightAreaX + 2.5,
        projY + 10.2,
        rightAreaW - 5,
        5,
        { font: 'helvetica', style: 'normal', fontSize: 7.3, lineHeightMm: 3.35 }
      );

      // Derecha Fila 3: "Requisitos y contexto adicional"
      const reqY = blockY + 59;
      drawBrutalistCard(pdf, rightAreaX, reqY, rightAreaW, 25, {
        fill: COLORS.softBlueBg,
        shadowOffset: 0.8
      });
      drawBadge(
        pdf,
        'REQUISITOS Y CONTEXTO ADICIONAL',
        rightAreaX + 2.5,
        reqY + 2.3,
        COLORS.lightBlue,
        COLORS.blue
      );
      drawClampedText(pdf, roleReqParts, rightAreaX + 2.5, reqY + 10, rightAreaW - 5, 4, {
        font: 'helvetica',
        style: 'normal',
        fontSize: 7.2,
        lineHeightMm: 3.3,
        color: COLORS.charcoal
      });
    }
  });

  // Estampa el pie de página institucional con el logo y nombre Journey en las 12 páginas
  stampAllJourneyFooters(pdf, logoPng);

  const safeAlias = cleanPdfText(effectiveData.fullName || 'Estudiante')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  pdf.save(`Journey_Vocacional_${safeAlias || 'Resultados'}.pdf`);
}
