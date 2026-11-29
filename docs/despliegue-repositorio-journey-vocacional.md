# Configuración y Subida al Repositorio Remoto `Journey-Vocacional`

**Fecha:** 28 de Noviembre de 2026  
**Estado:** Completado  
**Repositorio Destino:** `https://github.com/marcelo1ramirez02-alt/Journey-Vocacional.git`

---

## 1. Resumen de la Modificación

Se reconfiguró el repositorio Git local del proyecto **Journey** para apuntar al nuevo repositorio remoto **`Journey-Vocacional`** en GitHub y se publicó la rama `main` incluyendo el historial completo del proyecto junto con toda la implementación del **Orientador Vocacional con IA** (entrevista dinámica de 20 mensajes, guardrails conversacionales, catálogo de 40 carreras/programas técnicos en Perú, Mesa de Decisión e integración con Supabase).

---

## 2. Operaciones Realizadas

| Acción | Detalle Técnico |
| :--- | :--- |
| **Actualización de remoto `origin`** | Se actualizó la URL del remoto `origin` de `Journey.git` a `https://github.com/marcelo1ramirez02-alt/Journey-Vocacional.git` (con usuario `marcelo1ramirez02-alt`). |
| **Verificación de seguridad (`.gitignore`)** | Se validó que `.env`, `node_modules/` y `dist/` estén excluidos del control de versiones antes de realizar el commit. |
| **Consolidación de cambios en `main`** | Se confirmaron en un commit los módulos de backend (`app.ts`), frontend (`src/components/OnboardingForm.tsx`, `VocationalDecisionTable.tsx`, `RoadmapView.tsx`, etc.), datos (`manantialData.ts`), guardrails (`vocationalGuardrails.ts`), esquema SQL (`supabase/vocational_schema.sql`) y documentación (`docs/`). |
| **Publicación (`git push`)** | Se ejecutó `git push -u origin main` dejando sincronizada la rama local `main` con `origin/main` en `Journey-Vocacional`. |

---

## 3. Archivos Incluidos en la Publicación

- **Backend & IA**: [`app.ts`](../app.ts) — Endpoints de Vertex AI (`/api/vocational/interview`, `/api/vocational/recommend`, `/api/vocational/chat`, `/api/industries`, `/api/roadmap`).
- **Frontend & UI Vocacional**:
  - [`src/App.tsx`](../src/App.tsx)
  - [`src/types.ts`](../src/types.ts)
  - [`src/components/OnboardingForm.tsx`](../src/components/OnboardingForm.tsx)
  - [`src/components/VocationalDecisionTable.tsx`](../src/components/VocationalDecisionTable.tsx)
  - [`src/components/RoadmapView.tsx`](../src/components/RoadmapView.tsx)
  - [`src/components/Hero.tsx`](../src/components/Hero.tsx), [`Navbar.tsx`](../src/components/Navbar.tsx), [`ComparisonCards.tsx`](../src/components/ComparisonCards.tsx), [`ValueProps.tsx`](../src/components/ValueProps.tsx), [`BetaForm.tsx`](../src/components/BetaForm.tsx)
- **Datos, Guardrails y Base de Datos**:
  - [`src/data/manantialData.ts`](../src/data/manantialData.ts)
  - [`src/lib/vocationalGuardrails.ts`](../src/lib/vocationalGuardrails.ts)
  - [`src/lib/supabaseClient.ts`](../src/lib/supabaseClient.ts)
  - [`supabase/vocational_schema.sql`](../supabase/vocational_schema.sql)
- **Documentación**:
  - [`docs/implementacion-orientador-vocacional.md`](./implementacion-orientador-vocacional.md)
  - [`docs/migracion-vertex-ai.md`](./migracion-vertex-ai.md)
  - [`docs/despliegue-repositorio-journey-vocacional.md`](./despliegue-repositorio-journey-vocacional.md)
