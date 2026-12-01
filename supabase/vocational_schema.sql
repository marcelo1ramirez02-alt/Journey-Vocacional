-- =================================================================================
-- JOURNEY VOCACIONAL: Esquema de Base de Datos para Supabase
-- Incluye:
-- 1. vocational_careers (40 carreras universitarias y programas técnicos)
-- 2. vocational_profiles (10 perfiles ficticios de estudiantes de 4.° y 5.° sec.)
-- 3. vocational_sessions (Sesiones anónimas de orientación vocacional y resultados)
-- 4. vocational_scholarships (9 becas generales anuales con enlaces y requisitos)
-- =================================================================================

-- 1. Tabla de Carreras y Programas Técnicos
CREATE TABLE IF NOT EXISTS public.vocational_careers (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL, -- 'Carrera universitaria' | 'Programa técnico'
  area TEXT NOT NULL,
  duracion_anios INTEGER NOT NULL,
  pension_mensual_min_soles_ref INTEGER NOT NULL,
  pension_mensual_max_soles_ref INTEGER NOT NULL,
  requisitos TEXT NOT NULL,
  cursos_relacionados TEXT NOT NULL,
  intereses_afines TEXT NOT NULL,
  salidas_laborales TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabla de Perfiles Ficticios de Apoyo (Sin datos reales de menores)
CREATE TABLE IF NOT EXISTS public.vocational_profiles (
  id TEXT PRIMARY KEY,
  edad INTEGER NOT NULL,
  grado TEXT NOT NULL,
  ciudad TEXT NOT NULL,
  intereses TEXT NOT NULL,
  fortalezas TEXT NOT NULL,
  nota_matematica TEXT NOT NULL,
  nota_comunicacion TEXT NOT NULL,
  nota_ciencia_tecnologia TEXT NOT NULL,
  nota_ciencias_sociales TEXT NOT NULL,
  nota_ingles TEXT NOT NULL,
  nota_arte_cultura TEXT NOT NULL,
  nota_educacion_trabajo TEXT NOT NULL,
  presupuesto_mensual_soles INTEGER NOT NULL,
  preferencia TEXT NOT NULL,
  preocupacion TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabla de Sesiones Anónimas de Orientación Vocacional
CREATE TABLE IF NOT EXISTS public.vocational_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  alias TEXT NOT NULL,
  profile_id TEXT REFERENCES public.vocational_profiles(id) ON DELETE SET NULL,
  grado TEXT,
  ciudad TEXT,
  intereses TEXT,
  fortalezas TEXT,
  cursos_fuertes TEXT,
  presupuesto_mensual_soles INTEGER,
  preferencia TEXT,
  preocupacion TEXT,
  situations_answers JSONB DEFAULT '[]'::jsonb,
  recommended_paths JSONB DEFAULT '[]'::jsonb,
  selected_career TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS y lectura/escritura pública para el prototipo
ALTER TABLE public.vocational_careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocational_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocational_sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read vocational_careers" ON public.vocational_careers;
CREATE POLICY "Allow public read vocational_careers" ON public.vocational_careers FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read vocational_profiles" ON public.vocational_profiles;
CREATE POLICY "Allow public read vocational_profiles" ON public.vocational_profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert vocational_sessions" ON public.vocational_sessions;
CREATE POLICY "Allow public insert vocational_sessions" ON public.vocational_sessions FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read vocational_sessions" ON public.vocational_sessions;
CREATE POLICY "Allow public read vocational_sessions" ON public.vocational_sessions FOR SELECT USING (true);

-- =================================================================================
-- SEED DATA: 40 CARRERAS Y PROGRAMAS TÉCNICOS (manantial-carreras.csv)
-- =================================================================================
INSERT INTO public.vocational_careers (
  id, nombre, tipo, area, duracion_anios, pension_mensual_min_soles_ref, pension_mensual_max_soles_ref, requisitos, cursos_relacionados, intereses_afines, salidas_laborales
) VALUES
('C01', 'Ingeniería de Sistemas', 'Carrera universitaria', 'Tecnología', 5, 0, 2200, 'Secundaria completa; examen de admisión', 'Matemática; Inglés', 'tecnología; resolver problemas', 'Desarrollo de software; Análisis de sistemas; Gestión de proyectos TI'),
('C02', 'Ciencia de Datos', 'Carrera universitaria', 'Tecnología', 5, 0, 2400, 'Secundaria completa; examen de admisión', 'Matemática; Ciencia y Tecnología', 'datos; investigar; tecnología', 'Análisis de datos; Ciencia de datos; Análisis de negocios'),
('C03', 'Ingeniería de Software', 'Carrera universitaria', 'Tecnología', 5, 900, 2500, 'Secundaria completa; examen de admisión', 'Matemática; Inglés', 'programar; crear aplicaciones', 'Desarrollo web o móvil; Control de calidad; Arquitectura de software'),
('C04', 'Ciberseguridad', 'Carrera universitaria', 'Tecnología', 5, 900, 2400, 'Secundaria completa; examen de admisión', 'Matemática; Inglés', 'seguridad digital; investigar; tecnología', 'Análisis de seguridad; Auditoría de sistemas; Respuesta a incidentes'),
('C05', 'Ingeniería Electrónica', 'Carrera universitaria', 'Ingeniería', 5, 0, 2200, 'Secundaria completa; examen de admisión', 'Matemática; Ciencia y Tecnología', 'circuitos; robótica; armar cosas', 'Diseño electrónico; Automatización; Telecomunicaciones'),
('C06', 'Ingeniería Industrial', 'Carrera universitaria', 'Ingeniería', 5, 0, 2300, 'Secundaria completa; examen de admisión', 'Matemática; Ciencia y Tecnología', 'organizar; mejorar procesos; negocios', 'Mejora de procesos; Logística; Producción'),
('C07', 'Ingeniería Civil', 'Carrera universitaria', 'Ingeniería', 5, 0, 2400, 'Secundaria completa; examen de admisión', 'Matemática; Ciencia y Tecnología', 'construcción; diseño; trabajo de campo', 'Obras; Proyectos; Supervisión'),
('C08', 'Ingeniería Mecánica', 'Carrera universitaria', 'Ingeniería', 5, 0, 2200, 'Secundaria completa; examen de admisión', 'Matemática; Ciencia y Tecnología', 'máquinas; armar cosas', 'Mantenimiento; Diseño mecánico; Energía'),
('C09', 'Ingeniería Ambiental', 'Carrera universitaria', 'Ingeniería', 5, 0, 1900, 'Secundaria completa; examen de admisión', 'Ciencia y Tecnología; Matemática', 'medio ambiente; naturaleza; investigar', 'Gestión ambiental; Consultoría; Fiscalización'),
('C10', 'Ingeniería de Minas', 'Carrera universitaria', 'Ingeniería', 5, 0, 2300, 'Secundaria completa; examen de admisión; examen médico para prácticas', 'Matemática; Ciencia y Tecnología', 'trabajo de campo; naturaleza; máquinas', 'Operaciones mineras; Seguridad; Planeamiento de mina'),
('C11', 'Medicina Humana', 'Carrera universitaria', 'Salud', 7, 0, 4500, 'Secundaria completa; examen de admisión muy competitivo', 'Ciencia y Tecnología; Comunicación', 'salud; ayudar a personas; investigar', 'Medicina general; Especialidades; Salud pública'),
('C12', 'Enfermería', 'Carrera universitaria', 'Salud', 5, 0, 1800, 'Secundaria completa; examen de admisión', 'Ciencia y Tecnología; Comunicación', 'salud; ayudar a personas', 'Hospitales y clínicas; Salud comunitaria; Salud ocupacional'),
('C13', 'Psicología', 'Carrera universitaria', 'Salud', 5, 0, 2000, 'Secundaria completa; examen de admisión', 'Comunicación; Ciencias Sociales', 'escuchar; ayudar a personas; investigar', 'Psicología clínica; Psicología educativa; Recursos humanos'),
('C14', 'Odontología', 'Carrera universitaria', 'Salud', 5, 0, 3000, 'Secundaria completa; examen de admisión; costo de instrumental', 'Ciencia y Tecnología', 'salud; trabajo manual de precisión', 'Consultorio; Clínicas; Salud pública'),
('C15', 'Nutrición y Dietética', 'Carrera universitaria', 'Salud', 5, 0, 1900, 'Secundaria completa; examen de admisión', 'Ciencia y Tecnología', 'salud; deporte; alimentación', 'Nutrición clínica; Nutrición deportiva; Industria alimentaria'),
('C16', 'Administración', 'Carrera universitaria', 'Negocios', 5, 0, 2100, 'Secundaria completa; examen de admisión', 'Matemática; Comunicación', 'liderar; negocios; organizar', 'Gestión de empresas; Emprendimiento; Operaciones'),
('C17', 'Contabilidad', 'Carrera universitaria', 'Negocios', 5, 0, 1800, 'Secundaria completa; examen de admisión', 'Matemática', 'orden; números', 'Contabilidad; Auditoría; Tributación'),
('C18', 'Economía', 'Carrera universitaria', 'Negocios', 5, 0, 2500, 'Secundaria completa; examen de admisión', 'Matemática; Ciencias Sociales', 'analizar; datos; sociedad', 'Análisis económico; Banca; Sector público'),
('C19', 'Marketing', 'Carrera universitaria', 'Negocios', 5, 700, 2400, 'Secundaria completa; examen de admisión', 'Comunicación; Arte y Cultura', 'creatividad; negocios; redes sociales', 'Marketing digital; Investigación de mercados; Gestión de marca'),
('C20', 'Negocios Internacionales', 'Carrera universitaria', 'Negocios', 5, 700, 2500, 'Secundaria completa; examen de admisión', 'Inglés; Matemática', 'idiomas; negocios; viajar', 'Comercio exterior; Aduanas; Ventas internacionales'),
('C21', 'Derecho', 'Carrera universitaria', 'Sociales y comunicación', 6, 0, 2200, 'Secundaria completa; examen de admisión', 'Comunicación; Ciencias Sociales', 'debatir; leer; justicia', 'Abogacía; Asesoría legal; Sector público'),
('C22', 'Ciencias de la Comunicación', 'Carrera universitaria', 'Sociales y comunicación', 5, 0, 2200, 'Secundaria completa; examen de admisión', 'Comunicación; Arte y Cultura', 'contar historias; medios; creatividad', 'Periodismo; Comunicación corporativa; Producción audiovisual'),
('C23', 'Educación', 'Carrera universitaria', 'Sociales y comunicación', 5, 0, 1200, 'Secundaria completa; examen de admisión', 'Comunicación; Ciencias Sociales', 'enseñar; ayudar a personas', 'Docencia; Tutoría; Diseño de materiales'),
('C24', 'Trabajo Social', 'Carrera universitaria', 'Sociales y comunicación', 5, 0, 1300, 'Secundaria completa; examen de admisión', 'Ciencias Sociales; Comunicación', 'ayudar a personas; comunidad', 'Programas sociales; Salud; Recursos humanos'),
('C25', 'Arquitectura', 'Carrera universitaria', 'Arte y diseño', 5, 0, 2700, 'Secundaria completa; examen de admisión y de aptitud', 'Arte y Cultura; Matemática', 'dibujar; diseño; construcción', 'Diseño arquitectónico; Urbanismo; Supervisión'),
('C26', 'Diseño Gráfico', 'Carrera universitaria', 'Arte y diseño', 5, 600, 2300, 'Secundaria completa; algunas instituciones piden prueba de aptitud', 'Arte y Cultura; Comunicación', 'dibujar; creatividad; diseño', 'Diseño de marca; Diseño digital; Ilustración'),
('C27', 'Desarrollo de Software', 'Programa técnico', 'Tecnología', 3, 0, 900, 'Secundaria completa; evaluación de ingreso', 'Matemática; Inglés', 'programar; crear aplicaciones', 'Programación; Soporte de aplicaciones; Pruebas de software'),
('C28', 'Redes y Computación en la Nube', 'Programa técnico', 'Tecnología', 3, 0, 900, 'Secundaria completa; evaluación de ingreso', 'Matemática; Inglés', 'tecnología; redes; armar cosas', 'Administración de redes; Soporte en la nube; Infraestructura'),
('C29', 'Soporte de Tecnologías de la Información', 'Programa técnico', 'Tecnología', 3, 0, 700, 'Secundaria completa', 'Matemática; Educación para el Trabajo', 'reparar equipos; ayudar a personas', 'Mesa de ayuda; Soporte técnico; Mantenimiento'),
('C30', 'Diseño y Desarrollo Web', 'Programa técnico', 'Tecnología', 3, 350, 900, 'Secundaria completa', 'Arte y Cultura; Inglés', 'diseño; programar', 'Desarrollo web; Maquetación; Diseño de interfaces'),
('C31', 'Electrónica y Automatización Industrial', 'Programa técnico', 'Industria', 3, 0, 1000, 'Secundaria completa; evaluación de ingreso', 'Matemática; Ciencia y Tecnología', 'robótica; armar cosas; máquinas', 'Automatización; Instrumentación; Mantenimiento'),
('C32', 'Mecatrónica Automotriz', 'Programa técnico', 'Industria', 3, 0, 1100, 'Secundaria completa; evaluación de ingreso', 'Ciencia y Tecnología; Educación para el Trabajo', 'autos; reparar equipos; máquinas', 'Diagnóstico automotriz; Talleres; Concesionarios'),
('C33', 'Electricidad Industrial', 'Programa técnico', 'Industria', 3, 0, 900, 'Secundaria completa', 'Matemática; Ciencia y Tecnología', 'instalaciones; trabajo manual de precisión', 'Instalaciones eléctricas; Mantenimiento; Energía'),
('C34', 'Enfermería Técnica', 'Programa técnico', 'Salud', 3, 0, 700, 'Secundaria completa; examen médico para prácticas', 'Ciencia y Tecnología', 'salud; ayudar a personas', 'Clínicas y postas; Cuidado de pacientes; Campañas de salud'),
('C35', 'Gastronomía', 'Programa técnico', 'Servicios', 3, 0, 1500, 'Secundaria completa; costo de insumos y uniforme', 'Educación para el Trabajo; Arte y Cultura', 'cocinar; creatividad; emprender', 'Cocina; Pastelería; Negocio propio'),
('C36', 'Administración de Empresas (técnica)', 'Programa técnico', 'Negocios', 3, 0, 800, 'Secundaria completa', 'Matemática; Comunicación', 'organizar; negocios; emprender', 'Asistencia administrativa; Ventas; Negocio propio'),
('C37', 'Contabilidad (técnica)', 'Programa técnico', 'Negocios', 3, 0, 700, 'Secundaria completa', 'Matemática', 'orden; números', 'Asistencia contable; Caja; Planillas'),
('C38', 'Logística y Operaciones', 'Programa técnico', 'Negocios', 3, 0, 900, 'Secundaria completa', 'Matemática; Educación para el Trabajo', 'organizar; resolver problemas', 'Almacén; Despacho; Compras'),
('C39', 'Marketing Digital y Publicidad', 'Programa técnico', 'Arte y diseño', 3, 350, 1100, 'Secundaria completa', 'Comunicación; Arte y Cultura', 'redes sociales; creatividad', 'Gestión de redes; Creación de contenido; Campañas digitales'),
('C40', 'Turismo y Hotelería', 'Programa técnico', 'Servicios', 3, 0, 900, 'Secundaria completa', 'Inglés; Ciencias Sociales', 'idiomas; atender personas; viajar', 'Guiado turístico; Hoteles; Agencias de viaje')
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  tipo = EXCLUDED.tipo,
  area = EXCLUDED.area,
  duracion_anios = EXCLUDED.duracion_anios,
  pension_mensual_min_soles_ref = EXCLUDED.pension_mensual_min_soles_ref,
  pension_mensual_max_soles_ref = EXCLUDED.pension_mensual_max_soles_ref,
  requisitos = EXCLUDED.requisitos,
  cursos_relacionados = EXCLUDED.cursos_relacionados,
  intereses_afines = EXCLUDED.intereses_afines,
  salidas_laborales = EXCLUDED.salidas_laborales;

-- =================================================================================
-- SEED DATA: 10 PERFILES FICTICIOS DE ESTUDIANTES (manantial-perfiles.csv)
-- =================================================================================
INSERT INTO public.vocational_profiles (
  id, edad, grado, ciudad, intereses, fortalezas,
  nota_matematica, nota_comunicacion, nota_ciencia_tecnologia, nota_ciencias_sociales,
  nota_ingles, nota_arte_cultura, nota_educacion_trabajo,
  presupuesto_mensual_soles, preferencia, preocupacion
) VALUES
('P01', 16, '5.° de secundaria', 'Lima', 'tecnología; programar; videojuegos', 'lógica; paciencia', 'AD', 'A', 'A', 'B', 'A', 'B', 'B', 800, 'carrera corta para trabajar pronto', 'que la universidad sea muy cara'),
('P02', 15, '4.° de secundaria', 'Arequipa', 'salud; ayudar a personas; deporte', 'empatía; constancia', 'B', 'A', 'AD', 'A', 'B', 'B', 'A', 1500, 'universidad', 'no saber si aguantará una carrera larga'),
('P03', 17, '5.° de secundaria', 'Trujillo', 'dibujar; diseño; redes sociales', 'creatividad; comunicación visual', 'C', 'A', 'B', 'A', 'B', 'AD', 'A', 600, 'algo creativo con salida laboral', 'que en casa piensen que el arte no da trabajo'),
('P04', 16, '5.° de secundaria', 'Cusco', 'idiomas; viajar; atender personas', 'sociabilidad; inglés', 'B', 'A', 'B', 'AD', 'AD', 'A', 'B', 500, 'estudiar cerca de casa', 'el costo de mudarse'),
('P05', 16, '5.° de secundaria', 'Piura', 'negocios; emprender; liderar', 'organización; iniciativa', 'A', 'A', 'B', 'A', 'B', 'B', 'AD', 1200, 'trabajar y estudiar a la vez', 'elegir mal y perder dinero'),
('P06', 15, '4.° de secundaria', 'Huancayo', 'máquinas; reparar equipos; autos', 'trabajo manual; resolver problemas', 'B', 'C', 'B', 'B', 'C', 'B', 'AD', 400, 'programa técnico', 'que su rendimiento en letras no alcance'),
('P07', 17, '5.° de secundaria', 'Iquitos', 'medio ambiente; naturaleza; investigar', 'curiosidad; observación', 'A', 'A', 'AD', 'A', 'B', 'B', 'B', 900, 'universidad pública', 'que no haya la carrera en su ciudad'),
('P08', 16, '5.° de secundaria', 'Chiclayo', 'debatir; leer; sociedad', 'argumentación; redacción', 'B', 'AD', 'B', 'AD', 'A', 'B', 'B', 1800, 'universidad', 'la presión familiar por estudiar medicina'),
('P09', 17, '5.° de secundaria', 'Puno', 'números; orden; analizar', 'cálculo; responsabilidad', 'AD', 'B', 'A', 'A', 'C', 'C', 'A', 300, 'opción pública o con beca', 'no poder pagar pensión'),
('P10', 15, '4.° de secundaria', 'Lima', 'música; videos; varias cosas', 'creatividad; curiosidad', 'B', 'B', 'B', 'B', 'B', 'A', 'B', 1000, 'todavía no sabe', 'sentir que todos ya decidieron menos él o ella')
ON CONFLICT (id) DO UPDATE SET
  edad = EXCLUDED.edad,
  grado = EXCLUDED.grado,
  ciudad = EXCLUDED.ciudad,
  intereses = EXCLUDED.intereses,
  fortalezas = EXCLUDED.fortalezas,
  nota_matematica = EXCLUDED.nota_matematica,
  nota_comunicacion = EXCLUDED.nota_comunicacion,
  nota_ciencia_tecnologia = EXCLUDED.nota_ciencia_tecnologia,
  nota_ciencias_sociales = EXCLUDED.nota_ciencias_sociales,
  nota_ingles = EXCLUDED.nota_ingles,
  nota_arte_cultura = EXCLUDED.nota_arte_cultura,
  nota_educacion_trabajo = EXCLUDED.nota_educacion_trabajo,
  presupuesto_mensual_soles = EXCLUDED.presupuesto_mensual_soles,
  preferencia = EXCLUDED.preferencia,
  preocupacion = EXCLUDED.preocupacion;

-- =================================================================================
-- 4. Tabla y Seed Data de Becas Generales Anuales (vocational_scholarships)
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
