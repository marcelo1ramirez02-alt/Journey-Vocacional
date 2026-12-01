-- =================================================================================
-- Migración: Registro de Becas Generales Anuales (vocational_scholarships)
-- =================================================================================

CREATE TABLE IF NOT EXISTS public.vocational_scholarships (
  id TEXT PRIMARY KEY,
  programa TEXT NOT NULL,
  institucion TEXT NOT NULL,
  tipo_carrera_label TEXT NOT NULL,
  tipos_carrera TEXT[] NOT NULL DEFAULT '{}'::text[],
  requisitos TEXT NOT NULL,
  epoca_convocatoria TEXT NOT NULL,
  meses_referenciales INTEGER[] NOT NULL DEFAULT '{}'::integer[],
  enlace_oficial TEXT NOT NULL,
  enlace_label TEXT NOT NULL,
  areas_afines TEXT[] DEFAULT NULL,
  restricciones JSONB NOT NULL DEFAULT '{}'::jsonb,
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.vocational_scholarships ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read vocational_scholarships" ON public.vocational_scholarships;
CREATE POLICY "Allow public read vocational_scholarships"
  ON public.vocational_scholarships
  FOR SELECT
  USING (true);

INSERT INTO public.vocational_scholarships (
  id, programa, institucion, tipo_carrera_label, tipos_carrera,
  requisitos, epoca_convocatoria, meses_referenciales,
  enlace_oficial, enlace_label, areas_afines, restricciones, orden
) VALUES
(
  'beca-18',
  'Beca 18',
  'Pronabec (Estado)',
  'Universitaria y Técnica',
  ARRAY['universitaria', 'tecnica'],
  'Estar en 5.º de secundaria (o egresado), alto rendimiento y pobreza, pobreza extrema o modalidad especial.',
  'Septiembre – Noviembre',
  ARRAY[9, 10, 11],
  'https://www.pronabec.gob.pe/beca-18/',
  'Portal oficial de Beca 18 (Pronabec)',
  NULL,
  '{"necesidadEconomica": true, "permiteEgresado": true}'::jsonb,
  1
),
(
  'becas-coar',
  'Becas COAR (Convenios)',
  'PUCP, UDEP, USIL, UTP, entre otras',
  'Universitaria',
  ARRAY['universitaria'],
  'Cursar 5.º de secundaria en un COAR y mantener excelencia académica en 3.º y 4.º año.',
  'Septiembre – Octubre',
  ARRAY[9, 10],
  'https://admision.pucp.edu.pe/becas-y-pensiones/becas/beca-colegios-de-alto-rendimiento-coar',
  'Referencia oficial Beca COAR (PUCP)',
  NULL,
  '{"soloCOAR": true}'::jsonb,
  2
),
(
  'becas-bcp',
  'Becas BCP',
  'Patronato BCP',
  'Universitaria y Técnica (aliadas)',
  ARRAY['universitaria', 'tecnica'],
  'Estar en 5.º de secundaria (o recién egresado), alto rendimiento y necesidad económica comprobada.',
  'Octubre – Enero',
  ARRAY[10, 11, 12, 1],
  'https://www.viabcp.com/becasbcp',
  'Portal oficial de Becas BCP',
  NULL,
  '{"necesidadEconomica": true, "permiteEgresado": true}'::jsonb,
  3
),
(
  'beca-cometa',
  'Beca Cometa',
  'Intercorp',
  'Universitaria (en el extranjero)',
  ARRAY['universitaria'],
  'Estar en 4.º o 5.º de secundaria, promedio mínimo de 15 e inglés intermedio/fluido.',
  'Primer semestre del año',
  ARRAY[1, 2, 3, 4, 5, 6],
  'https://www.becacometa.com/',
  'Portal oficial de Beca Cometa',
  NULL,
  '{"estudioExtranjero": true, "requiereIngles": true, "promedioMin15": true, "permiteCuartoSecundaria": true}'::jsonb,
  4
),
(
  'beca-laureate-transforma',
  'Beca Laureate Transforma',
  'UPC',
  'Universitaria',
  ARRAY['universitaria'],
  'Cursar 5.º de secundaria (público o privado), tercio superior (3.º a 5.º) y proyecto de impacto.',
  'Agosto – Octubre',
  ARRAY[8, 9, 10],
  'https://www.upc.edu.pe/nosotros/pilares-estrategicos/beca-laureate-transforma/',
  'Portal oficial Beca Laureate Transforma (UPC)',
  NULL,
  '{"proyectoImpacto": true}'::jsonb,
  5
),
(
  'becas-tecsup',
  'Becas Tecsup',
  'Tecsup',
  'Técnica Profesional',
  ARRAY['tecnica'],
  'Cursar 5.º de secundaria con buen rendimiento académico y necesidad económica (Beca Talento).',
  'Segundo semestre del año',
  ARRAY[7, 8, 9, 10, 11, 12],
  'https://admision.tecsup.edu.pe/becas',
  'Portal oficial de Becas Tecsup',
  ARRAY['Tecnología', 'Ingeniería', 'Industria'],
  '{"necesidadEconomica": true}'::jsonb,
  6
),
(
  'beca-peru',
  'Beca Perú',
  'Pronabec (Estado)',
  'Universitaria y Técnica',
  ARRAY['universitaria', 'tecnica'],
  'Haber concluido el colegio e ingresado a una institución elegible. Sin límite de edad ni SISFOH obligatorio.',
  'Abril – Julio',
  ARRAY[4, 5, 6, 7],
  'https://www.pronabec.gob.pe/beca-peru/',
  'Portal oficial de Beca Perú (Pronabec)',
  NULL,
  '{"soloQuintoSecundaria": true, "sinSisfoh": true, "permiteEgresado": true}'::jsonb,
  7
),
(
  'beca-ulima-ilse-wisotzki',
  'Beca Ulima Ilse Wisotzki',
  'Universidad de Lima',
  'Universitaria',
  ARRAY['universitaria'],
  'Haber cursado toda la primaria y secundaria en colegios públicos, tercio superior e ingresar por examen.',
  'Enero – Febrero',
  ARRAY[1, 2],
  'https://www.ulima.edu.pe/admision/beca-ulima-ilse-wisotzki',
  'Portal oficial Beca Ilse Wisotzki (Ulima)',
  NULL,
  '{"soloQuintoSecundaria": true, "soloColegioPublico": true, "permiteEgresado": true}'::jsonb,
  8
),
(
  'beca-tec',
  'Beca Tec',
  'Pronabec (Estado)',
  'Técnica y Profesional Técnica',
  ARRAY['tecnica'],
  'Tener secundaria completa (17 a 39 años) e ingreso a un instituto elegible. Sin requisito de pobreza ni tercio superior.',
  'Julio – Septiembre',
  ARRAY[7, 8, 9],
  'https://www.pronabec.gob.pe/beca-tec/',
  'Portal oficial de Beca Tec (Pronabec)',
  NULL,
  '{"soloQuintoSecundaria": true, "sinSisfoh": true, "sinTercioSuperior": true, "permiteEgresado": true}'::jsonb,
  9
)
ON CONFLICT (id) DO UPDATE SET
  programa = EXCLUDED.programa,
  institucion = EXCLUDED.institucion,
  tipo_carrera_label = EXCLUDED.tipo_carrera_label,
  tipos_carrera = EXCLUDED.tipos_carrera,
  requisitos = EXCLUDED.requisitos,
  epoca_convocatoria = EXCLUDED.epoca_convocatoria,
  meses_referenciales = EXCLUDED.meses_referenciales,
  enlace_oficial = EXCLUDED.enlace_oficial,
  enlace_label = EXCLUDED.enlace_label,
  areas_afines = EXCLUDED.areas_afines,
  restricciones = EXCLUDED.restricciones,
  orden = EXCLUDED.orden;
