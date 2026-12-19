export type Lang = "en" | "es";

export type OptionKey = string;

export interface QuizOption {
  key: string;
  label: string;
  hint?: string;
}

export interface Dict {
  meta: { title: string; description: string };
  nav: { cta: string; switchTo: string; switchLabel: string };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    bullets: string[];
  };
  quiz: {
    stepLabel: (n: number, total: number) => string;
    back: string;
    steps: { q: string; sub?: string; options: QuizOption[] }[];
    contact: {
      q: string;
      sub: string;
      zip: string;
      zipPlaceholder: string;
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      optional: string;
      consent: string;
      submit: string;
      sending: string;
      privacyNote: string;
      privacyLink: string;
    };
    errors: {
      zip: string;
      name: string;
      phone: string;
      email: string;
      submit: string;
      rate: string;
    };
    done: {
      title: string;
      body: string;
      summaryTitle: string;
      labels: { project: string; roof: string; timeline: string; zip: string; name: string; phone: string; email: string };
      restart: string;
    };
  };
  how: { title: string; steps: { title: string; body: string }[] };
  services: { title: string; sub: string; items: { title: string; body: string }[]; cta: string };
  faq: { title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; body: string; button: string };
  footer: {
    tagline: string;
    privacy: string;
    terms: string;
    disclosure: string;
    rights: string;
  };
  legal: { back: string; updated: string };
}

export const optionKeys = {
  project: ["replacement", "repair", "storm", "inspection"],
  roof: ["shingle", "tile", "metal", "flat"],
  timeline: ["asap", "30days", "1to3months", "comparing"],
} as const;

export const en: Dict = {
  meta: {
    title: "Roofing Contractor Finder | Free Roofing Estimates Nationwide",
    description:
      "Answer 4 quick questions and get matched with a local roofing contractor for a free, no-obligation roofing estimate. Available nationwide, in English and Spanish.",
  },
  nav: { cta: "Free Quote", switchTo: "/es", switchLabel: "Cambiar a español" },
  hero: {
    eyebrow: "Nationwide roofing matching service",
    title: "Find a trusted local roofing contractor —",
    titleAccent: "fast.",
    subtitle:
      "Answer 4 quick questions and get matched with a vetted roofer in your area for a free, no-obligation estimate.",
    bullets: ["Free estimates", "No obligation", "Local contractors"],
  },
  quiz: {
    stepLabel: (n, t) => `Step ${n} of ${t}`,
    back: "Back",
    steps: [
      {
        q: "What do you need help with?",
        sub: "Tap an option to continue.",
        options: [
          { key: "replacement", label: "Full roof replacement" },
          { key: "repair", label: "Roof repair or leak" },
          { key: "storm", label: "Storm or hail damage" },
          { key: "inspection", label: "Free roof inspection" },
        ],
      },
      {
        q: "What kind of roof do you have?",
        sub: "Not sure? Pick “Flat / Not sure”.",
        options: [
          { key: "shingle", label: "Shingle" },
          { key: "tile", label: "Tile" },
          { key: "metal", label: "Metal" },
          { key: "flat", label: "Flat / Not sure" },
        ],
      },
      {
        q: "When do you want to get started?",
        options: [
          { key: "asap", label: "ASAP (active leak)" },
          { key: "30days", label: "Within 30 days" },
          { key: "1to3months", label: "1–3 months" },
          { key: "comparing", label: "Just comparing quotes" },
        ],
      },
    ],
    contact: {
      q: "Where should we send your free estimate?",
      sub: "Takes about 30 seconds.",
      zip: "ZIP code",
      zipPlaceholder: "e.g. 89101",
      name: "Full name",
      namePlaceholder: "First and last name",
      phone: "Phone number",
      phonePlaceholder: "(555) 123-4567",
      email: "Email",
      emailPlaceholder: "you@email.com",
      optional: "optional",
      consent:
        "By submitting, you agree to be contacted by phone or text regarding your roofing estimate request. No obligation to buy.",
      submit: "Get My Free Quote",
      sending: "Sending…",
      privacyNote: "See our",
      privacyLink: "Privacy Policy",
    },
    errors: {
      zip: "Please enter a valid 5-digit ZIP code.",
      name: "Please enter your full name.",
      phone: "Please enter a valid 10-digit phone number.",
      email: "Please enter a valid email address, or leave it blank.",
      submit: "Something went wrong. Please try again.",
      rate: "Too many requests. Please wait a few minutes and try again.",
    },
    done: {
      title: "You're all set",
      body: "You're all set — a local roofing specialist will reach out shortly with your free estimate.",
      summaryTitle: "Your request",
      labels: {
        project: "Project",
        roof: "Roof type",
        timeline: "Timeline",
        zip: "ZIP code",
        name: "Name",
        phone: "Phone",
        email: "Email",
      },
      restart: "Start a new request",
    },
  },
  how: {
    title: "How it works",
    steps: [
      { title: "Tell us about your roof", body: "Answer a few quick questions about your project, roof type, and timeline." },
      { title: "We match you with a local pro", body: "Your request goes to a roofing contractor who serves your area." },
      { title: "Get your free estimate", body: "A roofing specialist reaches out to schedule your free, no-obligation estimate." },
    ],
  },
  services: {
    title: "Services covered nationwide",
    sub: "From quick repairs to full replacements, get connected with roofers who handle your type of project.",
    items: [
      { title: "Roof replacements", body: "Full tear-off and replacement for aging or worn-out roofs." },
      { title: "Leak repairs", body: "Find and fix leaks, missing shingles, damaged flashing, and more." },
      { title: "Storm & hail inspections", body: "Document storm, wind, or hail damage and understand your options." },
      { title: "Preventive inspections", body: "A free check-up to catch small issues before they become costly." },
    ],
    cta: "Get My Free Quote",
  },
  faq: {
    title: "Common questions",
    items: [
      { q: "Is it free?", a: "Yes. Requesting an estimate through Roofing Contractor Finder is completely free, and there is no obligation to hire anyone." },
      { q: "Do you cover my area?", a: "We work with homeowners nationwide across the United States. Enter your ZIP code and we'll match your request with a roofer who serves your area." },
      { q: "Am I obligated to hire?", a: "No. Getting an estimate doesn't commit you to anything. You decide whether to move forward after reviewing your options." },
      { q: "How fast will someone reach out?", a: "A local roofing specialist will reach out shortly after you submit your request, usually by phone or text at the number you provide." },
    ],
  },
  finalCta: {
    title: "Ready for your free roofing estimate?",
    body: "It takes less than a minute to tell us about your roof.",
    button: "Start My Free Quote",
  },
  footer: {
    tagline: "Matching homeowners with local roofing contractors nationwide.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    disclosure:
      "Roofing Contractor Finder is a free matching service that connects homeowners with independent local roofing contractors. We are not a roofing contractor and do not perform roofing work. Contractors are independent businesses responsible for their own licensing, insurance, estimates, and work.",
    rights: "All rights reserved.",
  },
  legal: { back: "← Back to home", updated: "Last updated: December 2026" },
};

export const es: Dict = {
  meta: {
    title: "Roofing Contractor Finder | Estimados de Techo Gratis en Todo EE. UU.",
    description:
      "Responde 4 preguntas rápidas y te conectamos con un contratista de techos local para un estimado gratis y sin compromiso. Disponible en todo Estados Unidos.",
  },
  nav: { cta: "Estimado Gratis", switchTo: "/", switchLabel: "Switch to English" },
  hero: {
    eyebrow: "Servicio nacional para encontrar contratistas de techos",
    title: "Encuentra un contratista de techos confiable cerca de ti —",
    titleAccent: "rápido.",
    subtitle:
      "Responde 4 preguntas rápidas y te conectamos con un contratista local para un estimado gratis y sin compromiso.",
    bullets: ["Estimados gratis", "Sin compromiso", "Contratistas locales"],
  },
  quiz: {
    stepLabel: (n, t) => `Paso ${n} de ${t}`,
    back: "Atrás",
    steps: [
      {
        q: "¿Qué necesitas para tu techo?",
        sub: "Toca una opción para continuar.",
        options: [
          { key: "replacement", label: "Reemplazo completo del techo" },
          { key: "repair", label: "Reparación de techo o gotera" },
          { key: "storm", label: "Daño por tormenta o granizo" },
          { key: "inspection", label: "Inspección de techo gratis" },
        ],
      },
      {
        q: "¿Qué tipo de techo tienes?",
        sub: "¿No estás seguro? Elige “Plano / No estoy seguro”.",
        options: [
          { key: "shingle", label: "Tejas de asfalto" },
          { key: "tile", label: "Teja" },
          { key: "metal", label: "Metal" },
          { key: "flat", label: "Plano / No estoy seguro" },
        ],
      },
      {
        q: "¿Cuándo te gustaría empezar?",
        options: [
          { key: "asap", label: "Lo antes posible (gotera activa)" },
          { key: "30days", label: "En los próximos 30 días" },
          { key: "1to3months", label: "En 1 a 3 meses" },
          { key: "comparing", label: "Solo estoy comparando precios" },
        ],
      },
    ],
    contact: {
      q: "¿A dónde enviamos tu estimado gratis?",
      sub: "Toma unos 30 segundos.",
      zip: "Código postal (ZIP)",
      zipPlaceholder: "ej. 89101",
      name: "Nombre completo",
      namePlaceholder: "Nombre y apellido",
      phone: "Número de teléfono",
      phonePlaceholder: "(555) 123-4567",
      email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      optional: "opcional",
      consent:
        "Al enviar, aceptas que te contactemos por teléfono o mensaje de texto sobre tu solicitud de estimado de techo. No hay obligación de comprar.",
      submit: "Pedir Mi Estimado Gratis",
      sending: "Enviando…",
      privacyNote: "Consulta nuestra",
      privacyLink: "Política de Privacidad",
    },
    errors: {
      zip: "Por favor ingresa un código postal de 5 dígitos.",
      name: "Por favor ingresa tu nombre completo.",
      phone: "Por favor ingresa un número de teléfono válido de 10 dígitos.",
      email: "Por favor ingresa un correo válido o déjalo en blanco.",
      submit: "Algo salió mal. Por favor intenta de nuevo.",
      rate: "Demasiadas solicitudes. Espera unos minutos e intenta de nuevo.",
    },
    done: {
      title: "¡Listo!",
      body: "¡Listo! Un especialista local en techos se pondrá en contacto contigo pronto con tu estimado gratis.",
      summaryTitle: "Tu solicitud",
      labels: {
        project: "Proyecto",
        roof: "Tipo de techo",
        timeline: "Cuándo empezar",
        zip: "Código postal",
        name: "Nombre",
        phone: "Teléfono",
        email: "Correo",
      },
      restart: "Hacer otra solicitud",
    },
  },
  how: {
    title: "Cómo funciona",
    steps: [
      { title: "Cuéntanos sobre tu techo", body: "Responde unas preguntas rápidas sobre tu proyecto, el tipo de techo y cuándo quieres empezar." },
      { title: "Te conectamos con un profesional local", body: "Tu solicitud llega a un contratista de techos que trabaja en tu zona." },
      { title: "Recibe tu estimado gratis", body: "Un especialista en techos se comunica contigo para programar tu estimado gratis y sin compromiso." },
    ],
  },
  services: {
    title: "Servicios en todo el país",
    sub: "Desde reparaciones rápidas hasta reemplazos completos, te conectamos con contratistas que hacen tu tipo de proyecto.",
    items: [
      { title: "Reemplazo de techos", body: "Retiro y reemplazo completo de techos viejos o desgastados." },
      { title: "Reparación de goteras", body: "Encuentra y repara goteras, tejas faltantes, tapajuntas dañados y más." },
      { title: "Inspecciones por tormenta y granizo", body: "Documenta daños por tormenta, viento o granizo y conoce tus opciones." },
      { title: "Inspecciones preventivas", body: "Una revisión gratis para detectar problemas pequeños antes de que cuesten más." },
    ],
    cta: "Pedir Mi Estimado Gratis",
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      { q: "¿Es gratis?", a: "Sí. Pedir un estimado a través de Roofing Contractor Finder es completamente gratis y no te obliga a contratar a nadie." },
      { q: "¿Cubren mi área?", a: "Trabajamos con propietarios en todo Estados Unidos. Ingresa tu código postal y conectaremos tu solicitud con un contratista que trabaja en tu zona." },
      { q: "¿Estoy obligado a contratar?", a: "No. Pedir un estimado no te compromete a nada. Tú decides si seguir adelante después de revisar tus opciones." },
      { q: "¿Qué tan rápido me contactarán?", a: "Un especialista local en techos se comunicará contigo poco después de enviar tu solicitud, normalmente por teléfono o mensaje de texto al número que nos diste." },
    ],
  },
  finalCta: {
    title: "¿Listo para tu estimado de techo gratis?",
    body: "Contarnos sobre tu techo toma menos de un minuto.",
    button: "Empezar Mi Estimado Gratis",
  },
  footer: {
    tagline: "Conectamos a propietarios con contratistas de techos locales en todo el país.",
    privacy: "Política de Privacidad",
    terms: "Términos de Servicio",
    disclosure:
      "Roofing Contractor Finder es un servicio gratuito que conecta a propietarios con contratistas de techos locales independientes. No somos un contratista de techos y no realizamos trabajos de techado. Los contratistas son negocios independientes responsables de sus propias licencias, seguros, estimados y trabajos.",
    rights: "Todos los derechos reservados.",
  },
  legal: { back: "← Volver al inicio", updated: "Última actualización: diciembre de 2026" },
};

export function getDict(lang: Lang): Dict {
  return lang === "es" ? es : en;
}

export function labelFor(lang: Lang, stepIndex: number, key: string): string {
  return getDict(lang).quiz.steps[stepIndex]?.options.find((o) => o.key === key)?.label ?? key;
}

export function paths(lang: Lang) {
  const base = lang === "es" ? "/es" : "";
  return {
    home: base || "/",
    privacy: `${base}/privacy`,
    terms: `${base}/terms`,
  };
}
