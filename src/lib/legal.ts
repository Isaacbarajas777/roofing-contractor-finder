import type { Lang } from "./i18n";

export interface LegalDoc {
  title: string;
  intro: string;
  sections: { h: string; p: string[] }[];
}

export const privacy: Record<Lang, LegalDoc> = {
  en: {
    title: "Privacy Policy",
    intro:
      "This Privacy Policy explains how Roofing Contractor Finder (\"we,\" \"us\") collects, uses, and shares information when you use roofingcontractorfinder.com.",
    sections: [
      {
        h: "Information we collect",
        p: [
          "When you request an estimate, we collect the information you provide: your ZIP code, name, phone number, optional email address, and your answers about your roofing project, roof type, and timeline.",
          "We also automatically receive basic technical information such as your IP address, browser type, and the pages you visit. If advertising measurement tools such as the Meta Pixel are enabled, they may collect information about your visit and actions on the site.",
        ],
      },
      {
        h: "How we use your information",
        p: [
          "We use your information to match your request with a local roofing contractor, to contact you about your estimate request, to operate and improve the site, and to prevent spam and abuse.",
        ],
      },
      {
        h: "How we share your information",
        p: [
          "We share your request with one or more independent roofing contractors who serve your area so they can contact you about your estimate. We may also share information with service providers that help us operate the site, such as hosting and email delivery providers, and when required by law.",
          "We do not sell your personal information for money.",
        ],
      },
      {
        h: "Calls and text messages",
        p: [
          "By submitting the estimate request form, you agree to be contacted by phone or text regarding your roofing estimate request, including by automated means where permitted by law. Consent is not a condition of purchase. Message and data rates may apply. You can opt out of texts at any time by replying STOP.",
        ],
      },
      {
        h: "Data retention and security",
        p: [
          "We keep your information only as long as needed for the purposes described here or as required by law, and we use reasonable measures to protect it. No method of transmission or storage is completely secure.",
        ],
      },
      {
        h: "Your choices",
        p: [
          "You may ask us to access, correct, or delete the personal information you submitted through the site, subject to applicable law. To make a request, use the contact method provided on this website.",
        ],
      },
      {
        h: "Changes",
        p: ["We may update this policy from time to time. The date below shows when it was last updated."],
      },
    ],
  },
  es: {
    title: "Política de Privacidad",
    intro:
      "Esta Política de Privacidad explica cómo Roofing Contractor Finder (\"nosotros\") recopila, usa y comparte información cuando utilizas roofingcontractorfinder.com.",
    sections: [
      {
        h: "Información que recopilamos",
        p: [
          "Cuando pides un estimado, recopilamos la información que nos das: tu código postal, nombre, número de teléfono, correo electrónico (opcional) y tus respuestas sobre tu proyecto de techo, tipo de techo y cuándo quieres empezar.",
          "También recibimos automáticamente información técnica básica, como tu dirección IP, tipo de navegador y las páginas que visitas. Si se activan herramientas de medición publicitaria como el Meta Pixel, estas pueden recopilar información sobre tu visita y tus acciones en el sitio.",
        ],
      },
      {
        h: "Cómo usamos tu información",
        p: [
          "Usamos tu información para conectar tu solicitud con un contratista de techos local, para contactarte sobre tu solicitud de estimado, para operar y mejorar el sitio, y para prevenir spam y abuso.",
        ],
      },
      {
        h: "Cómo compartimos tu información",
        p: [
          "Compartimos tu solicitud con uno o más contratistas de techos independientes que trabajan en tu zona para que puedan contactarte sobre tu estimado. También podemos compartir información con proveedores que nos ayudan a operar el sitio, como servicios de hosting y envío de correo, y cuando la ley lo exija.",
          "No vendemos tu información personal por dinero.",
        ],
      },
      {
        h: "Llamadas y mensajes de texto",
        p: [
          "Al enviar el formulario de solicitud de estimado, aceptas que te contactemos por teléfono o mensaje de texto sobre tu solicitud de estimado de techo, incluso por medios automatizados cuando la ley lo permita. El consentimiento no es una condición de compra. Pueden aplicar tarifas de mensajes y datos. Puedes dejar de recibir mensajes de texto en cualquier momento respondiendo STOP.",
        ],
      },
      {
        h: "Conservación y seguridad de los datos",
        p: [
          "Conservamos tu información solo el tiempo necesario para los fines descritos aquí o según lo exija la ley, y usamos medidas razonables para protegerla. Ningún método de transmisión o almacenamiento es completamente seguro.",
        ],
      },
      {
        h: "Tus opciones",
        p: [
          "Puedes pedirnos que accedamos, corrijamos o eliminemos la información personal que enviaste a través del sitio, sujeto a la ley aplicable. Para hacer una solicitud, usa el método de contacto indicado en este sitio web.",
        ],
      },
      {
        h: "Cambios",
        p: ["Podemos actualizar esta política de vez en cuando. La fecha de abajo indica cuándo se actualizó por última vez."],
      },
    ],
  },
};

export const terms: Record<Lang, LegalDoc> = {
  en: {
    title: "Terms of Service",
    intro:
      "These Terms of Service govern your use of roofingcontractorfinder.com, operated by Roofing Contractor Finder. By using the site, you agree to these terms.",
    sections: [
      {
        h: "What we do",
        p: [
          "Roofing Contractor Finder is a free matching service that connects homeowners with independent local roofing contractors. We are not a roofing contractor, we do not perform roofing work, and we do not provide estimates ourselves.",
        ],
      },
      {
        h: "Independent contractors",
        p: [
          "Contractors are independent businesses and are not our employees or agents. Each contractor is solely responsible for its licensing, insurance, estimates, pricing, contracts, and work. Any agreement you enter into is between you and the contractor. We encourage you to verify a contractor's license and insurance before hiring.",
        ],
      },
      {
        h: "No obligation",
        p: ["Requesting an estimate does not obligate you to hire any contractor."],
      },
      {
        h: "Your information",
        p: [
          "You agree to provide accurate information and to submit requests only for yourself or with the authorization of the property owner. You agree not to misuse the site, including by submitting spam or automated requests.",
        ],
      },
      {
        h: "Contact consent",
        p: [
          "By submitting the estimate request form, you agree to be contacted by phone or text regarding your roofing estimate request. No obligation to buy.",
        ],
      },
      {
        h: "Disclaimer and limitation of liability",
        p: [
          "The site is provided \"as is\" without warranties of any kind. To the fullest extent permitted by law, we are not liable for any work performed by, or any dealings with, a contractor, or for any indirect or consequential damages arising from your use of the site.",
        ],
      },
      {
        h: "Changes",
        p: ["We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms."],
      },
    ],
  },
  es: {
    title: "Términos de Servicio",
    intro:
      "Estos Términos de Servicio rigen tu uso de roofingcontractorfinder.com, operado por Roofing Contractor Finder. Al usar el sitio, aceptas estos términos.",
    sections: [
      {
        h: "Qué hacemos",
        p: [
          "Roofing Contractor Finder es un servicio gratuito que conecta a propietarios con contratistas de techos locales independientes. No somos un contratista de techos, no realizamos trabajos de techado y no preparamos estimados nosotros mismos.",
        ],
      },
      {
        h: "Contratistas independientes",
        p: [
          "Los contratistas son negocios independientes y no son nuestros empleados ni agentes. Cada contratista es el único responsable de sus licencias, seguros, estimados, precios, contratos y trabajos. Cualquier acuerdo que hagas es entre tú y el contratista. Te recomendamos verificar la licencia y el seguro de un contratista antes de contratarlo.",
        ],
      },
      {
        h: "Sin obligación",
        p: ["Pedir un estimado no te obliga a contratar a ningún contratista."],
      },
      {
        h: "Tu información",
        p: [
          "Aceptas proporcionar información correcta y enviar solicitudes solo para ti o con la autorización del dueño de la propiedad. Aceptas no hacer mal uso del sitio, incluyendo enviar spam o solicitudes automatizadas.",
        ],
      },
      {
        h: "Consentimiento de contacto",
        p: [
          "Al enviar el formulario de solicitud de estimado, aceptas que te contactemos por teléfono o mensaje de texto sobre tu solicitud de estimado de techo. No hay obligación de comprar.",
        ],
      },
      {
        h: "Exención y limitación de responsabilidad",
        p: [
          "El sitio se ofrece \"tal cual\", sin garantías de ningún tipo. En la máxima medida permitida por la ley, no somos responsables de ningún trabajo realizado por un contratista, ni de ningún trato con él, ni de daños indirectos o consecuentes derivados del uso del sitio.",
        ],
      },
      {
        h: "Cambios",
        p: ["Podemos actualizar estos términos de vez en cuando. Si sigues usando el sitio después de los cambios, aceptas los términos actualizados."],
      },
    ],
  },
};
