# Fix: líneas animadas invisibles en conexiones horizontales

**Fecha:** 2026-11-29
**Archivo:** `src/components/RoadmapView.tsx`

## Problema
En la pizarra del roadmap, al seleccionar un nodo, el camino resaltado (línea punteada azul animada) no se dibujaba entre nodos alineados a la misma altura (p. ej. Carrera Base → Fundamentos → Herramientas → Prácticas). Sólo aparecía en los tramos curvos.

## Causa
El trazo usaba `url(#activeLine)`, un `linearGradient` con `gradientUnits="objectBoundingBox"` (por defecto), y el filtro `#glow` tenía su región en porcentajes del bounding box. Un path perfectamente horizontal tiene un bounding box de **altura 0**; según la especificación SVG, los gradientes/filtros relativos al bounding box no se pintan en ese caso, por lo que la línea desaparecía.

## Plan de implementación
1. Cambiar el filtro `#glow` a `filterUnits="userSpaceOnUse"` cubriendo todo el lienzo (5200×1600).
2. Generar un `linearGradient` por conexión resaltada con `gradientUnits="userSpaceOnUse"` y coordenadas reales (x1,y1 → x2,y2).
3. Aplicar lo mismo a los dos segmentos de las conexiones Práctica → Gap → Junior.

## Cambios
- `<filter id="glow">` ahora usa `filterUnits="userSpaceOnUse"`.
- Conexiones normales: gradiente `activeLine-{parent}-{node}` en espacio de usuario.
- Conexiones con gaps: gradientes `gap-{parent}-{node}-{idx}-a/-b` en espacio de usuario.
- El gradiente global `#activeLine` se mantiene (sin uso crítico) por compatibilidad.
