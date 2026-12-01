import {
  LICENSED_UNIVERSITIES,
  LicensedUniversity,
  PERU_REGIONS,
  UniversityCampus
} from '../data/universities';
import { OnboardingData, RecommendedCareerPath } from '../types';

export interface MatchedUniversityOption {
  university: LicensedUniversity;
  campus: UniversityCampus;
  matchedCareerName: string;
  proximityTier: 'distrito' | 'zona' | 'region' | 'cercana' | 'distancia' | 'nacional';
  locationLabel: string;
  proximityScore: number;
  isTechnicalContinuation?: boolean;
}

export interface CareerLinkedInstitutions {
  publicas: MatchedUniversityOption[];
  privadas: MatchedUniversityOption[];
}

function norm(text?: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Lee estrictamente el filtro seleccionado por el usuario en la lista desplegable de Región
 * y el campo de texto de Distrito (sin inferencias automáticas ni valores preasumidos como 'Lima').
 */
export function resolveStudentLocation(onboardingData: OnboardingData): {
  region: string;
  distrito: string;
} {
  const validRegion =
    onboardingData.region && PERU_REGIONS.includes(onboardingData.region)
      ? onboardingData.region
      : '';
  return {
    region: validRegion,
    distrito: (onboardingData.distrito || '').trim()
  };
}

// Zonas de Lima Metropolitana + Callao para inferir cercanía entre distritos vecinos
const LIMA_ZONES: Record<string, string[]> = {
  norte: [
    'los olivos',
    'san martin de porres',
    'comas',
    'independencia',
    'puente piedra',
    'carabayllo',
    'ancon',
    'santa rosa',
    'rimac'
  ],
  este: [
    'san juan de lurigancho',
    'ate',
    'santa anita',
    'la molina',
    'el agustino',
    'chosica',
    'lurigancho',
    'nana',
    'cieneguilla',
    'chaclacayo'
  ],
  sur: [
    'villa el salvador',
    'villa maria del triunfo',
    'san juan de miraflores',
    'chorrillos',
    'santiago de surco',
    'surco',
    'barranco',
    'lurin',
    'pachacamac'
  ],
  centro_moderna: [
    'cercado de lima',
    'lima',
    'brena',
    'jesus maria',
    'pueblo libre',
    'magdalena',
    'san miguel',
    'lince',
    'la victoria',
    'san isidro',
    'miraflores',
    'san borja',
    'surquillo',
    'bellavista',
    'callao'
  ],
  provincias_norte: ['huacho', 'huaura', 'vegueta', 'barranca', 'huaral', 'oyon'],
  provincias_sur: ['canete', 'chilca']
};

const NEIGHBOR_REGIONS: Record<string, string[]> = {
  Lima: ['Callao', 'Ica', 'Junín', 'Áncash', 'Pasco'],
  Callao: ['Lima'],
  Arequipa: ['Moquegua', 'Tacna', 'Puno', 'Cusco', 'Ica'],
  'La Libertad': ['Lambayeque', 'Áncash', 'Cajamarca', 'Piura'],
  Lambayeque: ['Piura', 'La Libertad', 'Cajamarca', 'Amazonas'],
  Piura: ['Tumbes', 'Lambayeque', 'Cajamarca'],
  Tumbes: ['Piura'],
  Cajamarca: ['Lambayeque', 'La Libertad', 'Amazonas', 'Piura'],
  Amazonas: ['Cajamarca', 'San Martín', 'Lambayeque', 'Loreto'],
  'San Martín': ['Loreto', 'Amazonas', 'La Libertad', 'Huánuco'],
  Loreto: ['San Martín', 'Ucayali', 'Amazonas'],
  Ucayali: ['Huánuco', 'Loreto', 'Pasco', 'Junín'],
  Áncash: ['La Libertad', 'Lima', 'Huánuco'],
  Huánuco: ['Pasco', 'Áncash', 'San Martín', 'Ucayali', 'Junín'],
  Pasco: ['Junín', 'Huánuco', 'Lima', 'Ucayali'],
  Junín: ['Pasco', 'Huancavelica', 'Lima', 'Ayacucho', 'Cusco'],
  Huancavelica: ['Junín', 'Ayacucho', 'Ica'],
  Ayacucho: ['Huancavelica', 'Apurímac', 'Ica', 'Cusco', 'Junín'],
  Apurímac: ['Cusco', 'Ayacucho', 'Arequipa'],
  Cusco: ['Apurímac', 'Puno', 'Arequipa', 'Madre de Dios', 'Junín'],
  'Madre de Dios': ['Cusco', 'Puno', 'Ucayali'],
  Puno: ['Arequipa', 'Cusco', 'Moquegua', 'Tacna', 'Madre de Dios'],
  Moquegua: ['Arequipa', 'Tacna', 'Puno'],
  Tacna: ['Moquegua', 'Arequipa', 'Puno'],
  Ica: ['Lima', 'Ayacucho', 'Huancavelica', 'Arequipa']
};

interface CareerKeywordRule {
  primary: string[];
  secondary?: string[];
  exclude?: string[];
}

// Reglas precisas para las 40 carreras de Journey frente a las mallas oficiales SUNEDU
const CAREER_KEYWORD_RULES: Record<string, CareerKeywordRule> = {
  C01: {
    primary: ['ingenieria de sistemas', 'ingenieria informatica', 'sistemas e informatica', 'computacion y sistemas', 'sistemas computacionales'],
    secondary: ['ciencia de la computacion', 'ciencias de la computacion', 'sistemas de la informacion', 'ingenieria de la informacion'],
    exclude: ['educacion']
  },
  C02: {
    primary: ['ciencia de datos', 'ciencias de datos', 'inteligencia artificial', 'estadistica e informatica', 'ingenieria estadistica'],
    secondary: ['estadistica', 'computacion cientifica', 'ciencia de la computacion'],
    exclude: ['educacion']
  },
  C03: {
    primary: ['ingenieria de software', 'software'],
    secondary: ['ciencia de la computacion', 'ciencias de la computacion', 'ingenieria de sistemas', 'ingenieria informatica'],
    exclude: ['educacion']
  },
  C04: {
    primary: ['ciberseguridad', 'seguridad y auditoria informatica'],
    secondary: ['ingenieria de sistemas', 'ingenieria informatica', 'telecomunicaciones'],
    exclude: ['educacion']
  },
  C05: {
    primary: ['ingenieria electronica', 'electronica'],
    secondary: ['telecomunicaciones', 'mecatronica'],
    exclude: ['educacion']
  },
  C06: {
    primary: ['ingenieria industrial', 'industrial'],
    secondary: ['ingenieria empresarial', 'gestion empresarial', 'operaciones'],
    exclude: ['educacion', 'pesquera']
  },
  C07: {
    primary: ['ingenieria civil', 'facultad de ingenieria civil'],
    secondary: ['construccion civil'],
    exclude: ['educacion']
  },
  C08: {
    primary: ['ingenieria mecanica', 'mecanica electrica', 'mecanico electrica', 'electromecanica'],
    secondary: ['mecatronica', 'automotriz'],
    exclude: ['educacion', 'fluidos']
  },
  C09: {
    primary: ['ingenieria ambiental', 'ambiental'],
    secondary: ['recursos naturales', 'ingenieria forestal', 'sanitaria'],
    exclude: ['educacion']
  },
  C10: {
    primary: ['ingenieria de minas', 'gestion minera'],
    secondary: ['ingenieria geologica', 'ingenieria metalurgica'],
    exclude: ['educacion']
  },
  C11: {
    primary: ['medicina humana', 'medicina', 'facultad de medicina'],
    exclude: ['veterinaria', 'tecnologia medica', 'estomatologia']
  },
  C12: {
    primary: ['enfermeria'],
    exclude: []
  },
  C13: {
    primary: ['psicologia', 'facultad de psicologia'],
    exclude: ['educacion secundaria', 'filosofia, psicologia']
  },
  C14: {
    primary: ['odontologia', 'estomatologia'],
    exclude: []
  },
  C15: {
    primary: ['nutricion', 'bromatologia'],
    exclude: ['educacion']
  },
  C16: {
    primary: ['administracion', 'ciencias administrativas', 'gestion', 'facultad de administracion'],
    exclude: ['turismo', 'hoteleria', 'gastronomia', 'salud']
  },
  C17: {
    primary: ['contabilidad', 'ciencias contables', 'ciencias financieras y contables'],
    exclude: ['educacion']
  },
  C18: {
    primary: ['economia', 'ciencias economicas', 'ingenieria economica'],
    exclude: ['educacion']
  },
  C19: {
    primary: ['marketing', 'ingenieria comercial', 'publicidad'],
    secondary: ['administracion de empresas', 'administracion', 'gestion'],
    exclude: ['educacion']
  },
  C20: {
    primary: ['negocios internacionales', 'negocios globales', 'international business', 'comercio'],
    secondary: ['administracion'],
    exclude: ['educacion']
  },
  C21: {
    primary: ['derecho', 'facultad de derecho'],
    exclude: []
  },
  C22: {
    primary: ['ciencias de la comunicacion', 'comunicacion', 'comunicaciones', 'periodismo'],
    exclude: ['educacion', 'telecomunicaciones']
  },
  C23: {
    primary: ['educacion', 'pedagogia', 'facultad de educacion'],
    exclude: []
  },
  C24: {
    primary: ['trabajo social'],
    secondary: ['sociologia', 'desarrollo social'],
    exclude: ['educacion']
  },
  C25: {
    primary: ['arquitectura', 'facultad de arquitectura'],
    exclude: ['educacion']
  },
  C26: {
    primary: ['diseno grafico', 'diseno profesional grafico', 'diseno digital', 'arte y diseno'],
    secondary: ['arte', 'artes', 'publicidad'],
    exclude: ['educacion']
  },
  // Programas técnicos -> carreras universitarias afines / de continuidad
  C27: { primary: ['ingenieria de software', 'ingenieria de sistemas', 'ingenieria informatica'], exclude: ['educacion'] },
  C28: { primary: ['redes y comunicaciones', 'telecomunicaciones', 'ingenieria de sistemas', 'ingenieria informatica'], exclude: ['educacion'] },
  C29: { primary: ['ingenieria de sistemas', 'ingenieria informatica', 'sistemas de la informacion'], exclude: ['educacion'] },
  C30: { primary: ['ingenieria de software', 'diseno grafico', 'ingenieria de sistemas'], exclude: ['educacion'] },
  C31: { primary: ['mecatronica', 'ingenieria electronica', 'electrica'], exclude: ['educacion'] },
  C32: { primary: ['automotriz', 'ingenieria mecanica', 'mecatronica'], exclude: ['educacion'] },
  C33: { primary: ['ingenieria electrica', 'mecanica electrica', 'energia'], exclude: ['educacion'] },
  C34: { primary: ['enfermeria', 'tecnologia medica'], exclude: [] },
  C35: { primary: ['gastronomia', 'hoteleria', 'turismo', 'industrias alimentarias'], exclude: ['educacion'] },
  C36: { primary: ['administracion', 'ciencias administrativas', 'gestion'], exclude: ['turismo'] },
  C37: { primary: ['contabilidad', 'ciencias contables'], exclude: [] },
  C38: { primary: ['logistica', 'operaciones', 'ingenieria industrial', 'administracion'], exclude: ['educacion'] },
  C39: { primary: ['marketing', 'publicidad', 'comunicacion'], exclude: ['educacion'] },
  C40: { primary: ['turismo', 'hoteleria'], exclude: ['educacion'] }
};

function findMatchingCareerInCampus(
  campus: UniversityCampus,
  path: RecommendedCareerPath
): { careerName: string; isPrimary: boolean; hasDistance: boolean } | null {
  const rule = CAREER_KEYWORD_RULES[path.careerId];
  const fallbackKeywords = norm(path.nombre)
    .split(/\s+/)
    .filter((w) => w.length > 3 && !['ingenieria', 'ciencias', 'programa', 'tecnico', 'tecnica'].includes(w));

  const primaryList = rule?.primary || fallbackKeywords;
  const secondaryList = rule?.secondary || [];
  const excludeList = rule?.exclude || [];

  const checkList = (keywords: string[]) => {
    for (const rawC of campus.carreras) {
      const c = norm(rawC);
      if (excludeList.some((ex) => c.includes(ex))) continue;
      if (keywords.some((kw) => c.includes(kw))) {
        const hasDistance = Boolean(
          campus.carrerasDistancia?.some((dc) => norm(dc) === c)
        );
        return { careerName: rawC, hasDistance };
      }
    }
    return null;
  };

  const pMatch = checkList(primaryList);
  if (pMatch) return { ...pMatch, isPrimary: true };

  if (secondaryList.length > 0) {
    const sMatch = checkList(secondaryList);
    if (sMatch) return { ...sMatch, isPrimary: false };
  }

  return null;
}

function findLimaZone(districtNorm: string): string | null {
  if (!districtNorm) return null;
  for (const [zone, list] of Object.entries(LIMA_ZONES)) {
    if (list.some((d) => districtNorm.includes(d) || d.includes(districtNorm))) {
      return zone;
    }
  }
  return null;
}

function cleanDistrictDisplay(campus: UniversityCampus): string {
  const raw = campus.provinciaDistrito || campus.region;
  return raw
    .replace(/^Provincia de [^—]+—\s*/i, '')
    .replace(/^Distrito de\s+/i, '')
    .split('(')[0]
    .trim();
}

export function getRecommendedUniversitiesForPath(
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  universitiesCatalog: LicensedUniversity[] = LICENSED_UNIVERSITIES,
  limitPerType: number = 3
): CareerLinkedInstitutions {
  const { region: studentRegion, distrito: studentDistrito } =
    resolveStudentLocation(onboardingData);
  const hasRegionFilter = Boolean(studentRegion);
  const normRegion = norm(studentRegion);
  const normDistrito = norm(studentDistrito);
  const isLimaOrCallao =
    hasRegionFilter && (normRegion === 'lima' || normRegion === 'callao');
  const studentLimaZone = isLimaOrCallao ? findLimaZone(normDistrito) : null;
  const neighborList = hasRegionFilter
    ? (NEIGHBOR_REGIONS[studentRegion] || []).map(norm)
    : [];
  const isTechPath = norm(path.tipo).includes('tecnic');

  const scoredPublicas: MatchedUniversityOption[] = [];
  const scoredPrivadas: MatchedUniversityOption[] = [];

  for (const uni of universitiesCatalog) {
    // Priorizar únicamente universidades con licencia institucional SUNEDU vigente
    if (!uni.licenciada) continue;

    let bestOptionForUni: MatchedUniversityOption | null = null;

    for (const campus of uni.sedes) {
      const match = findMatchingCareerInCampus(campus, path);
      if (!match) continue;

      const campusRegNorm = norm(campus.region);
      const campusDistNorm = norm(`${campus.provinciaDistrito} ${campus.sede} ${uni.direccionSedeCentral}`);
      const shortLoc = cleanDistrictDisplay(campus);

      let score = match.isPrimary ? 20 : 8;
      let tier: MatchedUniversityOption['proximityTier'] = 'nacional';
      let label = `${shortLoc}, ${campus.region}`;

      const sameRegion =
        hasRegionFilter &&
        (campusRegNorm === normRegion ||
          (isLimaOrCallao && (campusRegNorm === 'lima' || campusRegNorm === 'callao')));

      if (!hasRegionFilter) {
        if (normDistrito.length >= 3 && campusDistNorm.includes(normDistrito)) {
          score += 120;
          tier = 'distrito';
          label = `Coincide con tu distrito · ${shortLoc} (${campus.region})`;
        } else {
          score += 15;
          tier = 'nacional';
          label = `${shortLoc} (${campus.region})`;
        }
      } else if (sameRegion) {
        if (normDistrito.length >= 3 && campusDistNorm.includes(normDistrito)) {
          score += 120;
          tier = 'distrito';
          label = `En tu distrito · ${shortLoc}`;
        } else if (studentLimaZone && findLimaZone(campusDistNorm) === studentLimaZone) {
          score += 95;
          tier = 'zona';
          label = `Cerca a tu zona · ${shortLoc}`;
        } else if (campusRegNorm === normRegion) {
          score += 78;
          tier = 'region';
          label = `En tu región · ${shortLoc}`;
        } else {
          // Lima <-> Callao
          score += 72;
          tier = 'zona';
          label = `Lima / Callao · ${shortLoc}`;
        }
      } else if (match.hasDistance) {
        score += 50;
        tier = 'distancia';
        label = `Modalidad a distancia · Sede ${campus.region}`;
      } else if (neighborList.includes(campusRegNorm)) {
        score += 42;
        tier = 'cercana';
        label = `Región vecina · ${shortLoc} (${campus.region})`;
      } else {
        score += 15;
        tier = 'nacional';
        label = `${shortLoc} (${campus.region})`;
      }

      const candidate: MatchedUniversityOption = {
        university: uni,
        campus,
        matchedCareerName: match.careerName,
        proximityTier: tier,
        locationLabel: label,
        proximityScore: score,
        isTechnicalContinuation: isTechPath
      };

      if (!bestOptionForUni || candidate.proximityScore > bestOptionForUni.proximityScore) {
        bestOptionForUni = candidate;
      }
    }

    if (bestOptionForUni) {
      if (uni.tipo === 'Pública') {
        scoredPublicas.push(bestOptionForUni);
      } else {
        scoredPrivadas.push(bestOptionForUni);
      }
    }
  }

  scoredPublicas.sort((a, b) => b.proximityScore - a.proximityScore);
  scoredPrivadas.sort((a, b) => b.proximityScore - a.proximityScore);

  return {
    publicas: scoredPublicas.slice(0, limitPerType),
    privadas: scoredPrivadas.slice(0, limitPerType)
  };
}
