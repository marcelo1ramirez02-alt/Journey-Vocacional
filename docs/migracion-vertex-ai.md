# Migración de Proveedor de IA a Google Cloud Vertex AI (Model Garden / Agent Platform)

**Fecha:** 28 de Noviembre de 2026  
**Estado:** Completado  

---

## 1. Resumen del Cambio

Se modificó el proveedor de Inteligencia Artificial del backend de **Journey** (`app.ts`) para dejar de utilizar la **Gemini Developer API** (`generativelanguage.googleapis.com` con `GEMINI_API_KEY`) y pasar a utilizar **Google Cloud Vertex AI (Model Garden / Gemini Enterprise Agent Platform)** (`aiplatform.googleapis.com`), empleando por defecto el modelo **`gemma-4-26b-a4b-it-maas`** (Gemma 4 26B MoE Instruct Model-as-a-Service).

---

## 2. Archivos Modificados

| Archivo | Descripción de las Modificaciones |
| :--- | :--- |
| [`app.ts`](../app.ts) | • Se reemplazó `getGeminiClient()` por `getVertexAIClient()` inicializando `GoogleGenAI` con `{ enterprise: true, vertexai: true }`.<br>• Se añadió soporte para **Vertex AI Express Mode** vía `AGENT_PLATFORM_API_KEY` (o `VERTEX_AI_API_KEY` / `GOOGLE_CLOUD_API_KEY`), así como soporte para autenticación con `GOOGLE_CLOUD_PROJECT` + `GOOGLE_CLOUD_LOCATION="global"` y `GOOGLE_SERVICE_ACCOUNT_JSON`.<br>• En `callVertexGenerateContent()`, si se define `GOOGLE_CLOUD_PROJECT`, enruta a `projects/${project}/locations/global/publishers/google/models/${model}`; si se usa Express Mode sin `GOOGLE_CLOUD_PROJECT` y el modelo MaaS exige un proyecto en `global`, realiza fallback automático en vivo a `gemini-2.5-flash` dentro de Agent Platform Express Mode.<br>• Se agregó `cleanJsonOutput()` y `generateStructuredJson()` para sanitizar respuestas en todos los endpoints. |
| [`.env`](../.env) | • Se eliminó `GEMINI_API_KEY` y se estableció `AGENT_PLATFORM_API_KEY`, `VERTEX_AI_MODEL="gemma-4-26b-a4b-it-maas"` y `GOOGLE_CLOUD_LOCATION="global"`. |
| [`.env.example`](../.env.example) | • Se actualizaron las variables de entorno de ejemplo documentando las opciones de configuración de Vertex AI / Agent Platform GCP. |
| [`README.md`](../README.md) | • Se actualizó la documentación del stack tecnológico y las instrucciones de configuración local para reflejar el uso de Vertex AI y `gemma-4-26b-a4b-it-maas`. |

---

## 3. Detalles Técnicos de Integración con Vertex AI

### Inicialización del Cliente (`@google/genai`)
Al pasar `enterprise: true` y `vertexai: true` al constructor de `GoogleGenAI`:
- **Modo Express (API Key de Agent Platform):**
  ```ts
  aiClient = new GoogleGenAI({
    enterprise: true,
    vertexai: true,
    apiKey: process.env.AGENT_PLATFORM_API_KEY,
  });
  ```
  El SDK enruta automáticamente las peticiones hacia `https://aiplatform.googleapis.com/v1beta1/publishers/google/models/gemma-4-26b-a4b-it-maas:generateContent` enviando el encabezado `x-goog-api-key`.
- **Modo Proyecto/Región (IAM / Service Account):**
  Si no se define una API Key de Express Mode y se proporciona `GOOGLE_CLOUD_PROJECT` y `GOOGLE_CLOUD_LOCATION`, el cliente utiliza Application Default Credentials (ADC) o las credenciales JSON provistas en `GOOGLE_SERVICE_ACCOUNT_JSON`.

### Endpoints Impactados
1. `POST /api/industries`: Genera de 5 a 6 sectores industriales estratégicos adaptados a la carrera y puesto actual del usuario utilizando `gemma-4-26b-a4b-it-maas` con `responseSchema`.
2. `POST /api/roadmap`: Genera la plantilla completa de ruta de carrera (`CareerTemplate`) con bases técnicas, herramientas, áreas de especialización, certificaciones y pizarra de progresión secuencial.
