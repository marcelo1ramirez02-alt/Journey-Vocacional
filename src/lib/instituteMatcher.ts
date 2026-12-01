import { TECHNICAL_INSTITUTES, TechnicalInstitute, TechnicalInstituteCampus } from '../data/institutes';
import { OnboardingData, RecommendedCareerPath } from '../types';
import { resolveStudentLocation } from './universityMatcher';

export interface MatchedInstituteOption {
  institute: TechnicalInstitute;
  campus: TechnicalInstituteCampus;
  matchedProgram: string;
  locationLabel: string;
  proximityScore: number;
}

export interface CareerLinkedInstitutes {
  publicas: MatchedInstituteOption[];
  privadas: MatchedInstituteOption[];
}

const PROGRAM_KEYWORDS: Record<string, string[]> = {
  C27: ['desarrollo de software', 'ingenieria de software', 'software', 'programacion'],
  C28: ['redes', 'telecomunicaciones', 'comunicaciones', 'seguridad informatica'],
  C29: ['sistemas', 'informatica', 'computacion', 'desarrollo de sistemas'],
  C30: ['diseno grafico', 'diseno digital', 'diseno web', 'software', 'animacion'],
  C31: ['mecatronica', 'electronica', 'automatizacion', 'electrotecnia'],
  C32: ['mecanica automotriz', 'mecanico automotriz', 'automotriz', 'mecatronica automotriz'],
  C33: ['electricidad', 'electrica', 'electrotecnia', 'energia', 'mantenimiento electrico'],
  C34: ['enfermeria', 'farmacia', 'laboratorio clinico', 'tecnologia medica'],
  C35: ['gastronomia', 'cocina', 'industrias alimentarias', 'administracion hotelera'],
  C36: ['administracion', 'gestion de empresas', 'gestion empresarial', 'negocios'],
  C37: ['contabilidad', 'finanzas', 'banca'],
  C38: ['logistica', 'administracion industrial', 'operaciones', 'cadena de suministro'],
  C39: ['marketing', 'publicidad', 'medios digitales', 'comunicacion'],
  C40: ['turismo', 'hotelera', 'guia oficial', 'administracion turistica']
};

const NEIGHBORS: Record<string, string[]> = {
  lima: ['callao', 'ica', 'junin', 'ancash', 'pasco'],
  callao: ['lima'], arequipa: ['moquegua', 'tacna', 'puno', 'cusco', 'ica'],
  'la libertad': ['lambayeque', 'ancash', 'cajamarca', 'piura'],
  lambayeque: ['piura', 'la libertad', 'cajamarca', 'amazonas'],
  piura: ['tumbes', 'lambayeque', 'cajamarca'], tumbes: ['piura'],
  cajamarca: ['lambayeque', 'la libertad', 'amazonas', 'piura'],
  amazonas: ['cajamarca', 'san martin', 'lambayeque', 'loreto'],
  'san martin': ['loreto', 'amazonas', 'la libertad', 'huanuco'],
  loreto: ['san martin', 'ucayali', 'amazonas'],
  ucayali: ['huanuco', 'loreto', 'pasco', 'junin'],
  ancash: ['la libertad', 'lima', 'huanuco'], huanuco: ['pasco', 'ancash', 'san martin', 'ucayali', 'junin'],
  pasco: ['junin', 'huanuco', 'lima', 'ucayali'], junin: ['pasco', 'huancavelica', 'lima', 'ayacucho', 'cusco'],
  huancavelica: ['junin', 'ayacucho', 'ica'], ayacucho: ['huancavelica', 'apurimac', 'ica', 'cusco', 'junin'],
  apurimac: ['cusco', 'ayacucho', 'arequipa'], cusco: ['apurimac', 'puno', 'arequipa', 'madre de dios', 'junin'],
  'madre de dios': ['cusco', 'puno', 'ucayali'], puno: ['arequipa', 'cusco', 'moquegua', 'tacna', 'madre de dios'],
  moquegua: ['arequipa', 'tacna', 'puno'], tacna: ['moquegua', 'arequipa', 'puno'],
  ica: ['lima', 'ayacucho', 'huancavelica', 'arequipa']
};

const norm = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

export function getRecommendedInstitutesForPath(
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  catalog: TechnicalInstitute[] = TECHNICAL_INSTITUTES,
  limitPerType = 3
): CareerLinkedInstitutes {
  const { region, distrito } = resolveStudentLocation(onboardingData);
  const regionKey = norm(region);
  const districtKey = norm(distrito);
  const keywords = PROGRAM_KEYWORDS[path.careerId] || norm(path.nombre).split(/\s+/).filter((x) => x.length > 4);
  const publicas: MatchedInstituteOption[] = [];
  const privadas: MatchedInstituteOption[] = [];

  for (const institute of catalog) {
    let best: MatchedInstituteOption | undefined;
    for (const campus of institute.sedes) {
      const program = campus.programas.find((p) => {
        const value = norm(p);
        return keywords.some((keyword) => value.includes(keyword));
      });
      if (!program) continue;

      const campusRegion = norm(campus.region);
      const campusDistrict = norm(campus.distrito);
      const exactDistrict = districtKey.length > 2 && campusDistrict.includes(districtKey);
      const sameRegion = regionKey && campusRegion === regionKey;
      const isNeighbor = NEIGHBORS[regionKey]?.includes(campusRegion);
      const score = exactDistrict ? 150 : sameRegion ? 100 : isNeighbor ? 45 : 10;
      const locationLabel = exactDistrict
        ? `En tu distrito · ${campus.distrito}`
        : sameRegion
          ? `En tu región · ${campus.distrito} (${campus.region})`
          : isNeighbor
            ? `Región vecina · ${campus.distrito} (${campus.region})`
            : `${campus.distrito} (${campus.region})`;
      const candidate = { institute, campus, matchedProgram: program, locationLabel, proximityScore: score };
      if (!best || candidate.proximityScore > best.proximityScore) best = candidate;
    }
    if (best) (institute.tipo === 'Pública' ? publicas : privadas).push(best);
  }

  const byProximity = (a: MatchedInstituteOption, b: MatchedInstituteOption) =>
    b.proximityScore - a.proximityScore || a.institute.nombre.localeCompare(b.institute.nombre, 'es');
  publicas.sort(byProximity);
  privadas.sort(byProximity);
  return { publicas: publicas.slice(0, limitPerType), privadas: privadas.slice(0, limitPerType) };
}
