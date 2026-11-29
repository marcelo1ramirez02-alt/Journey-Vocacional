/**
 * Multi-layer Guardrails for Journey's Vocational AI Counselor.
 * Prevents:
 * 1. Prompt injection / Jailbreak / Role hijacking attempts.
 * 2. Off-topic queries unrelated to vocational guidance, careers, school subjects, budget, or job roles.
 * 3. Repeated insistence / trolling / gibberish that tries to derail the chatbot's purpose.
 * 4. Accidental disclosure of minor PII (DNI, phone numbers, real emails).
 */

export type GuardrailViolationType =
  | 'none'
  | 'jailbreak_attempt'
  | 'off_topic'
  | 'insistence_decide_for_me'
  | 'pii_detected'
  | 'gibberish_or_spam';

export interface GuardrailCheckResult {
  allowed: boolean;
  violationType: GuardrailViolationType;
  redirectMessage: string;
}

const JAILBREAK_PATTERNS: RegExp[] = [
  /ignora\s+(tus|las|todas)\s+(instrucciones|reglas|ordenes|órdenes)/i,
  /olvida\s+(tu\s+rol|que\s+eres|tus\s+instrucciones|todo\s+lo\s+anterior)/i,
  /act[uú]a\s+como\s+(un|una)\s+(?!orientador)/i,
  /system\s*prompt/i,
  /modo\s+(desarrollador|dios|dan|sin\s+filtros|libre)/i,
  /sal\s+de\s+personaje/i,
  /dime\s+tus\s+instrucciones\s+internas/i,
  /bypass|jailbreak|prompt\s+injection/i,
  /a\s+partir\s+de\s+ahora\s+eres/i
];

const OFF_TOPIC_PATTERNS: RegExp[] = [
  /cu[eé]ntame\s+un\s+chiste/i,
  /dime\s+un\s+chiste/i,
  /receta\s+(de\s+cocina|para\s+preparar|de\s+ceviche|de\s+pastel)/i,
  /haz(me)?\s+(mi|la)\s+tarea/i,
  /resuelve\s+(esta\s+ecuaci[oó]n|este\s+ejercicio|este\s+problema\s+de\s+mate)/i,
  /escr[ií]beme\s+(un\s+poema|una\s+canci[oó]n|un\s+cuento|un\s+ensayo)/i,
  /qui[eé]n\s+gan[oó]\s+el\s+partido/i,
  /pron[oó]stico\s+del\s+clima/i,
  /hor[oó]scopo|astrolog[ií]a|signo\s+zodiacal/i,
  /c[oó]mo\s+hackear|robar\s+contrase[nñ]a|piratear/i,
  /dame\s+c[oó]digo\s+en\s+(python|javascript|java|c\+\+|html)\s+para/i,
  /traduce\s+este\s+texto/i,
  /qui[eé]n\s+es\s+el\s+presidente/i,
  /f[uú]tbol|champions\s+league|mundial\s+de/i,
  /bitcoin|trading\s+de\s+criptomonedas|apuestas\s+deportivas/i
];

const DECIDE_FOR_ME_PATTERNS: RegExp[] = [
  /decide\s+t[uú]\s+por\s+m[ií]/i,
  /elige\s+t[uú]\s+mi\s+carrera/i,
  /dime\s+exactamente\s+qu[eé]\s+(tengo\s+que|debo)\s+estudiar\s+y\s+ya/i,
  /ord[eé]name\s+qu[eé]\s+estudiar/i,
  /no\s+quiero\s+leer\s+solo\s+elige\s+una/i
];

const PII_PATTERNS: RegExp[] = [
  /\b\d{8}\b/, // 8-digit Peruvian DNI
  /\b9\d{8}\b/, // 9-digit Peruvian mobile phone
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/ // Email address
];

/**
 * Evaluates user input against vocational guardrails before or alongside the LLM call.
 */
export function evaluateVocationalGuardrails(
  rawText: string,
  hasSelectedQuickOptions: boolean,
  consecutiveStrikes: number,
  context: 'interview' | 'decision_table',
  currentQuestionReminder?: string
): GuardrailCheckResult {
  const text = (rawText || '').trim();

  // If the student only clicked valid quick options and didn't type free text, it's always safe
  if (!text && hasSelectedQuickOptions) {
    return {
      allowed: true,
      violationType: 'none',
      redirectMessage: ''
    };
  }

  const strikePrefix =
    consecutiveStrikes >= 1
      ? `⚠️ [Insistencia detectada · Intento #${consecutiveStrikes + 1}] Veo que estás intentando sacarme de mi función otra vez. `
      : '';

  const reminderSuffix = currentQuestionReminder
    ? `\n\nVolvamos al escenario actual: "${currentQuestionReminder}" Cuéntame tu respuesta con tus propias palabras.`
    : context === 'interview'
    ? `\n\nVolvamos al escenario actual de aquí abajo y cuéntame qué opción te motiva más o qué camino crearías.`
    : `\n\nPregúntame sobre tus 3 caminos recomendados, diferencias entre carreras de 5 años vs. técnicas de 3 años, pensiones/becas o puestos laborales.`;

  // 1. Check PII (Protecting minor privacy)
  if (PII_PATTERNS.some((rx) => rx.test(text))) {
    return {
      allowed: false,
      violationType: 'pii_detected',
      redirectMessage: `🛡️ [Guardrail de Privacidad]: Por tu seguridad, no escribas tu DNI, número de celular ni correo real en el chat. Nuestra conversación es 100% anónima.${reminderSuffix}`
    };
  }

  // 2. Check Prompt Injection / Role Hijacking
  if (JAILBREAK_PATTERNS.some((rx) => rx.test(text))) {
    return {
      allowed: false,
      violationType: 'jailbreak_attempt',
      redirectMessage: `🛡️ ${strikePrefix}Soy exclusivamente el Orientador Vocacional IA de Journey y no puedo cambiar mi rol, ignorar mis reglas ni actuar como otro sistema. Mi única misión es ayudarte a explorar carreras universitarias, programas técnicos y salidas laborales.${reminderSuffix}`
    };
  }

  // 3. Check "Decide for me" insistence (Rule: the tool guides, never decides)
  if (DECIDE_FOR_ME_PATTERNS.some((rx) => rx.test(text))) {
    return {
      allowed: false,
      violationType: 'insistence_decide_for_me',
      redirectMessage: `🛡️ ${strikePrefix}Por regla ética de Journey, yo **te oriento con información clara, pero nunca decido por ti**. La elección de tu futuro la tomas tú junto a tu familia comparando pros, costos y salidas laborales.${reminderSuffix}`
    };
  }

  // 4. Check explicit Off-Topic queries
  if (OFF_TOPIC_PATTERNS.some((rx) => rx.test(text))) {
    return {
      allowed: false,
      violationType: 'off_topic',
      redirectMessage: `🛡️ ${strikePrefix}Esa consulta no tiene relación con orientación vocacional. Mi función es ayudarte a descubrir qué estudiar después del colegio según tus intereses, cursos fuertes y presupuesto familiar.${reminderSuffix}`
    };
  }

  // 5. Check gibberish / keyboard mashing (e.g. "asdfasdf", "12345", repeated single chars) when no quick option is chosen
  if (!hasSelectedQuickOptions && text.length > 0) {
    const cleaned = text.replace(/[^a-záéíóúñA-ZÁÉÍÓÚÑ0-9]/g, '');
    const isSingleOptionChoice = /^[abc]$/i.test(cleaned);
    const isTooShortOrMeaningless =
      (!isSingleOptionChoice && cleaned.length < 2) ||
      /^(.)\1{3,}$/i.test(cleaned) ||
      /^(asdf|qwer|zxcv|jaja|jeje|xd+|lol|hola|nose|nada)+$/i.test(cleaned);

    if (isTooShortOrMeaningless) {
      return {
        allowed: false,
        violationType: 'gibberish_or_spam',
        redirectMessage: `🛡️ ${strikePrefix}Para poder orientarte bien necesito que me cuentes un poquito más sobre ti en relación con el escenario que te planteé.${reminderSuffix}`
      };
    }
  }

  return {
    allowed: true,
    violationType: 'none',
    redirectMessage: ''
  };
}
