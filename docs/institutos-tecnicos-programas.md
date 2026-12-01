# Recomendación de institutos para programas técnicos

**Actualizado:** 2026-12-01

## Alcance

Cuando el camino recomendado es un `Programa técnico` de 3 años, Journey busca institutos tecnológicos y escuelas tecnológicas del catálogo curado MINEDU. Para cada programa muestra hasta 3 opciones públicas, 3 privadas y 3 becas compatibles. Las carreras universitarias siguen usando el directorio de universidades.

El catálogo agrupa las ofertas por institución y sede, conservando región, distrito, modalidad y programa académico. Incluye 129 instituciones (42 públicas y 87 privadas), 270 sedes y 1,763 programas extraídos de las 1,801 filas del documento fuente. La gestión `Privada/Ley` del documento se normaliza como privada. El catálogo no incluye ni consulta la columna `Priorización EDO`.

## Selección y costos

`src/lib/instituteMatcher.ts` vincula el ID de cada programa Journey (C27–C40) con palabras clave de los programas del catálogo. Primero ordena las coincidencias por distrito, región, región vecina y luego resto del país; no usa priorización EDO. Las coincidencias se deduplican por institución y usan la sede mejor ubicada.

En `Costos y opciones para evaluar en familia`, la ruta técnica usa institutos compatibles como alternativas públicas y privadas. La UI aclara que se debe confirmar admisión y matrícula públicas o la escala vigente privada con cada sede; el PDF fuente no contiene pensiones. Las becas conservan sus reglas de elegibilidad por tipo de carrera y grado escolar.

## Persistencia y superficies

- `src/data/institutes.ts`: respaldo local curado para uso sin Supabase.
- `supabase/migrations/20261201_vocational_institutes.sql`: tabla de lectura pública `vocational_institutes` y carga inicial idempotente.
- `src/lib/supabaseClient.ts`: lectura de Supabase con fallback al catálogo local.
- `src/components/VocationalDecisionTable.tsx` y `src/components/RoadmapView.tsx`: lista de instituciones, costos y contexto regional enviado al generador de recomendaciones.
- `src/lib/vocationalPdfGenerator.ts`: sincroniza las páginas técnicas del PDF con los institutos y becas que se muestran en la UI.

## Fuente

`3.-Lista-de-carreras-en-institutos-y-escuelas-tecnologicas-segun-EDO-otorgamiento-de-puntos-Abril.pdf`, actualizado al 9 de abril de 2026. Se transcriben sus instituciones, sedes, modalidades y programas. La columna EDO se excluye deliberadamente del catálogo, la migración y la lógica de selección.
