import { ANNUAL_SCHOLARSHIPS, AnnualScholarship, ScholarshipCareerKind } from '../data/scholarships';
import { LICENSED_UNIVERSITIES, LicensedUniversity } from '../data/universities';
import { TECHNICAL_INSTITUTES, TechnicalInstitute } from '../data/institutes';
import { getRecommendedInstitutesForPath } from './instituteMatcher';
import { getRecommendedUniversitiesForPath } from './universityMatcher';
import { OnboardingData, RecommendedCareerPath } from '../types';

export interface EvaluatedPathOption {
  id: string;
  roleLabel: 'Más accesible' | 'Mejor para ti';
  kind: 'beca' | 'universidad' | 'instituto';
  title: string;
  institution: string;
  timingOrCost: string;
  reason: string;
  officialUrl?: string;
  officialUrlLabel?: string;
  isInSeason?: boolean;
  seasonLabel?: string;
  accessibilityScore: number;
  bestFitScore: number;
}

export function getPathCareerKind(path: RecommendedCareerPath): ScholarshipCareerKind {
  const lower = path.tipo.toLowerCase();
  return lower.includes('técnic') || lower.includes('tecnic') ? 'tecnica' : 'universitaria';
}

export function isScholarshipInSeason(
  scholarship: AnnualScholarship,
  currentMonth: number = new Date().getMonth() + 1
): boolean {
  return scholarship.mesesReferenciales.includes(currentMonth);
}

export function getCompatiblePathsForScholarship(
  scholarship: AnnualScholarship,
  paths: RecommendedCareerPath[]
): RecommendedCareerPath[] {
  return paths.filter((path) => {
    const kind = getPathCareerKind(path);
    if (!scholarship.tiposCarrera.includes(kind)) return false;
    if (scholarship.areasAfines && scholarship.areasAfines.length > 0) {
      return scholarship.areasAfines.some(
        (area) => area.toLowerCase() === path.area.toLowerCase()
      );
    }
    return true;
  });
}

function normalizeText(value?: string): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Determina si el estudiante cursa 5.º de secundaria.
 */
export function isFifthGradeStudent(onboardingData: OnboardingData): boolean {
  const explicitGrado = normalizeText(onboardingData.grado);
  if (explicitGrado) {
    if (explicitGrado.includes('4') || explicitGrado.includes('cuarto')) return false;
    if (explicitGrado.includes('5') || explicitGrado.includes('quinto')) return true;
  }
  const aliasNorm = normalizeText(onboardingData.fullName);
  if (/\b4\b|4\.|4to|cuarto/.test(aliasNorm)) return false;
  if (/\b5\b|5\.|5to|quinto/.test(aliasNorm)) return true;
  return true;
}

/**
 * Filtra el catálogo de becas según el grado escolar del estudiante
 * (p. ej. Beca Tec, Beca Perú y Beca Ulima Ilse Wisotzki solo se muestran a 5.º de secundaria).
 */
export function filterScholarshipsForStudent(
  scholarships: AnnualScholarship[],
  onboardingData: OnboardingData
): AnnualScholarship[] {
  const isFifth = isFifthGradeStudent(onboardingData);
  return scholarships.filter((s) => {
    if (s.restricciones?.soloQuintoSecundaria && !isFifth) {
      return false;
    }
    return true;
  });
}

function scoreScholarshipForStudent(
  scholarship: AnnualScholarship,
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  currentMonth: number
): { accessibilityScore: number; bestFitScore: number; reason: string } {
  const budget = onboardingData.presupuestoMensualSoles ?? 800;
  const gradoText = normalizeText(onboardingData.grado);
  const cursosText = normalizeText(onboardingData.cursosFuertes);
  const fortalezasText = normalizeText(
    `${onboardingData.fortalezas || ''} ${onboardingData.intereses || ''} ${onboardingData.preferencia || ''}`
  );
  const mentionsCOAR = fortalezasText.includes('coar') || gradoText.includes('coar');
  const isCuarto = gradoText.includes('4');
  const isEgresado =
    gradoText.includes('egres') || normalizeText(onboardingData.stage).includes('egres');
  const hasEnglishStrength = cursosText.includes('ingles') || fortalezasText.includes('ingles');
  const hasImpactOrLeadership =
    fortalezasText.includes('lider') ||
    fortalezasText.includes('proyect') ||
    fortalezasText.includes('comun') ||
    fortalezasText.includes('equipo') ||
    fortalezasText.includes('impacto');
  const inSeason = isScholarshipInSeason(scholarship, currentMonth);

  // 1. Accessibility score (0 - 100): fewer entry barriers = higher score
  let accessibility = 84;
  const r = scholarship.restricciones;

  if (r.soloCOAR && !mentionsCOAR) accessibility -= 42;
  if (r.soloColegioPublico && budget > 1600) accessibility -= 14;
  if (r.estudioExtranjero) accessibility -= 22;
  if (r.requiereIngles && !hasEnglishStrength) accessibility -= 16;
  if (r.promedioMin15) accessibility -= 10;
  if (r.proyectoImpacto && !hasImpactOrLeadership) accessibility -= 8;
  if (r.sinSisfoh) accessibility += 5;
  if (r.sinTercioSuperior) accessibility += 4;

  // Economic vulnerability requirement vs declared monthly budget
  if (r.necesidadEconomica) {
    if (budget <= 900) {
      accessibility += 6;
    } else if (budget > 1500) {
      // Higher family budgets are less likely to qualify under strict poverty thresholds
      accessibility -= scholarship.id === 'beca-18' ? 20 : 10;
    }
  } else if (budget > 1200) {
    // Merit/impact scholarships open to private/public schools fit medium-high budgets well
    accessibility += 6;
  }

  // Grade compatibility
  if (isCuarto && !r.permiteCuartoSecundaria) {
    accessibility -= 12;
  }
  if (isEgresado && !r.permiteEgresado) {
    accessibility -= 18;
  }

  // Area affinity bonus (e.g., Tecsup for Technology/Engineering/Industry)
  if (scholarship.areasAfines && scholarship.areasAfines.length > 0) {
    const matchesArea = scholarship.areasAfines.some(
      (a) => a.toLowerCase() === path.area.toLowerCase()
    );
    accessibility += matchesArea ? 8 : -25;
  }

  if (inSeason) accessibility += 4;

  accessibility = Math.max(15, Math.min(98, accessibility));

  // 2. Best-fit score for the student: combines accessibility, financial relief, and profile strengths
  let bestFit = accessibility;

  const maxGap = Math.max(0, path.pension_mensual_max_soles_ref - budget);
  if (maxGap > 0) {
    bestFit += Math.min(12, Math.round(maxGap / 200));
  }

  if (mentionsCOAR && r.soloCOAR) bestFit += 25;
  if (hasEnglishStrength && r.requiereIngles) bestFit += 18;
  if (isCuarto && r.permiteCuartoSecundaria) bestFit += 14;
  if (hasImpactOrLeadership && r.proyectoImpacto) bestFit += 12;
  if (inSeason) bestFit += 6;

  bestFit = Math.max(15, Math.min(99, bestFit));

  // Concise tailored explanation
  let reason = '';
  if (scholarship.id === 'beca-18') {
    reason =
      budget <= 1000
        ? `Cubre pensión y manutención en ${path.nombre.toLowerCase()} si acreditas alto rendimiento y clasificación socioeconómica.`
        : `Opción estatal integral para ${path.nombre.toLowerCase()} (requiere alto rendimiento y acreditar condición socioeconómica o modalidad especial).`;
  } else if (scholarship.id === 'becas-bcp') {
    reason = `Financia estudios en universidades o institutos aliados para ${path.nombre.toLowerCase()} con acompañamiento y bolsa de trabajo.`;
  } else if (scholarship.id === 'beca-laureate-transforma') {
    reason = `Abierta a colegios públicos o privados con tercio superior y vocación de liderazgo; ideal para estudiar ${path.nombre.toLowerCase()} sin desajustar el presupuesto.`;
  } else if (scholarship.id === 'becas-tecsup') {
    reason = `Especializada en carreras técnicas de alta empleabilidad en ${path.area.toLowerCase()}, alineada a inserción laboral rápida en 3 años.`;
  } else if (scholarship.id === 'beca-cometa') {
    reason = hasEnglishStrength
      ? `Aprovecha tu fortaleza en inglés para postular desde 4.º o 5.º de secundaria a universidades en el extranjero.`
      : `Permite postular desde 4.º o 5.º de secundaria a estudios en el extranjero si cuentas con promedio ≥ 15 e inglés intermedio/fluido.`;
  } else if (scholarship.id === 'becas-coar') {
    reason = `Convenio directo de beca integral en universidades privadas top exclusivo para estudiantes de 5.º año de la red COAR.`;
  } else if (scholarship.id === 'beca-peru') {
    reason = `Muy accesible al no exigir límite de edad ni clasificación SISFOH obligatoria una vez ingresado a una institución elegible para ${path.nombre.toLowerCase()}.`;
  } else if (scholarship.id === 'beca-ulima-ilse-wisotzki') {
    reason = `Excelente alternativa universitaria si cursaste toda tu etapa escolar en colegios públicos, estás en tercio superior e ingresas por examen.`;
  } else if (scholarship.id === 'beca-tec') {
    reason = `Ideal para ${path.nombre.toLowerCase()}: no pide clasificación de pobreza ni tercio superior (solo secundaria completa de 17 a 39 años e ingreso a instituto elegible).`;
  } else {
    reason = `${scholarship.requisitos}`;
  }

  return { accessibilityScore: accessibility, bestFitScore: bestFit, reason };
}

export function getTopScholarshipsForPath(
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  scholarshipsCatalog: AnnualScholarship[] = ANNUAL_SCHOLARSHIPS,
  limit: number = 3,
  currentMonth: number = new Date().getMonth() + 1
): AnnualScholarship[] {
  const kind = getPathCareerKind(path);
  const eligible = filterScholarshipsForStudent(scholarshipsCatalog, onboardingData).filter((s) =>
    s.tiposCarrera.includes(kind)
  );
  const scored = eligible.map((s) => ({
    scholarship: s,
    score: scoreScholarshipForStudent(s, path, onboardingData, currentMonth).bestFitScore
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.scholarship);
}

export function evaluateOptionsForPath(
  path: RecommendedCareerPath,
  onboardingData: OnboardingData,
  currentMonth: number = new Date().getMonth() + 1,
  scholarshipsCatalog: AnnualScholarship[] = ANNUAL_SCHOLARSHIPS,
  universitiesCatalog: LicensedUniversity[] = LICENSED_UNIVERSITIES,
  institutesCatalog: TechnicalInstitute[] = TECHNICAL_INSTITUTES
): [EvaluatedPathOption, EvaluatedPathOption] {
  const budget = onboardingData.presupuestoMensualSoles ?? 800;
  const kind = getPathCareerKind(path);
  const isTech = kind === 'tecnica';
  const candidates: Omit<EvaluatedPathOption, 'roleLabel'>[] = [];

  if (isTech) {
    const linkedInstitutes = getRecommendedInstitutesForPath(
      path,
      onboardingData,
      institutesCatalog,
      3
    );
    const nearestPublicInstitute = linkedInstitutes.publicas[0];
    const nearestPrivateInstitute = linkedInstitutes.privadas[0];

    if (nearestPublicInstitute) {
      const local = nearestPublicInstitute.proximityScore >= 100;
      candidates.push({
        id: `inst-pub-${nearestPublicInstitute.institute.id}-${path.careerId}`,
        kind: 'instituto',
        title: nearestPublicInstitute.institute.nombre,
        institution: `Instituto público · ${nearestPublicInstitute.locationLabel}`,
        timingOrCost: 'Pensión referencial S/ 0 · validar admisión y matrícula',
        reason: `Registra el programa "${nearestPublicInstitute.matchedProgram}" en el catálogo MINEDU para esta ruta.`,
        accessibilityScore: local ? 96 : 88,
        bestFitScore: local ? 88 : 78
      });
    }
    if (nearestPrivateInstitute) {
      const local = nearestPrivateInstitute.proximityScore >= 100;
      candidates.push({
        id: `inst-priv-${nearestPrivateInstitute.institute.id}-${path.careerId}`,
        kind: 'instituto',
        title: nearestPrivateInstitute.institute.nombre,
        institution: `Instituto privado · ${nearestPrivateInstitute.locationLabel}`,
        timingOrCost: 'Consultar escala vigente con el instituto',
        reason: `Registra el programa "${nearestPrivateInstitute.matchedProgram}" en el catálogo MINEDU; verifica pensiones y admisión con su sede.`,
        accessibilityScore: local ? 82 : 68,
        bestFitScore: local ? 87 : 74
      });
    }
  }

  const linkedUnis = getRecommendedUniversitiesForPath(
    path,
    onboardingData,
    universitiesCatalog,
    3
  );
  const nearestPublic = linkedUnis.publicas[0];
  const nearestPrivate = linkedUnis.privadas[0];

  // Candidate A: Nearest Licensed Public University (or Public Technical Institute if technical path)
  if (!isTech && nearestPublic) {
    const isLocal =
      nearestPublic.proximityTier === 'distrito' ||
      nearestPublic.proximityTier === 'zona' ||
      nearestPublic.proximityTier === 'region';
    candidates.push({
      id: `uni-pub-${nearestPublic.university.id}-${path.careerId}`,
      kind: 'universidad',
      title: nearestPublic.university.nombre,
      institution: `Pública licenciada · ${nearestPublic.locationLabel}`,
      timingOrCost: 'S/ 0 pensión mensual · Examen de admisión',
      reason: `Ofrece "${nearestPublic.matchedCareerName}" sin pensión mensual (${nearestPublic.locationLabel.toLowerCase()}), cuidando el presupuesto familiar de S/ ${budget}/mes.`,
      officialUrl: nearestPublic.university.sitioWeb,
      officialUrlLabel: `Web oficial`,
      accessibilityScore: isLocal ? 95 : 83,
      bestFitScore: isLocal ? (budget <= 900 ? 93 : 84) : 74
    });
  } else if (!isTech && path.pension_mensual_min_soles_ref === 0) {
    candidates.push({
      id: `public-${path.careerId}`,
      kind: 'universidad',
      title: isTech ? 'Instituto Público (IESTP)' : 'Universidad Pública',
      institution: isTech
        ? 'IESTP estatal en tu región (pensión S/ 0)'
        : 'Universidad nacional (pensión S/ 0)',
      timingOrCost: 'S/ 0 al mes · Examen de admisión',
      reason: `La vía más directa sin pensión mensual: cuida al 100% el presupuesto familiar de S/ ${budget}/mes pagando solo derechos de admisión y matrícula.`,
      accessibilityScore: 93,
      bestFitScore: budget <= 700 ? 90 : 76
    });
  }

  // Candidate B: Nearest Licensed Private University / Institute within family budget
  const effectiveMinPrivate =
    path.pension_mensual_min_soles_ref > 0
      ? path.pension_mensual_min_soles_ref
      : isTech
        ? 450
        : 700;

  if (!isTech && nearestPrivate && budget >= effectiveMinPrivate) {
    const isLocal =
      nearestPrivate.proximityTier === 'distrito' ||
      nearestPrivate.proximityTier === 'zona' ||
      nearestPrivate.proximityTier === 'region' ||
      nearestPrivate.proximityTier === 'distancia';
    const coversComfortably =
      budget >= (effectiveMinPrivate + path.pension_mensual_max_soles_ref) / 2;
    candidates.push({
      id: `uni-priv-${nearestPrivate.university.id}-${path.careerId}`,
      kind: 'universidad',
      title: nearestPrivate.university.nombre,
      institution: `Privada licenciada · ${nearestPrivate.locationLabel}`,
      timingOrCost: `En tu rango de hasta S/ ${budget}/mes`,
      reason: `Cuenta con "${nearestPrivate.matchedCareerName}" (${nearestPrivate.locationLabel.toLowerCase()}) y escalas compatibles con tu referencia familiar de S/ ${budget}/mes.`,
      officialUrl: nearestPrivate.university.sitioWeb,
      officialUrlLabel: `Web oficial`,
      accessibilityScore: isLocal ? (path.pension_mensual_min_soles_ref > 0 ? 91 : 85) : 76,
      bestFitScore: isLocal ? (coversComfortably ? 91 : 83) : 74
    });
  } else if (!isTech && budget >= effectiveMinPrivate) {
    const coversComfortably =
      budget >= (effectiveMinPrivate + path.pension_mensual_max_soles_ref) / 2;
    candidates.push({
      id: `private-range-${path.careerId}`,
      kind: 'universidad',
      title: isTech ? 'Instituto Privado en tu rango' : 'Universidad Privada en tu rango',
      institution: `Escalas desde S/ ${effectiveMinPrivate} hasta S/ ${Math.min(budget, path.pension_mensual_max_soles_ref)}/mes`,
      timingOrCost: `Dentro de tu tope de S/ ${budget}/mes`,
      reason: coversComfortably
        ? `Tu presupuesto familiar cubre escalas privadas de ${path.nombre.toLowerCase()} con ingreso directo y laboratorios actualizados.`
        : `Existen escalas iniciales desde S/ ${effectiveMinPrivate}/mes que encajan en la referencia familiar de S/ ${budget}/mes.`,
      accessibilityScore: path.pension_mensual_min_soles_ref > 0 ? 88 : 81,
      bestFitScore: coversComfortably ? 86 : 78
    });
  }

  // Candidate C: Compatible Annual Scholarships (filtered by student grade eligibility)
  const studentEligibleScholarships = filterScholarshipsForStudent(
    scholarshipsCatalog,
    onboardingData
  );
  const compatibleScholarships = studentEligibleScholarships.filter((s) =>
    s.tiposCarrera.includes(kind)
  );

  for (const s of compatibleScholarships) {
    const { accessibilityScore, bestFitScore, reason } = scoreScholarshipForStudent(
      s,
      path,
      onboardingData,
      currentMonth
    );
    const inSeason = isScholarshipInSeason(s, currentMonth);

    candidates.push({
      id: s.id,
      kind: 'beca',
      title: s.programa,
      institution: s.institucion,
      timingOrCost: `Convocatoria ref.: ${s.epocaConvocatoria}`,
      reason,
      officialUrl: s.enlaceOficial,
      officialUrlLabel: s.enlaceLabel,
      isInSeason: inSeason,
      seasonLabel: s.epocaConvocatoria,
      accessibilityScore,
      bestFitScore
    });
  }

  // 1. Pick "Más accesible" (highest accessibilityScore)
  const sortedByAccess = [...candidates].sort(
    (a, b) => b.accessibilityScore - a.accessibilityScore
  );
  const mostAccessible = sortedByAccess[0];

  // 2. Pick "Mejor para ti":
  // Ensure at least one scholarship from the annual catalog is evaluated/shown alongside a university option
  // when both are strong, so the family can compare direct entry vs best matching scholarship.
  const remaining = candidates.filter((c) => c.id !== mostAccessible.id);
  const sortedByFit = [...remaining].sort((a, b) => {
    const scholarshipBonusA = mostAccessible.kind !== 'beca' && a.kind === 'beca' ? 8 : 0;
    const scholarshipBonusB = mostAccessible.kind !== 'beca' && b.kind === 'beca' ? 8 : 0;
    return b.bestFitScore + scholarshipBonusB - (a.bestFitScore + scholarshipBonusA);
  });

  const bestForStudent = sortedByFit[0] || mostAccessible;

  return [
    { ...mostAccessible, roleLabel: 'Más accesible' },
    { ...bestForStudent, roleLabel: 'Mejor para ti' }
  ];
}
