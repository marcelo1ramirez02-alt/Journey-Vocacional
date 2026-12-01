# Ampliación de la Tarjeta «Tus Intereses y Fortalezas» (UI y PDF)

## 1. Plan de Implementación
1. **Diagnóstico del problema visual:** En el banner superior de perfil estudiantil (`VocationalDecisionTable.tsx`), el cuadro `🎯 Tus Intereses y Fortalezas` compartía un ancho 50% / 50% (`sm:grid-cols-2`) con `📚 Cursos Fuertes del Cole` y tenía la utilidad `line-clamp-2`, truncando el texto con `...` y ocultando las fortalezas y parte de los intereses del estudiante.
2. **Rediseño y ampliación en la UI (`src/components/VocationalDecisionTable.tsx`):**
   - Ampliar la proporción de columnas en escritorio a `md:grid-cols-[1.85fr_1fr]` para otorgar mayor ancho útil a `Tus Intereses y Fortalezas`.
   - Incrementar el espaciado interno (`p-4 sm:p-5`), el tamaño de fuente (`text-xs sm:text-[13.5px] leading-relaxed`) y eliminar por completo `line-clamp-2` tanto en `Tus Intereses y Fortalezas` como en `Cursos Fuertes del Cole` (`whitespace-normal break-words`).
   - Estructurar en bloques legibles **Intereses**, **Fortalezas** y (si está disponible) **Estilo de trabajo** para que toda la información sea 100% visible.
3. **Sincronización con la Página 1 del PDF (`src/lib/vocationalPdfGenerator.ts`):**
   - Ensanchar y dar más altura a la tarjeta izquierda de `TUS INTERESES Y FORTALEZAS` (`w = 112mm`, `h = 76mm`) en la Página 1.
   - Incorporar escalado tipográfico adaptativo según la cantidad de líneas generadas para evitar recortes con puntos suspensivos cuando el perfil del estudiante sea extenso.
4. **Validación técnica:** Ejecutar `npx tsc --noEmit` para verificar cero errores de tipos.

---

## 2. Modificaciones Realizadas

### `src/components/VocationalDecisionTable.tsx`
- Se reemplazó `grid-cols-1 sm:grid-cols-2 gap-3` por `grid-cols-1 md:grid-cols-[1.85fr_1fr] gap-3.5 items-stretch`.
- Se eliminó `line-clamp-2` en `🎯 Tus Intereses y Fortalezas` y en `📚 Cursos Fuertes del Cole`, permitiendo que las tarjetas crezcan verticalmente de forma natural según la extensión del contenido.
- Se aumentó el padding a `p-4 sm:p-5` y la tipografía a `text-xs sm:text-[13.5px] leading-relaxed`, separando visualmente **Intereses**, **Fortalezas** y **Estilo de trabajo** con etiquetas `font-mono` claras.

### `src/lib/vocationalPdfGenerator.ts`
- En la **Página 1**, la tarjeta `TUS INTERESES Y FORTALEZAS` pasó de `94mm × 68mm` a `112mm × 76mm`.
- Se implementó cálculo dinámico de líneas (`splitTextToSize`) para ajustar automáticamente el puntaje de fuente (`8.6pt`, `7.8pt` o `7.1pt`) y mostrar hasta 18 líneas completas sin truncar la información del estudiante.
