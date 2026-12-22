import type { Lang } from "./i18n";

export type ServiceKey = "replacement" | "repair" | "storm" | "inspection" | "shingle" | "tile" | "metal" | "flat";

export interface SearchCopy {
  nav: { roofTypes: string; how: string; faq: string; menu: string; close: string };
  hero: {
    title: string;
    lede: string;
    photoAlt: string;
    caption: string;
  };
  search: {
    legend: string;
    service: string;
    servicePlaceholder: string;
    zip: string;
    zipPlaceholder: string;
    submit: string;
    zipError: string;
    chipsLabel: string;
    chips: { key: ServiceKey; label: string }[];
    note: string;
  };
  services: Record<ServiceKey, string>;
  match: {
    title: string;
    yourSearch: string;
    selected: string;
    change: string;
    stepOf: (n: number, total: number) => string;
    needService: string;
    projectQ: string;
    projectOptions: { key: ServiceKey; label: string }[];
    roofQ: string;
    roofHint: string;
    roofOptions: { key: string; label: string; desc: string }[];
    timeQ: string;
    timeOptions: { key: string; label: string }[];
    contactQ: string;
    contactHint: string;
    name: string;
    phone: string;
    email: string;
    optional: string;
    zip: string;
    consent: string;
    privacyNote: string;
    privacyLink: string;
    submit: string;
    sending: string;
    back: string;
    errors: { zip: string; name: string; phone: string; email: string; submit: string; rate: string };
    doneTitle: string;
    doneBody: string;
    summaryTitle: string;
    labels: { project: string; roof: string; timeline: string; zip: string; name: string; phone: string; email: string };
    notSpecified: string;
    restart: string;
  };
  browse: {
    title: string;
    lede: string;
    items: { key: ServiceKey; title: string; body: string }[];
    action: string;
  };
  how: { title: string; lede: string; steps: { title: string; body: string }[] };
  guide: {
    title: string;
    lede: string;
    photoAlt: string;
    items: { title: string; body: string }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { explore: string; languages: string };
}

export const searchEn: SearchCopy = {
  nav: { roofTypes: "Roof types", how: "How it works", faq: "FAQ", menu: "Menu", close: "Close" },
  hero: {
    title: "Find a roofing contractor near you",
    lede: "Tell us what your roof needs and your ZIP code. We'll match your request with a local roofing contractor for a free estimate.",
    photoAlt: "Two-story suburban home with a newly installed dark architectural shingle roof",
    caption: "Architectural shingle roof, recently replaced",
  },
  search: {
    legend: "Search for a roofing contractor",
    service: "What do you need?",
    servicePlaceholder: "Choose a service",
    zip: "ZIP code",
    zipPlaceholder: "e.g. 89101",
    submit: "Find Roofers",
    zipError: "Enter a 5-digit ZIP code.",
    chipsLabel: "Popular searches",
    chips: [
      { key: "replacement", label: "Full roof replacement" },
      { key: "repair", label: "Leak & repair" },
      { key: "storm", label: "Storm / hail damage" },
      { key: "inspection", label: "Free inspection" },
    ],
    note: "Free to use. No obligation to hire.",
  },
  services: {
    replacement: "Full roof replacement",
    repair: "Leak & repair",
    storm: "Storm / hail damage",
    inspection: "Free inspection",
    shingle: "Asphalt shingle roofs",
    tile: "Tile roofs",
    metal: "Metal roofs",
    flat: "Flat & low-slope roofs",
  },
  match: {
    title: "Get matched with a local roofer",
    yourSearch: "Your search",
    selected: "Selected",
    change: "Change",
    stepOf: (n, t) => `Step ${n} of ${t}`,
    needService: "First, what do you need help with?",
    projectQ: "What do you need help with?",
    projectOptions: [
      { key: "replacement", label: "Full roof replacement" },
      { key: "repair", label: "Leak & repair" },
      { key: "storm", label: "Storm / hail damage" },
      { key: "inspection", label: "Free inspection" },
    ],
    roofQ: "What kind of roof do you have?",
    roofHint: "Not sure? Choose “Flat / Not sure”.",
    roofOptions: [
      { key: "shingle", label: "Shingle", desc: "Asphalt or architectural shingles" },
      { key: "tile", label: "Tile", desc: "Clay or concrete tile" },
      { key: "metal", label: "Metal", desc: "Standing seam or metal panels" },
      { key: "flat", label: "Flat / Not sure", desc: "Low-slope roof, or you don't know" },
    ],
    timeQ: "When do you want the work done?",
    timeOptions: [
      { key: "asap", label: "ASAP / active leak" },
      { key: "30days", label: "Within 30 days" },
      { key: "1to3months", label: "1–3 months" },
      { key: "comparing", label: "Just comparing quotes" },
    ],
    contactQ: "Where should the estimate be sent?",
    contactHint: "A roofing contractor serving your ZIP code will use these details to reach you.",
    name: "Full name",
    phone: "Phone number",
    email: "Email",
    optional: "optional",
    zip: "ZIP code",
    consent:
      "By submitting, you agree to be contacted by phone or text regarding your roofing estimate request. No obligation to buy.",
    privacyNote: "See our",
    privacyLink: "Privacy Policy",
    submit: "Get Matched Free",
    sending: "Sending…",
    back: "Back",
    errors: {
      zip: "Please enter a valid 5-digit ZIP code.",
      name: "Please enter your full name.",
      phone: "Please enter a valid 10-digit phone number.",
      email: "Please enter a valid email address, or leave it blank.",
      submit: "Something went wrong. Please try again.",
      rate: "Too many requests. Please wait a few minutes and try again.",
    },
    doneTitle: "Request received",
    doneBody: "A local roofing specialist will reach out shortly with your free estimate.",
    summaryTitle: "Your request",
    labels: { project: "Service", roof: "Roof type", timeline: "Timeline", zip: "ZIP code", name: "Name", phone: "Phone", email: "Email" },
    notSpecified: "Not specified",
    restart: "Start a new search",
  },
  browse: {
    title: "Browse by roof type or project",
    lede: "Pick the option closest to your situation to start a search.",
    items: [
      { key: "shingle", title: "Asphalt shingle roofs", body: "The most common residential roof in the U.S." },
      { key: "tile", title: "Tile roofs", body: "Clay and concrete tile, common in the Southwest, Florida, and California." },
      { key: "metal", title: "Metal roofs", body: "Standing seam and metal panel roofs for homes and outbuildings." },
      { key: "flat", title: "Flat & low-slope roofs", body: "Membrane and built-up roofs on flat sections, additions, and garages." },
      { key: "storm", title: "Storm & hail damage", body: "Missing shingles, dents, and leaks after wind, hail, or heavy rain." },
      { key: "repair", title: "Leak repair", body: "Active leaks, damaged flashing, and worn spots that need fixing." },
    ],
    action: "Search",
  },
  how: {
    title: "How matching works",
    lede: "Three short steps between your search and a free estimate.",
    steps: [
      { title: "Search by service and ZIP code", body: "Choose what your roof needs and enter your ZIP code so the request goes to the right area." },
      { title: "Add a few details about your roof", body: "Tell us the roof type and when you want the work done. It takes about a minute." },
      { title: "A local roofer contacts you", body: "Your request is sent to a roofing contractor serving your area, who reaches out to schedule a free estimate." },
    ],
  },
  guide: {
    title: "What to ask before you hire a roofer",
    lede: "A few questions worth asking any contractor before you sign.",
    photoAlt: "Close-up of dark architectural shingles along a roof edge with a metal drip edge and gutter",
    items: [
      { title: "Are you licensed and insured in my state?", body: "Ask for the license number and proof of liability insurance, and verify them with your state licensing board." },
      { title: "What exactly is included in the estimate?", body: "Ask for a written estimate that lists tear-off, underlayment, flashing, disposal, and cleanup, not just a total." },
      { title: "What materials and warranty do you use?", body: "Ask which manufacturer and product line will be installed, and what the manufacturer and workmanship warranties cover." },
      { title: "Who will be on site, and for how long?", body: "Ask whether the crew is employed or subcontracted, who supervises the job, and how long the work should take." },
      { title: "How do you handle permits and inspections?", body: "Ask who pulls the permit and whether the finished roof will be inspected." },
      { title: "What is the payment schedule?", body: "Be cautious of requests for full payment up front. Ask what is due at each stage of the job." },
    ],
  },
  faq: {
    title: "Common homeowner questions",
    items: [
      { q: "Is it free to use Roofing Contractor Finder?", a: "Yes. Searching and requesting an estimate is free, and you're never obligated to hire anyone." },
      { q: "Do you cover my area?", a: "We work with homeowners across the United States. Enter your ZIP code and your request is matched with a roofing contractor who serves your area." },
      { q: "Am I obligated to hire the contractor?", a: "No. Getting an estimate doesn't commit you to anything. You decide whether to move forward after comparing your options." },
      { q: "How fast will someone reach out?", a: "A local roofing specialist will reach out shortly after you submit your request, usually by phone or text at the number you provide." },
      { q: "What if I don't know what kind of roof I have?", a: "Choose “Flat / Not sure”. The contractor can identify the roof type during the inspection." },
    ],
  },
  footer: { explore: "Explore", languages: "Español" },
};

export const searchEs: SearchCopy = {
  nav: { roofTypes: "Tipos de techo", how: "Cómo funciona", faq: "Preguntas", menu: "Menú", close: "Cerrar" },
  hero: {
    title: "Encuentra un contratista de techos cerca de ti",
    lede: "Dinos qué necesita tu techo y tu código postal. Conectaremos tu solicitud con un contratista de techos local para un estimado gratis.",
    photoAlt: "Casa suburbana de dos pisos con un techo nuevo de tejas arquitectónicas oscuras",
    caption: "Techo de tejas arquitectónicas, reemplazado recientemente",
  },
  search: {
    legend: "Buscar un contratista de techos",
    service: "¿Qué necesitas?",
    servicePlaceholder: "Elige un servicio",
    zip: "Código postal",
    zipPlaceholder: "ej. 89101",
    submit: "Buscar Contratistas",
    zipError: "Ingresa un código postal de 5 dígitos.",
    chipsLabel: "Búsquedas populares",
    chips: [
      { key: "replacement", label: "Reemplazo completo" },
      { key: "repair", label: "Goteras y reparaciones" },
      { key: "storm", label: "Daño por tormenta / granizo" },
      { key: "inspection", label: "Inspección gratis" },
    ],
    note: "Gratis. Sin obligación de contratar.",
  },
  services: {
    replacement: "Reemplazo completo del techo",
    repair: "Goteras y reparaciones",
    storm: "Daño por tormenta / granizo",
    inspection: "Inspección gratis",
    shingle: "Techos de tejas de asfalto",
    tile: "Techos de teja",
    metal: "Techos de metal",
    flat: "Techos planos y de poca pendiente",
  },
  match: {
    title: "Conéctate con un contratista local",
    yourSearch: "Tu búsqueda",
    selected: "Seleccionado",
    change: "Cambiar",
    stepOf: (n, t) => `Paso ${n} de ${t}`,
    needService: "Primero, ¿qué necesitas para tu techo?",
    projectQ: "¿Qué necesitas para tu techo?",
    projectOptions: [
      { key: "replacement", label: "Reemplazo completo del techo" },
      { key: "repair", label: "Goteras y reparaciones" },
      { key: "storm", label: "Daño por tormenta / granizo" },
      { key: "inspection", label: "Inspección gratis" },
    ],
    roofQ: "¿Qué tipo de techo tienes?",
    roofHint: "¿No estás seguro? Elige “Plano / No estoy seguro”.",
    roofOptions: [
      { key: "shingle", label: "Tejas de asfalto", desc: "Tejas de asfalto o arquitectónicas" },
      { key: "tile", label: "Teja", desc: "Teja de barro o de concreto" },
      { key: "metal", label: "Metal", desc: "Junta alzada o paneles de metal" },
      { key: "flat", label: "Plano / No estoy seguro", desc: "Techo de poca pendiente, o no lo sabes" },
    ],
    timeQ: "¿Cuándo quieres que se haga el trabajo?",
    timeOptions: [
      { key: "asap", label: "Lo antes posible / gotera activa" },
      { key: "30days", label: "En los próximos 30 días" },
      { key: "1to3months", label: "En 1 a 3 meses" },
      { key: "comparing", label: "Solo estoy comparando precios" },
    ],
    contactQ: "¿A dónde enviamos el estimado?",
    contactHint: "Un contratista de techos que trabaja en tu código postal usará estos datos para comunicarse contigo.",
    name: "Nombre completo",
    phone: "Número de teléfono",
    email: "Correo electrónico",
    optional: "opcional",
    zip: "Código postal",
    consent:
      "Al enviar, aceptas que te contactemos por teléfono o mensaje de texto sobre tu solicitud de estimado de techo. No hay obligación de comprar.",
    privacyNote: "Consulta nuestra",
    privacyLink: "Política de Privacidad",
    submit: "Solicitar Estimado Gratis",
    sending: "Enviando…",
    back: "Atrás",
    errors: {
      zip: "Por favor ingresa un código postal de 5 dígitos.",
      name: "Por favor ingresa tu nombre completo.",
      phone: "Por favor ingresa un número de teléfono válido de 10 dígitos.",
      email: "Por favor ingresa un correo válido o déjalo en blanco.",
      submit: "Algo salió mal. Por favor intenta de nuevo.",
      rate: "Demasiadas solicitudes. Espera unos minutos e intenta de nuevo.",
    },
    doneTitle: "Solicitud recibida",
    doneBody: "Un especialista local en techos se pondrá en contacto contigo pronto con tu estimado gratis.",
    summaryTitle: "Tu solicitud",
    labels: { project: "Servicio", roof: "Tipo de techo", timeline: "Cuándo empezar", zip: "Código postal", name: "Nombre", phone: "Teléfono", email: "Correo" },
    notSpecified: "No especificado",
    restart: "Hacer otra búsqueda",
  },
  browse: {
    title: "Busca por tipo de techo o proyecto",
    lede: "Elige la opción más cercana a tu situación para empezar una búsqueda.",
    items: [
      { key: "shingle", title: "Techos de tejas de asfalto", body: "Tejas de asfalto y arquitectónicas, el techo residencial más común en EE. UU." },
      { key: "tile", title: "Techos de teja", body: "Teja de barro y de concreto, común en el suroeste, Florida y California." },
      { key: "metal", title: "Techos de metal", body: "Techos de junta alzada y paneles de metal para casas y otras construcciones." },
      { key: "flat", title: "Techos planos y de poca pendiente", body: "Techos de membrana en secciones planas, ampliaciones y garajes." },
      { key: "storm", title: "Daño por tormenta y granizo", body: "Tejas faltantes, abolladuras y goteras después de viento, granizo o lluvia fuerte." },
      { key: "repair", title: "Reparación de goteras", body: "Goteras activas, tapajuntas dañados y zonas desgastadas que necesitan arreglo." },
    ],
    action: "Buscar",
  },
  how: {
    title: "Cómo funciona",
    lede: "Tres pasos cortos entre tu búsqueda y un estimado gratis.",
    steps: [
      { title: "Busca por servicio y código postal", body: "Elige lo que necesita tu techo e ingresa tu código postal para que la solicitud llegue a la zona correcta." },
      { title: "Agrega unos detalles sobre tu techo", body: "Dinos el tipo de techo y cuándo quieres que se haga el trabajo. Toma alrededor de un minuto." },
      { title: "Un contratista local te contacta", body: "Tu solicitud se envía a un contratista de techos que trabaja en tu zona, quien se comunica contigo para programar un estimado gratis." },
    ],
  },
  guide: {
    title: "Qué preguntar antes de contratar a un techador",
    lede: "Algunas preguntas que vale la pena hacerle a cualquier contratista antes de firmar.",
    photoAlt: "Primer plano de tejas arquitectónicas oscuras en el borde de un techo con gotero de metal y canaleta",
    items: [
      { title: "¿Tiene licencia y seguro en mi estado?", body: "Pide el número de licencia y prueba de seguro de responsabilidad civil, y verifícalos con la junta de licencias de tu estado." },
      { title: "¿Qué incluye exactamente el estimado?", body: "Pide un estimado por escrito que detalle el retiro del techo viejo, la base, los tapajuntas, el desecho y la limpieza, no solo un total." },
      { title: "¿Qué materiales y garantía usan?", body: "Pregunta qué fabricante y línea de producto instalarán, y qué cubren las garantías del fabricante y de la mano de obra." },
      { title: "¿Quién estará en la obra y por cuánto tiempo?", body: "Pregunta si el equipo es propio o subcontratado, quién supervisa el trabajo y cuánto debería durar." },
      { title: "¿Cómo manejan los permisos y las inspecciones?", body: "Pregunta quién tramita el permiso y si el techo terminado será inspeccionado." },
      { title: "¿Cuál es el calendario de pagos?", body: "Ten cuidado si piden el pago completo por adelantado. Pregunta qué se paga en cada etapa del trabajo." },
    ],
  },
  faq: {
    title: "Preguntas frecuentes de propietarios",
    items: [
      { q: "¿Es gratis usar Roofing Contractor Finder?", a: "Sí. Buscar y pedir un estimado es gratis, y nunca estás obligado a contratar a nadie." },
      { q: "¿Cubren mi área?", a: "Trabajamos con propietarios en todo Estados Unidos. Ingresa tu código postal y tu solicitud se conecta con un contratista de techos que trabaja en tu zona." },
      { q: "¿Estoy obligado a contratar al contratista?", a: "No. Pedir un estimado no te compromete a nada. Tú decides si seguir adelante después de comparar tus opciones." },
      { q: "¿Qué tan rápido me contactarán?", a: "Un especialista local en techos se comunicará contigo poco después de enviar tu solicitud, normalmente por teléfono o mensaje de texto al número que nos diste." },
      { q: "¿Qué hago si no sé qué tipo de techo tengo?", a: "Elige “Plano / No estoy seguro”. El contratista puede identificar el tipo de techo durante la inspección." },
    ],
  },
  footer: { explore: "Explorar", languages: "English" },
};

export function getSearchCopy(lang: Lang): SearchCopy {
  return lang === "es" ? searchEs : searchEn;
}

/** Maps a browse/search service to the lead's project type and, for material searches, a roof type. */
export function serviceToLead(key: ServiceKey | ""): { project?: string; roof?: string } {
  switch (key) {
    case "replacement":
    case "repair":
    case "storm":
    case "inspection":
      return { project: key };
    case "shingle":
    case "tile":
    case "metal":
    case "flat":
      return { roof: key };
    default:
      return {};
  }
}
