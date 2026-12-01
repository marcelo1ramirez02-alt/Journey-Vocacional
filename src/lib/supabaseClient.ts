import { createClient } from '@supabase/supabase-js';
import { VocationalCareer, VocationalStudentProfile, OnboardingData } from '../types';
import { MANANTIAL_CAREERS, MANANTIAL_PROFILES } from '../data/manantialData';
import { ANNUAL_SCHOLARSHIPS, AnnualScholarship, ScholarshipCareerKind } from '../data/scholarships';
import { LICENSED_UNIVERSITIES, LicensedUniversity } from '../data/universities';
import { TECHNICAL_INSTITUTES, TechnicalInstitute } from '../data/institutes';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

const isConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your-anon-key')
);

if (!isConfigured) {
  console.warn(
    'Supabase: URL o Anon Key no configuradas en .env. Se utilizará sincronización local con los datasets de Manantial (40 carreras y 10 perfiles).'
  );
}

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export { isConfigured };

/**
 * Obtiene el catálogo de 40 carreras desde la tabla `vocational_careers` de Supabase.
 * Si aún no se ha corrido la migración SQL o no hay conexión, devuelve el catálogo oficial local.
 */
export async function fetchCareersFromSupabase(): Promise<{
  careers: VocationalCareer[];
  source: 'supabase' | 'local_fallback';
}> {
  if (supabase && isConfigured) {
    try {
      const { data, error } = await supabase
        .from('vocational_careers')
        .select('*')
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        return { careers: data as VocationalCareer[], source: 'supabase' };
      }
    } catch (e) {
      console.warn('Fallback a catálogo local de carreras:', e);
    }
  }
  return { careers: MANANTIAL_CAREERS, source: 'local_fallback' };
}

/**
 * Obtiene los 10 perfiles ficticios de estudiantes desde `vocational_profiles` en Supabase.
 */
export async function fetchProfilesFromSupabase(): Promise<{
  profiles: VocationalStudentProfile[];
  source: 'supabase' | 'local_fallback';
}> {
  if (supabase && isConfigured) {
    try {
      const { data, error } = await supabase
        .from('vocational_profiles')
        .select('*')
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        const mapped: VocationalStudentProfile[] = data.map((row: any) => ({
          id: row.id,
          alias: `Perfil ${row.id} · ${row.ciudad} (${row.edad} años, ${row.grado})`,
          edad: row.edad,
          grado: row.grado,
          ciudad: row.ciudad,
          intereses: row.intereses,
          fortalezas: row.fortalezas,
          notas: {
            Matemática: row.nota_matematica,
            Comunicación: row.nota_comunicacion,
            'Ciencia y Tecnología': row.nota_ciencia_tecnologia,
            'Ciencias Sociales': row.nota_ciencias_sociales,
            Inglés: row.nota_ingles,
            'Arte y Cultura': row.nota_arte_cultura,
            'Educación para el Trabajo': row.nota_educacion_trabajo
          },
          presupuesto_mensual_soles: row.presupuesto_mensual_soles,
          preferencia: row.preferencia,
          preocupacion: row.preocupacion
        }));
        return { profiles: mapped, source: 'supabase' };
      }
    } catch (e) {
      console.warn('Fallback a perfiles ficticios locales:', e);
    }
  }
  return { profiles: MANANTIAL_PROFILES, source: 'local_fallback' };
}

/**
 * Guarda la sesión anónima de orientación vocacional y los 3 caminos recomendados en Supabase (`vocational_sessions`).
 */
export async function saveVocationalSessionToSupabase(data: OnboardingData): Promise<boolean> {
  if (!supabase || !isConfigured) return false;
  try {
    const { error } = await supabase.from('vocational_sessions').insert([
      {
        alias: data.fullName || 'Estudiante Anónimo',
        profile_id: data.profileId || null,
        grado: data.grado || '5.° de secundaria',
        ciudad: data.ciudad || 'Perú',
        intereses: data.intereses || '',
        fortalezas: data.fortalezas || '',
        cursos_fuertes: data.cursosFuertes || '',
        presupuesto_mensual_soles: data.presupuestoMensualSoles || 800,
        preferencia: data.preferencia || '',
        preocupacion: data.preocupacion || '',
        situations_answers: data.situationAnswers || [],
        recommended_paths: data.recommendedPaths || [],
        selected_career: data.career
      }
    ]);
    if (error) {
      console.warn('Nota al guardar en vocational_sessions:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Error guardando sesión vocacional en Supabase:', err);
    return false;
  }
}

/**
 * Obtiene el registro de becas generales anuales desde `vocational_scholarships` en Supabase,
 * fusionando de forma segura con el catálogo local oficial en caso de migración pendiente o sin red.
 */
export async function fetchScholarshipsFromSupabase(): Promise<{
  scholarships: AnnualScholarship[];
  source: 'supabase' | 'local_fallback';
}> {
  if (supabase && isConfigured) {
    try {
      const { data, error } = await supabase
        .from('vocational_scholarships')
        .select('*')
        .order('orden', { ascending: true });

      if (!error && data && data.length > 0) {
        const mappedFromDb: AnnualScholarship[] = data.map((row: any) => {
          const localMatch = ANNUAL_SCHOLARSHIPS.find((s) => s.id === row.id);
          return {
            id: row.id,
            programa: row.programa,
            institucion: row.institucion,
            tipoCarreraLabel: row.tipo_carrera_label,
            tiposCarrera: (row.tipos_carrera || ['universitaria']) as ScholarshipCareerKind[],
            requisitos: row.requisitos,
            epocaConvocatoria: row.epoca_convocatoria,
            mesesReferenciales: Array.isArray(row.meses_referenciales) ? row.meses_referenciales : [],
            enlaceOficial: row.enlace_oficial,
            enlaceLabel: row.enlace_label || `Portal oficial de ${row.programa}`,
            areasAfines: Array.isArray(row.areas_afines) ? row.areas_afines : localMatch?.areasAfines,
            restricciones: {
              ...(localMatch?.restricciones || {}),
              ...(row.restricciones || {})
            }
          };
        });

        const seenIds = new Set(mappedFromDb.map((s) => s.id));
        const missingLocal = ANNUAL_SCHOLARSHIPS.filter((s) => !seenIds.has(s.id));
        return {
          scholarships: [...mappedFromDb, ...missingLocal],
          source: 'supabase'
        };
      }
    } catch (e) {
      console.warn('Fallback a catálogo local de becas:', e);
    }
  }
  return { scholarships: ANNUAL_SCHOLARSHIPS, source: 'local_fallback' };
}

/**
 * Obtiene las 93 universidades licenciadas y sus filiales desde `vocational_universities` en Supabase,
 * con respaldo inmediato al directorio curado local.
 */
export async function fetchUniversitiesFromSupabase(): Promise<{
  universities: LicensedUniversity[];
  source: 'supabase' | 'local_fallback';
}> {
  if (supabase && isConfigured) {
    try {
      const { data, error } = await supabase
        .from('vocational_universities')
        .select('*')
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        const mapped: LicensedUniversity[] = data.map((row: any) => ({
          id: row.id,
          nombre: row.nombre,
          tipo: row.tipo === 'Pública' ? 'Pública' : 'Privada',
          regionPrincipal: row.region_principal,
          direccionSedeCentral: row.direccion_sede_central,
          telefono: row.telefono || '',
          sitioWeb: row.sitio_web,
          estadoLicenciamiento: row.estado_licenciamiento,
          licenciada: Boolean(row.licenciada),
          sedes: Array.isArray(row.sedes) ? row.sedes : []
        }));
        return { universities: mapped, source: 'supabase' };
      }
    } catch (e) {
      console.warn('Fallback a catálogo local de universidades:', e);
    }
  }
  return { universities: LICENSED_UNIVERSITIES, source: 'local_fallback' };
}

/** Obtiene el catálogo curado de institutos tecnológicos, con respaldo local. */
export async function fetchInstitutesFromSupabase(): Promise<{
  institutes: TechnicalInstitute[];
  source: 'supabase' | 'local_fallback';
}> {
  if (supabase && isConfigured) {
    try {
      const { data, error } = await supabase
        .from('vocational_institutes')
        .select('*')
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        const mapped: TechnicalInstitute[] = data.map((row: any) => ({
          id: row.id,
          nombre: row.nombre,
          tipo: row.tipo === 'Pública' ? 'Pública' : 'Privada',
          tipoIes: row.tipo_ies,
          sedes: Array.isArray(row.sedes) ? row.sedes : []
        }));
        return { institutes: mapped, source: 'supabase' };
      }
    } catch (e) {
      console.warn('Fallback a catálogo local de institutos:', e);
    }
  }
  return { institutes: TECHNICAL_INSTITUTES, source: 'local_fallback' };
}
