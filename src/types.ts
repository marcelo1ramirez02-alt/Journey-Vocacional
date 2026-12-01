export interface VocationalCareer {
  id: string;
  nombre: string;
  tipo: 'Carrera universitaria' | 'Programa técnico' | string;
  area: string;
  duracion_anios: number;
  pension_mensual_min_soles_ref: number;
  pension_mensual_max_soles_ref: number;
  requisitos: string;
  cursos_relacionados: string;
  intereses_afines: string;
  salidas_laborales: string;
}

export interface VocationalStudentProfile {
  id: string;
  alias: string;
  edad: number;
  grado: string;
  ciudad: string;
  intereses: string;
  fortalezas: string;
  notas: Record<string, string>;
  presupuesto_mensual_soles: number;
  preferencia: string;
  preocupacion: string;
}

export interface RecommendedCareerPath {
  careerId: string;
  nombre: string;
  tipo: string;
  area: string;
  duracion_anios: number;
  pension_mensual_min_soles_ref: number;
  pension_mensual_max_soles_ref: number;
  requisitos: string;
  cursos_relacionados: string;
  intereses_afines: string;
  salidas_laborales: string;
  affinityScore: number; // e.g., 95
  badgeLabel: string; // e.g., "Camino 1 · Ruta Rápida y Práctica (3 años)"
  whyItFitsStudent: string; // Simple language explanation for a 16-year-old
  familyPeaceOfMind: string; // Budget & concern explanation for the parents/family
  suggestedJobRoles: string[]; // Concrete entry job positions aligned with their tastes
}

export interface OnboardingData {
  fullName: string; // Anonymized alias (e.g., "Estudiante Anónimo · 5.° Sec" or "Perfil P01")
  email: string; // Not used for PII anymore, kept optional/placeholder for compatibility
  career: string; // Active selected career from the 3 recommended paths
  stage: string; // 'estudiante' | 'egresado' | 'practicante' | 'junior'
  areaOfInterest: string;
  objective: string;
  industry?: string;
  currentPosition?: string;
  // Vocational extension fields
  profileId?: string;
  edad?: number;
  grado?: string;
  ciudad?: string;
  region?: string;
  distrito?: string;
  intereses?: string;
  fortalezas?: string;
  estiloTrabajo?: string;
  cursosFuertes?: string;
  cursosOActividadesAEvitar?: string;
  presupuestoMensualSoles?: number;
  preferencia?: string;
  preocupacion?: string;
  counselorGreeting?: string;
  recommendedPaths?: RecommendedCareerPath[];
  situationAnswers?: Array<{ situationId: number; question: string; answer: string }>;
}

export type StageType = 'Estudiante' | 'Egresado' | 'Practicante' | 'Junior';

export interface SkillNode {
  name: string;
  importance: 'básico' | 'medio' | 'avanzado';
  description?: string;
}

export interface CareerLineNode {
  title: string;
  salary: string;
  experienceNeeded: string;
  description: string;
}

export interface AreaNode {
  name: string;
  description: string;
  subareas: string[];
  skills: string[];
  demand: 'Alta' | 'Media' | 'Baja';
  salary: string;
}

export interface RoadmapData {
  careerId: string;
  careerName: string;
  description: string;
  commonBases: {
    title: string;
    description: string;
    skills: string[];
  }[];
  areas: AreaNode[];
  careerLine: CareerLineNode[];
}

export interface ComparisonCardData {
  areaName: string;
  careerName: string;
  demand: 'Alta' | 'Media' | 'Baja';
  dataUsage: number; // 1 to 5 scale
  creativity: number; // 1 to 5 scale
  socialContact: number; // 1 to 5 scale
  salaryRange: string;
  keySkills: string[];
  recommendedRoles: string[];
  description: string;
}

export interface BetaUserLead {
  fullName: string;
  email: string;
  career?: string;
  registeredAt: string;
}
