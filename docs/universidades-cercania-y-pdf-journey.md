# Implementación de Universidades Licenciadas por Cercanía (Región/Distrito) y Nuevo Generador PDF Journey

**Fecha:** 2026-11-30  
**Archivos creados y actualizados:**
- `src/data/universities.ts` *(nuevo)*: Directorio estructurado de las **93 universidades del Perú** (49 públicas y 44 privadas), las **25 regiones** y las **2,446 ofertas de carrera por sede central y filiales regionales/distritales** (incluyendo modalidades a distancia).
- `supabase/migrations/20261130_vocational_universities.sql` *(nuevo)*: Tabla `public.vocational_universities` con RLS de lectura pública y seed idempotente de las 93 universidades y sus sedes en JSONB.
- `src/lib/universityMatcher.ts` *(nuevo)*: Motor de correspondencia de las 40 carreras de Journey contra las mallas SUNEDU y priorización geográfica por **Distrito exacto → Zona metropolitana (Lima Norte/Este/Sur/Centro-Callao) → Región → Modalidad a distancia → Región vecina**.
- `src/lib/scholarshipMatcher.ts` *(actualizado)*: Integra las universidades licenciadas cercanas junto con las becas anuales elegibles (`9 becas` en 5.º de secundaria / `6 becas` en 4.º de secundaria) para elegir **Opción 1 (Más accesible)** y **Opción 2 (Mejor para ti)**, y expone `getTopScholarshipsForPath()` para las 3 becas vinculadas por carrera.
- `src/components/OnboardingForm.tsx` y `src/components/VocationalDecisionTable.tsx` *(actualizados)*: Lista desplegable de **Región** (25 regiones) y campo de texto de **Distrito**, junto con el bloque **Universidades y Becas Vinculadas en la Carrera** (`3 Públicas`, `3 Privadas`, `3 Becas`) dentro de cada camino en la UI.
- `src/lib/vocationalPdfGenerator.ts` *(nuevo)* y `src/components/RoadmapView.tsx` *(actualizado)*: Nuevo generador vectorial en `jsPDF` formato **A4 Vertical** con la identidad visual Neo-Brutalista de Journey, eliminando el error de `html2canvas` con colores `oklch()` de Tailwind v4 y copiando 1:1 toda la información de la interfaz.

---

## Plan de implementación ejecutado
1. **Procesamiento íntegro del Excel oficial:** extracción automatizada de las hojas `Universidades` (93 registros) y `Carreras` (2,446 registros entre sedes centrales y filiales distritales/regionales, conservando modalidades presenciales y a distancia, y normalizando URLs con erratas de origen).
2. **Controles de ubicación del estudiante (`Región` + `Distrito`):** incorporados en la barra inicial del onboarding y editables en tiempo real en la cabecera de la Mesa de Decisión, sincronizados con `RoadmapView` y `localStorage`. No se usa geolocalización por IP ni se preasume `'Lima'` por defecto: la lista inicia en `"— Selecciona una región (Todo el Perú) —"` y el cálculo usa exclusivamente el valor seleccionado en `Región` y el texto escrito en `Distrito`.
3. **Visualización en UI sincronizada con el PDF:**
   - En la cabecera principal de **Resultados Vocacionales**, el botón **Exportar PDF** se ubica en la esquina superior derecha junto a **Volver a Explorar Situaciones** para descarga inmediata de todo el reporte vocacional.
   - Dentro de cada tarjeta desplegable de **Mesa de Decisión**: sección **Universidades y Becas Vinculadas en la Carrera** mostrando hasta **3 Universidades Públicas**, **3 Universidades Privadas** y **3 Becas** priorizadas según la ubicación y grado del estudiante.
   - Dentro de **Costos y opciones para evaluar juntos**: **Detalles** + **Opción 1 (Más accesible)** y **Opción 2 (Mejor para ti)** combinando las universidades cercanas y el catálogo de becas.
4. **Arquitectura de información del PDF generado (12 páginas exactas en A4 Vertical · Estilo UI de Journey):**
   - **Diseño visual Neo-Brutalista idéntico a la interfaz web:** fondo `#F8F8F9` (`brand-bg`), bordes nítidos `#333133` (`brand-charcoal`), sombras sólidas desplazadas, cortes angulares (`CornerCuts`), etiquetas monospace y colores institucionales (`#0042FF`, `#E6ECFF`, esmeralda, ámbar, cian y morado).
   - **Pie de página institucional en las 12 páginas:** isotipo oficial `JourneyLogo` renderizado en alta definición + texto **JOURNEY** + insignia **VOCACIONAL** a la izquierda, y numeración `[ PÁGINA X DE 12 ]` a la derecha.
   - **Página 1:** Portada `RESULTADOS VOCACIONALES PARA ...`, cajas proporcionales al boceto (`Intereses y Fortalezas` a la izquierda y `Cursos fuertes del cole` a la derecha), bloque `MESA DE DECISIÓN` y las 3 tarjetas resumen limpias (`Camino 1`, `Camino 2` y `Camino 3`).
   - **Página 2:** `Costos y Opciones para evaluar en familia` con las 3 filas (`Camino 1..3` + `Detalles` + `Opción 1` y `Opción 2`) y el conector inferior `Más opciones generales para los 3 caminos planteados ↓`.
   - **Página 3 (única página consolidada):** `Becas con convocatoria anual para los tres caminos` mostrando todas las becas aplicables juntas en una sola página (`9` en 5.º sec. / `6` en 4.º sec.) con requisitos, caminos compatibles, aviso de vigencia y enlaces oficiales clicables (`pdf.link`).
   - **Páginas 4–6 (Camino 1), Páginas 7–9 (Camino 2) y Páginas 10–12 (Camino 3):**
     1. *Ficha de carrera + Universidades y Becas Vinculadas* (`¿Por qué podría encajar?`, `Duración y costo`, `Requisitos/Cursos`, `Salidas laborales`, y 3 columnas: `Públicas`, `Privadas`, `Becas` con enlaces clicables).
     2. *Mapa formativo 3×3* (`Conocimiento Técnico 1..3` ↓ `Herramienta Técnica 1..3` ↓ `Práctica Laboral 1..3` con conector convergente `└──┼──┘ ↓`).
     3. *Detalle de las 3 Prácticas Laborales* (`¿Qué es?` + `Herramientas asociadas`, `Proyecto para CV y cómo desarrollarlo`, `Requisitos y contexto adicional`).
