# Eliminación de casillas de verificación en tarjetas del roadmap

**Fecha:** 2026-11-29
**Archivo:** `src/components/RoadmapView.tsx`

## Plan de implementación
1. Quitar el botón "Status Checker" (casilla de estado) de las tarjetas de nodos de la pizarra.
2. Quitar el botón "+/✓" (marcar como dominado) de las tarjetas de brechas de transición.
3. Mantener intacta la lógica de estado (`updateNodeStatus`, `toggleGapMastered`) y los datos guardados, para no romper el panel de detalles ni el progreso previo.

## Cambios
- Tarjetas de nodos: eliminado el `<button>` que ciclaba `no_iniciado → en_progreso → aprendido`.
- Tarjetas de brechas: eliminado el `<button>` que alternaba el estado "dominado".
- Al hacer clic en la tarjeta se sigue abriendo el detalle del nodo.
