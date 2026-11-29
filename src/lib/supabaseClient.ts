import { createClient } from '@supabase/supabase-js';
import { VocationalCareer, VocationalStudentProfile, OnboardingData } from '../types';
import { MANANTIAL_CAREERS, MANANTIAL_PROFILES } from '../data/manantialData';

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
