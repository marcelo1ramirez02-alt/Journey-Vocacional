# Implementación del botón de regeneración de contenido por Región y Distrito

**Fecha:** 2026-11-30  
**Archivos modificados:**
- `app.ts`: Adaptación de `/api/vocational/recommend` y `/api/roadmap` para recibir la ubicación (`region`, `distrito` y `location`) junto con el resumen de universidades licenciadas cercanas.
- `src/App.tsx`: Persistencia de `onUpdateOnboardingData` en estado global y `localStorage` (`journey_user_profile`).
- `src/components/RoadmapView.tsx`: Orquestador `handleRegenerateByLocation(region, distrito)` que regenera las recomendaciones vocacionales, textos para el estudiante y la familia, opciones universitarias/becas cercanas y el mapa interactivo de carrera (con llave de caché por ubicación), manteniendo un respaldo determinístico enriquecido si la API de IA no responde.
- `src/components/VocationalDecisionTable.tsx`: Separación de estado borrador (`draftRegion`, `draftDistrito`) y estado aplicado (`appliedRegion`, `appliedDistrito`), incorporando en la esquina inferior derecha del banner principal el botón **`Regenerar según región / distrito`** con indicador de cambios pendientes, animación de carga y mensaje de confirmación.
- `src/lib/vocationalPdfGenerator.ts`: Sincronización de llaves de caché por ubicación para que el PDF de 12 páginas refleje exactamente el contenido regenerado.

---

## Plan de implementación aplicado
1. **Edición controlada con botón explícito:** al cambiar la lista desplegable de **Región** o escribir en **Distrito o provincia**, la interfaz indica que hay una nueva ubicación lista para aplicar y resalta el botón **`Regenerar según región / distrito`** en la esquina inferior derecha del banner (también activable con `Enter`).
2. **Regeneración integral del contenido:**
   - Recalcula las **3 universidades públicas, 3 privadas y 3 becas** vinculadas por camino y las tarjetas **Opción 1 (Más accesible)** / **Opción 2 (Mejor para ti)**.
   - Regenera con IA (`/api/vocational/recommend`) las explicaciones `whyItFitsStudent`, `familyPeaceOfMind`, `suggestedJobRoles` y `counselorGreeting` contextualizadas a la realidad educativa y laboral de esa región/distrito.
   - Regenera la plantilla de la pizarra interactiva (`/api/roadmap`) considerando la ubicación seleccionada.
   - Sincroniza todo con el generador vectorial de PDF de 12 páginas.
