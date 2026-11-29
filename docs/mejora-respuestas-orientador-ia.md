# Mejora: Respuestas Concisas con Opción A / Opción B y Botones Seleccionables

**Fecha:** 29 de noviembre de 2026
**Estado:** Completado

---

## 1. Problema

1. Los mensajes del Orientador IA eran demasiado largos (~145 palabras): una reacción + un párrafo denso en negrita que repetía la idea.
2. El dilema (dos caminos) venía mezclado en un solo párrafo, difícil de leer para un estudiante de 15-17 años.
3. No había forma rápida de elegir una opción: el estudiante tenía que escribir todo.

## 2. Solución

Cada turno del orientador ahora tiene esta estructura (45–65 palabras en total):

```
Eso me suena a que mezclas eficiencia con estrategia de negocios. Imagina liderar un proyecto donde debes elegir entre dos caminos:
- Opción A: Analizar datos y números en oficina para mejorar la rentabilidad y el diseño del producto.
- Opción B: Estar en campo o planta supervisando que maquinaria y equipo ejecuten todo a la perfección.
¿Cuál de estos dos entornos te motiva más o qué camino crearías?

[ ✓ Elegir Opción A ]  [ ✓ Elegir Opción B ]
[ Barra de texto libre (se mantiene) ............ ] [ ENVIAR ]
```

## 3. Archivos Modificados

| Archivo | Cambios |
| :--- | :--- |
| [`app.ts`](../app.ts) | • `interviewSchema` ahora incluye `options: [{ label, description }]` (obligatorio).<br>• Prompts de inicio y de cada turno reescritos con límites de palabras estrictos: `reaction` ≤ 24-26 palabras, cada opción ≤ 16 palabras, `nextQuestion` ≤ 14 palabras, prohibido repetir ideas.<br>• Nueva función `ensureTwoOptions()`: si el modelo omite las opciones, hace un reintento dirigido que solo genera las 2 opciones a partir del escenario ya escrito, y normaliza las etiquetas a `Opción A` / `Opción B`.<br>• El guardrail semántico acepta explícitamente respuestas como "Opción A", "La B", "A" o un camino propio.<br>• En el mensaje 20 (cierre) y en las intervenciones del guardrail, `options` queda vacío. |
| [`src/components/OnboardingForm.tsx`](../src/components/OnboardingForm.tsx) | • `InterviewChatMessage.options` nuevo campo.<br>• `normalizeInterviewOptions()`: usa `options` del modelo o, si no llegan, extrae líneas `- Opción A: ...` del texto como respaldo.<br>• La burbuja del asistente muestra: introducción → lista con viñetas `- Opción A:` / `- Opción B:` → pregunta final en negrita.<br>• **Dos botones seleccionables** debajo del último mensaje del orientador (`✓ Elegir Opción A` / `✓ Elegir Opción B`). Al hacer clic se envía `"Elijo la Opción X: <descripción>"` como respuesta del estudiante. Se deshabilitan mientras la IA piensa y solo aparecen en la pregunta pendiente.<br>• `handleSendTurn(overrideText?)` acepta el texto del botón; la barra de texto libre se mantiene igual.<br>• `formatMessageForHistory()` incluye las opciones en el historial enviado al LLM y en el `qaLog`, para que la IA entienda respuestas cortas como "la B".<br>• Los mensajes del guardrail vuelven a mostrar las opciones de la pregunta pendiente. |
| [`src/lib/vocationalGuardrails.ts`](../src/lib/vocationalGuardrails.ts) | • Respuestas de una sola letra (`A`, `B`, `C`) ya no se marcan como spam.<br>• Mensaje de redirección genérico para la entrevista cuando no se pasa la pregunta pendiente. |

## 4. Verificación

- `npx tsc --noEmit` y `npm run build` ejecutados tras los cambios.
- Reinicia `npm run dev` si el servidor anterior sigue corriendo, para que cargue el nuevo `app.ts`.

---

## 5. Ajuste posterior (29/11/2026): sin botones + nota de confianza

- **Se quitaron los botones `✓ Elegir Opción A / B`.** Las opciones siguen visibles como viñetas dentro del mensaje y el estudiante responde únicamente con la barra de texto libre.
- **Pregunta de cierre:** los prompts de `app.ts` (inicio y turnos) ahora piden cerrar con *"¿Cuál de estos dos caminos te motiva más o qué otra idea tienes? Puedes escribirlo con total confianza."* (límite de `nextQuestion` subió de 14 a 20 palabras para que entre la frase).
- **Respaldo en el frontend:** `withConfidenceNote()` en `OnboardingForm.tsx` agrega *"Puedes escribirlo con total confianza."* al final de la pregunta si el modelo no la incluyó (solo en mensajes con opciones A/B).
- `handleSendTurn(overrideText?)` se mantiene compatible, aunque ya no se usa desde botones.

Ejemplo final:

```
Eso suena a que mezclas eficiencia con estrategia de negocios. Imagina liderar un proyecto con dos caminos:
- Opción A: Analizar datos y números en oficina para mejorar rentabilidad y diseño.
- Opción B: Estar en campo o planta supervisando que todo se ejecute a la perfección.
¿Cuál de estos dos entornos te motiva más o qué otra idea tienes? Puedes escribirlo con total confianza.

[ Escribe aquí tu respuesta... ]  [ ENVIAR ]
```
