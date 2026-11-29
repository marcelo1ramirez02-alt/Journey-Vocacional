# 🧭 Documentación de Implementación: Adaptación de Journey a Orientador Vocacional con IA

**Fecha:** 28 de noviembre de 2026  
**Objetivo:** Adaptar la plataforma **Journey** al reto *"Un orientador de IA que ayuda a jóvenes a elegir qué estudiar"* dirigido a estudiantes de 4.° y 5.° de secundaria (15 a 17 años) y sus familias, utilizando **Supabase** como base de datos (sin RAG) e integrando la **Mesa de Decisión (Comparador Lado a Lado de 3 Caminos)** + el **Árbol Interactivo de Puestos Laborales**.

---

## 1. Resumen de Requisitos Cumplidos

1. **Privacidad y Anonimato Total (Cero Datos Reales de Menores):**
   - Se eliminó la solicitud de Nombre Completo y Correo Electrónico del paso inicial de registro (`OnboardingForm.tsx`).
   - El estudiante conversa usando un **apodo/alias anónimo** o cargando con un clic cualquiera de los **10 perfiles ficticios oficiales (`P01` a `P10`)** del dataset `manantial-perfiles.csv`.
2. **Conversación 100% Dinámica de 20 Mensajes Intercambiados con el LLM de Agent Platform (10 del Orientador + 10 del Estudiante, Cero Escenarios Hardcodeados):**
   - El descubrimiento vocacional en `OnboardingForm.tsx` funciona como una **conversación adaptativa en tiempo real con el LLM de Agent Platform (`POST /api/vocational/interview`)** a lo largo de **20 mensajes intercambiados** (**10 intervenciones del Orientador IA** en mensajes impares `1, 3, 5, ..., 19` y **10 respuestas del estudiante** en mensajes pares `2, 4, 6, ..., 20`).
   - **Cero escenarios o respuestas hardcodeadas:** Se eliminaron por completo `VOCATIONAL_SITUATIONS` de `manantialData.ts` y las plantillas fijas del frontend. Incluso el **Mensaje 1 de 20** se genera en vivo mediante `action: 'start'` con el LLM de Agent Platform.
   - **Lógica guiada por hipótesis (`workingHypothesis`):** En cada turno, el LLM actualiza su hipótesis vocacional y crea al vuelo un nuevo mini-escenario, dilema práctico o contraste personalizado para cubrir progresivamente:
     1. **Intereses y sub-enfoques reales** (`intereses`).
     2. **Fortalezas prácticas y rol en equipo** (`fortalezas`).
     3. **Estilo de trabajo y entorno deseado** (`estiloTrabajo`).
     4. **Cursos fuertes del colegio y actividades a evitar** (`cursosFuertes` y `cursosOActividadesAEvitar`).
     5. **Plan familiar y modalidad — Inferencia automática sin pedir cifras en soles** (`planFamiliarModalidad` y `presupuestoInferidoSoles`): pregunta de forma natural qué se comenta en casa al salir del cole y traduce internamente si apunta a pública/Beca 18 (`S/ 350`), técnica corta de 3 años (`S/ 700`), aún no hablado en casa/abierto (`S/ 1,000`), privada accesible (`S/ 1,100`) o privada completa (`S/ 1,800`).
     6. **Preocupación o duda principal a resolver** (`preocupacion`) antes de emitir los 3 caminos en la Mesa de Decisión.
3. **Almacenamiento y Consulta en Supabase (Sin RAG):**
   - Se creó el esquema SQL completo en `supabase/vocational_schema.sql` con las tablas:
     - `vocational_careers`: Las 40 carreras universitarias y programas técnicos (`C01` a `C40`) de `manantial-carreras.csv`.
     - `vocational_profiles`: Los 10 perfiles ficticios de estudiantes (`P01` a `P10`) de `manantial-perfiles.csv`.
     - `vocational_sessions`: Registro anónimo de las sesiones de orientación vocacional, respuestas a las 5 situaciones y los 3 caminos recomendados.
4. **Comparador Lado a Lado ("Mesa de Decisión") + Chatbot de Seguimiento + Puestos Laborales:**
   - Muestra **3 caminos posibles** (combinando carreras universitarias y programas técnicos acordes a su presupuesto) en una tabla comparativa limpia con:
     - **¿Por qué encaja contigo? (Lenguaje simple para 16 años)**.
     - **Para tu Familia y Presupuesto (Tranquilidad económica y respuesta a su preocupación)**.
     - **Duración, Pensión mensual referencial (`S/ min - S/ max`), Requisitos, Cursos relacionados y Salidas laborales**.
   - Incluye un **Chatbot Integrado en la Mesa de Decisión** para hacer preguntas de seguimiento sobre cualquiera de las tres opciones (ej. *"¿Cuál es la diferencia entre Ingeniería de Software de 5 años y Desarrollo de Software de 3 años?"* o *"¿Cuáles serían mis puestos laborales reales según lo que me gusta?"*).
   - Al hacer clic en cualquiera de los 3 caminos de la tabla, el **Árbol de Carrera Interactivo (`RoadmapView`)** que está debajo se actualiza en vivo para mostrar los puestos laborales (Practicante ➔ Junior ➔ Especialista), herramientas del día a día y proyectos.
5. **Sistema de Guardrails Multicapa contra Consultas Fuera de Contexto e Insistencias (`vocationalGuardrails.ts` + LLM Agent Platform):**
   - **Capa 1 (Filtro Determinista Pre-LLM):** Bloquea en tiempo real intentos de *Prompt Injection / Jailbreak* (*"ignora tus instrucciones"*, *"actúa como..."*, *"olvida tu rol"*), consultas fuera de tema (*chistes, recetas, resolver tareas escolares, código ajeno, política, fútbol*), insistencias para que la IA tome la decisión por el usuario (*"decide tú por mí"*, *"elige mi carrera"*) y filtrado de datos personales de menores (*DNI, celular o correo electrónico*).
   - **Capa 2 (Guardrail Semántico en el LLM de Agent Platform):** Los endpoints `POST /api/vocational/interview` y `POST /api/vocational/chat` evalúan semánticamente cada mensaje (`isOffTopicOrInvalid` / `isOffTopic`). Si el mensaje no responde a la situación vocacional o intenta desviar el foco del asistente, el chatbot **impide avanzar de situación**, contabiliza las insistencias (`offTopicStrikes`), muestra una alerta visual `🛡️ Guardrail Vocacional · Protección de Contexto` y vuelve a encauzar al estudiante hacia la pregunta vocacional actual.

---

## 2. Archivos Creados y Modificados

| Archivo | Tipo de Cambio | Descripción de las Modificaciones |
| :--- | :--- | :--- |
| [`src/lib/vocationalGuardrails.ts`](../src/lib/vocationalGuardrails.ts) | **Nuevo** | Motor de Guardrails vocacionales para detectar intentos de jailbreak/cambio de rol, preguntas fuera de contexto, tareas escolares, insistencias para que el bot decida, spam y protección de PII de menores. |
| [`supabase/vocational_schema.sql`](../supabase/vocational_schema.sql) | **Nuevo** | Script SQL para crear y poblar (`INSERT`) las tablas `vocational_careers` (40 registros), `vocational_profiles` (10 registros) y `vocational_sessions` con políticas RLS en Supabase. |
| [`src/data/manantialData.ts`](../src/data/manantialData.ts) | **Modificado** | Catálogo tipado con las 40 carreras (`C01-C40`) y los 10 perfiles ficticios (`P01-P10`); se eliminó `VOCATIONAL_SITUATIONS` para evitar escenarios hardcodeados. |
| [`src/types.ts`](../src/types.ts) | **Modificado** | Se definieron las interfaces `VocationalCareer`, `VocationalStudentProfile`, `RecommendedCareerPath` y los campos vocacionales (incluyendo `estiloTrabajo` y `cursosOActividadesAEvitar`) en `OnboardingData`; se eliminaron `VocationalSituation` y `VocationalSituationOption`. |
| [`src/lib/supabaseClient.ts`](../src/lib/supabaseClient.ts) | **Modificado** | Se añadieron las funciones `fetchCareersFromSupabase()`, `fetchProfilesFromSupabase()` y `saveVocationalSessionToSupabase()` con respaldo local automático. |
| [`app.ts`](../app.ts) | **Modificado** | Se agregaron los endpoints de IA en Vertex AI / Agent Platform (`gemma-4-26b-a4b-it-maas` con `GOOGLE_CLOUD_PROJECT` en `locations/global`, o fallback automático en vivo a `gemini-2.5-flash` cuando se usa Agent Platform Express Mode sin `GOOGLE_CLOUD_PROJECT`) y parser resiliente `generateStructuredJson()`: `POST /api/vocational/interview` (conversación 100% generada en vivo de 20 mensajes —10 del Orientador y 10 del Estudiante— guiada por hipótesis vocacionales e inferencia de presupuesto sin pedir cifras), `POST /api/vocational/recommend` (cruza el perfil acumulado y la transcripción de los 20 mensajes contra las 40 carreras), `POST /api/vocational/chat` (responde preguntas comparativas en la Mesa de Decisión con Guardrails activos), `GET /api/health` y recarga dinámica de `.env`. |
| [`server.ts`](../server.ts) | **Modificado** | En desarrollo (`NODE_ENV !== 'production'`), despacha las rutas `/api/*` mediante `vite.ssrLoadModule('/app.ts')` para recargar en caliente los endpoints del backend sin reiniciar manualmente; en producción sirve `dist` con `prodApp`. |
| [`vite.config.ts`](../vite.config.ts) | **Modificado** | Incorporó el plugin `standaloneExpressApi` para montar `/app.ts` vía `ssrLoadModule` cuando se ejecuta `vite` directamente sin `middlewareMode`. |
| [`package.json`](../package.json) | **Modificado** | Se actualizó el script `"dev"` a `tsx watch server.ts` para mantener el servidor de desarrollo sincronizado automáticamente ante cambios. |
| [`src/components/OnboardingForm.tsx`](../src/components/OnboardingForm.tsx) | **Modificado** | Implementa la **Conversación Generada por IA de 20 Mensajes (10 del Orientador + 10 del Estudiante)** sin escenarios ni respuestas hardcodeadas, arrancando en vivo con `action: 'start'`, mostrando en tiempo real las píldoras descubiertas (`🎯 Interés`, `⚡ Rol práctico`, `🏢 Entorno`, `📚 Cursos`, `🚫 Evitar`, `🏠 Plan familiar`) y reintento resiliente ante fallos de red. |
| [`src/components/VocationalDecisionTable.tsx`](../src/components/VocationalDecisionTable.tsx) | **Nuevo** | Componente de la **Mesa de Decisión (Comparador Lado a Lado de los 3 Caminos)** + **Chatbot de Preguntas de Seguimiento** + selector rápido para cargar el mapa de puestos laborales de cada camino. |
| [`src/components/RoadmapView.tsx`](../src/components/RoadmapView.tsx) | **Modificado** | Integró `VocationalDecisionTable` en la parte superior del Árbol de Carrera para que, al elegir cualquiera de los 3 caminos recomendados, se actualicen dinámicamente los puestos laborales y el grafo interactivo. |
| [`src/components/Hero.tsx`](../src/components/Hero.tsx) | **Modificado** | Adaptó la portada principal con el banner `[ ORIENTADOR VOCACIONAL AUTÓNOMO ]`, el sello de confianza `Protegemos tu privacidad`, etiqueta limpia `ORIENTADOR VOCACIONAL` en el simulador (con los nodos `1. Interés Vocacional`, `2. Mesa de Decisión` y `3. Puestos y Mapa`) y un párrafo corto de propuesta de valor enfocado en conectar talentos, mercado laboral y presupuesto familiar. |
| [`src/components/Navbar.tsx`](../src/components/Navbar.tsx) | **Modificado** | Actualizó la barra superior con el badge `VOCACIONAL`, enlace `[ Carreras a escoger ]`, contador de estudiantes guiados (`{registeredCount} guiados`) y botón CTA `Descubrir mi Camino`. |
| [`src/components/ComparisonCards.tsx`](../src/components/ComparisonCards.tsx) | **Modificado** | Conectado con Supabase para mostrar y filtrar las **40 carreras y programas técnicos** del reto por modalidad (Universitaria vs. Técnica) y por área (sin mostrar los códigos internos `[C01]-[C40]` en la interfaz), mostrando pensiones en soles, requisitos y salidas laborales, junto al botón CTA *"¿No sabes cuál elegir? Averígualo aquí"*. |
| [`src/components/ValueProps.tsx`](../src/components/ValueProps.tsx) | **Modificado** | Actualizó la propuesta de valor con la tarjeta *"Descubre tu Vocación"*, la Mesa de Decisión, el enfoque en el presupuesto familiar y que *la herramienta orienta, no decide*. |
| [`src/components/BetaForm.tsx`](../src/components/BetaForm.tsx) | **Modificado** | Adaptó la sección inferior con el badge `[ ORIENTACIÓN PARA LOS ESTUDIANTES Y SUS FAMILIAS ]`, el botón `Descubrir mi Camino` y restauró el bloque de actividad reciente (`// ACTIVIDAD RECIENTE EN LA PLATAFORMA`) con los estudiantes originales (*Sofía M.*, *Mateo S.*, *Camila V.*, *Diego G.*). |
| [`src/App.tsx`](../src/App.tsx) | **Modificado** | Conectó el flujo completo entre la portada vocacional, el orientador anónimo, el guardado en `vocational_sessions` de Supabase y la vista integrada de Mesa de Decisión + Roadmap. |
