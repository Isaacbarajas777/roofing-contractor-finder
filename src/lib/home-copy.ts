import type { Lang } from "./i18n";

export type ProjectKey = "replacement" | "repair" | "storm" | "inspection";
export type RoofKey = "shingle" | "tile" | "metal" | "flat" | "unsure";
export type TimeKey = "asap" | "30days" | "1to3months" | "comparing";
export type ServiceRowKey = "replacement" | "storm" | "shingle" | "tile" | "metal" | "flat";

export interface HomeCopy {
  eyebrow: string;
  headline: [string, string, string]; // "A better roof," / italic "matched to" / "a local craftsman."
  lede: string;
  photoAlt: string;
  trust: [string, string, string];
  stepOf: (n: number, total: number) => string;
  back: string;
  step1: { q: string; options: { key: ProjectKey; label: string; desc: string; img: string }[] };
  step2: { q: string; options: { key: RoofKey; label: string; img: string; alt: string }[]; unsure: string };
  step3: { q: string; options: { key: TimeKey; label: string }[] };
  step4: {
    q: string;
    text: string;
    firstName: string;
    mobile: string;
    zip: string;
    submit: string;
    sending: string;
  };
  errors: { firstName: string; phone: string; zip: string; submit: string; rate: string };
  done: { title: (name: string) => string; text: (phone: string) => string; answers: string; restart: string };
  labels: { project: string; roof: string; timeline: string; name: string; phone: string; zip: string };
  notAnswered: string;
  services: {
    eyebrow: string;
    title: string;
    lede: string;
    rows: { n: string; key: ServiceRowKey; title: string; body: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    photoAlt: string;
    steps: { n: string; title: string; body: string }[];
    cta: string;
  };
  nav: { services: string; faq: string; otherLang: string };
}

export const homeEn: HomeCopy = {
  eyebrow: "Roof replacement & repair",
  headline: ["A better roof,", "matched to", "a local craftsman."],
  lede: "Tell us about your home and we'll connect you with a roofing contractor in your area for a free, no-obligation estimate.",
  photoAlt: "Modern home with a steep dark roof, cedar accents, and tall windows at golden hour",
  trust: ["100% free", "No obligation", "Takes about a minute"],
  stepOf: (n, t) => `Step ${n} of ${t}`,
  back: "Back",
  step1: {
    q: "What do you need help with?",
    options: [
      { key: "replacement", label: "New roof", desc: "Full replacement", img: "/images/styles/step1-new-roof.jpg" },
      { key: "repair", label: "Leak repair", desc: "Leaks & flashing", img: "/images/styles/step1-leak-repair.jpg" },
      { key: "storm", label: "Storm damage", desc: "Wind or hail", img: "/images/styles/step1-storm-damage.jpg" },
      { key: "inspection", label: "Inspection", desc: "Free check-up", img: "/images/styles/step1-inspection.jpg" },
    ],
  },
  step2: {
    q: "What kind of roof do you have?",
    options: [
      { key: "shingle", label: "Shingle", img: "/images/styles/roof-shingle-detail.jpg", alt: "Close-up of architectural asphalt shingles" },
      { key: "tile", label: "Tile", img: "/images/styles/roof-tile.jpg", alt: "Clay tile roof on a stucco home" },
      { key: "metal", label: "Metal", img: "/images/styles/roof-metal.jpg", alt: "Dark standing seam metal roof on a white house" },
      { key: "flat", label: "Flat", img: "/images/styles/roof-flat.jpg", alt: "Modern home with a flat roof" },
    ],
    unsure: "I'm not sure",
  },
  step3: {
    q: "When do you want the work done?",
    options: [
      { key: "asap", label: "ASAP / active leak" },
      { key: "30days", label: "Within 30 days" },
      { key: "1to3months", label: "1-3 months" },
      { key: "comparing", label: "Just comparing quotes" },
    ],
  },
  step4: {
    q: "Who should the roofer ask for?",
    text: "A local roofing contractor will call or text you to schedule your free estimate.",
    firstName: "First name",
    mobile: "Mobile number",
    zip: "ZIP code",
    submit: "Get my free estimate",
    sending: "Sending…",
  },
  errors: {
    firstName: "Please enter your first name.",
    phone: "Please enter a valid 10-digit phone number.",
    zip: "Please enter a valid 5-digit ZIP code.",
    submit: "Something went wrong. Please try again.",
    rate: "Too many requests. Please wait a few minutes and try again.",
  },
  done: {
    title: (name) => `You're all set, ${name}.`,
    text: (phone) => `A local roofing contractor will contact you at ${phone} to schedule your free estimate.`,
    answers: "Your answers",
    restart: "Start a new request",
  },
  labels: { project: "What you need", roof: "Roof type", timeline: "Timing", name: "First name", phone: "Mobile number", zip: "ZIP code" },
  notAnswered: "Not answered",
  services: {
    eyebrow: "Services",
    title: "What can we help with?",
    lede: "Choose the closest match. Each one opens the next question.",
    rows: [
      { n: "01", key: "replacement", title: "Full roof replacement", body: "For roofs at the end of their life, or when repairs no longer make sense." },
      { n: "02", key: "storm", title: "Storm & hail damage", body: "Missing shingles, dents, and leaks after wind, hail, or heavy rain." },
      { n: "03", key: "shingle", title: "Asphalt shingle roofs", body: "Architectural and designer shingles for traditional and modern homes." },
      { n: "04", key: "tile", title: "Tile roofs", body: "Clay and concrete tile, common across the Southwest, Florida, and California." },
      { n: "05", key: "metal", title: "Metal roofs", body: "Standing seam and metal panels with a clean, lasting profile." },
      { n: "06", key: "flat", title: "Flat & low-slope roofs", body: "Membrane and built-up systems on flat sections, additions, and garages." },
    ],
  },
  process: {
    eyebrow: "The process",
    title: "From first question to free estimate.",
    photoAlt: "Roofer in a safety harness installing shingles",
    steps: [
      { n: "I", title: "Share your project", body: "The work you need, your roof type and your timing." },
      { n: "II", title: "Leave your details", body: "Your first name, mobile number and ZIP code." },
      { n: "III", title: "Meet your roofer", body: "A local roofing contractor reaches out to schedule a free estimate." },
    ],
    cta: "Start your estimate",
  },
  nav: { services: "Services", faq: "FAQ", otherLang: "Español" },
};

export const homeEs: HomeCopy = {
  eyebrow: "Reemplazo y reparación de techos",
  headline: ["Un mejor techo,", "en manos de", "un artesano local."],
  lede: "Cuéntanos sobre tu casa y te conectaremos con un contratista de techos en tu zona para un estimado gratis y sin compromiso.",
  photoAlt: "Casa moderna con un techo oscuro de gran pendiente, detalles de cedro y ventanales altos al atardecer",
  trust: ["100% gratis", "Sin obligación", "Toma alrededor de un minuto"],
  stepOf: (n, t) => `Paso ${n} de ${t}`,
  back: "Atrás",
  step1: {
    q: "¿Qué necesitas para tu techo?",
    options: [
      { key: "replacement", label: "Techo nuevo", desc: "Reemplazo completo", img: "/images/styles/step1-new-roof.jpg" },
      { key: "repair", label: "Reparación de goteras", desc: "Goteras y tapajuntas", img: "/images/styles/step1-leak-repair.jpg" },
      { key: "storm", label: "Daño por tormenta", desc: "Viento o granizo", img: "/images/styles/step1-storm-damage.jpg" },
      { key: "inspection", label: "Inspección", desc: "Revisión gratis", img: "/images/styles/step1-inspection.jpg" },
    ],
  },
  step2: {
    q: "¿Qué tipo de techo tienes?",
    options: [
      { key: "shingle", label: "Tejas de asfalto", img: "/images/styles/roof-shingle-detail.jpg", alt: "Primer plano de tejas de asfalto arquitectónicas" },
      { key: "tile", label: "Teja", img: "/images/styles/roof-tile.jpg", alt: "Techo de teja de barro en una casa de estuco" },
      { key: "metal", label: "Metal", img: "/images/styles/roof-metal.jpg", alt: "Techo de metal de junta alzada oscuro en una casa blanca" },
      { key: "flat", label: "Plano", img: "/images/styles/roof-flat.jpg", alt: "Casa moderna con techo plano" },
    ],
    unsure: "No estoy seguro",
  },
  step3: {
    q: "¿Cuándo quieres que se haga el trabajo?",
    options: [
      { key: "asap", label: "Lo antes posible / gotera activa" },
      { key: "30days", label: "En los próximos 30 días" },
      { key: "1to3months", label: "En 1 a 3 meses" },
      { key: "comparing", label: "Solo estoy comparando precios" },
    ],
  },
  step4: {
    q: "¿A nombre de quién debe preguntar el contratista?",
    text: "Un contratista de techos local te llamará o te enviará un mensaje de texto para programar tu estimado gratis.",
    firstName: "Nombre",
    mobile: "Número de celular",
    zip: "Código postal",
    submit: "Obtener mi estimado gratis",
    sending: "Enviando…",
  },
  errors: {
    firstName: "Por favor ingresa tu nombre.",
    phone: "Por favor ingresa un número de teléfono válido de 10 dígitos.",
    zip: "Por favor ingresa un código postal de 5 dígitos.",
    submit: "Algo salió mal. Por favor intenta de nuevo.",
    rate: "Demasiadas solicitudes. Espera unos minutos e intenta de nuevo.",
  },
  done: {
    title: (name) => `Todo listo, ${name}.`,
    text: (phone) => `Un contratista de techos local se comunicará contigo al ${phone} para programar tu estimado gratis.`,
    answers: "Tus respuestas",
    restart: "Hacer otra solicitud",
  },
  labels: { project: "Lo que necesitas", roof: "Tipo de techo", timeline: "Cuándo empezar", name: "Nombre", phone: "Número de celular", zip: "Código postal" },
  notAnswered: "Sin respuesta",
  services: {
    eyebrow: "Servicios",
    title: "¿En qué podemos ayudarte?",
    lede: "Elige la opción más cercana. Cada una abre la siguiente pregunta.",
    rows: [
      { n: "01", key: "replacement", title: "Reemplazo completo del techo", body: "Para techos al final de su vida útil, o cuando las reparaciones ya no tienen sentido." },
      { n: "02", key: "storm", title: "Daño por tormenta y granizo", body: "Tejas faltantes, abolladuras y goteras después de viento, granizo o lluvia fuerte." },
      { n: "03", key: "shingle", title: "Techos de tejas de asfalto", body: "Tejas arquitectónicas y de diseño para casas tradicionales y modernas." },
      { n: "04", key: "tile", title: "Techos de teja", body: "Teja de barro y de concreto, común en el suroeste, Florida y California." },
      { n: "05", key: "metal", title: "Techos de metal", body: "Techos de junta alzada y paneles de metal con un perfil limpio y duradero." },
      { n: "06", key: "flat", title: "Techos planos y de poca pendiente", body: "Sistemas de membrana y multicapa en secciones planas, ampliaciones y garajes." },
    ],
  },
  process: {
    eyebrow: "El proceso",
    title: "De la primera pregunta al estimado gratis.",
    photoAlt: "Techador con arnés de seguridad instalando tejas",
    steps: [
      { n: "I", title: "Cuéntanos tu proyecto", body: "El trabajo que necesitas, tu tipo de techo y cuándo lo quieres." },
      { n: "II", title: "Déjanos tus datos", body: "Tu nombre, número de celular y código postal." },
      { n: "III", title: "Conoce a tu contratista", body: "Un contratista de techos local se comunica contigo para programar un estimado gratis." },
    ],
    cta: "Comienza tu estimado",
  },
  nav: { services: "Servicios", faq: "Preguntas", otherLang: "English" },
};

export function getHomeCopy(lang: Lang): HomeCopy {
  return lang === "es" ? homeEs : homeEn;
}
