import type { Locale } from "@/shared/i18n/config";
import type { LegalDocKey, LegalDocumentContent } from "../model/legalTypes";

const legalDocs: Record<LegalDocKey, Record<Locale, LegalDocumentContent>> = {
  privacy: {
    es: {
      title: "Política de Privacidad",
      subtitle:
        "Tratamiento responsable y mínimo de datos conforme a la Ley N.º 8968 de Costa Rica (PRODHAB) y principios del Reglamento General de Protección de Datos (GDPR).",
      sections: [
        {
          heading: "1. Responsable y finalidad demostrativa",
          paragraphs: [
            "NOCTURNE es un proyecto cultural, educativo y demostrativo de ingeniería de software. No comercializamos obras de arte, no procesamos pagos reales ni vendemos información personal.",
          ],
        },
        {
          heading: "2. Datos recopilados y base legal",
          paragraphs: [
            "Únicamente procesamos los datos que ingreses voluntariamente al solicitar un pase demostrativo en la sección de Exposiciones (nombre, correo, fecha y horario) o al crear una sala en Mi Atelier.",
          ],
          bullets: [
            "Consentimiento expreso mediante casilla verificable antes de enviar formularios.",
            "Almacenamiento mínimo en PostgreSQL o almacenamiento local del navegador.",
            "Cero perfiles publicitarios, cero píxeles de terceros y cero venta de datos.",
          ],
        },
        {
          heading: "3. Derechos ARCO / GDPR",
          paragraphs: [
            "Puedes solicitar acceso, rectificación o eliminación de cualquier registro demostrativo o limpiar tus preferencias locales desde el gestor de cookies en el pie de página.",
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      subtitle:
        "Minimal, transparent data handling aligned with Costa Rica Law No. 8968 (PRODHAB) and GDPR data minimization principles.",
      sections: [
        {
          heading: "1. Purpose & Demonstrative Scope",
          paragraphs: [
            "NOCTURNE is an educational, cultural, and software engineering showcase. We do not sell artworks, process financial payments, or monetize personal data.",
          ],
        },
        {
          heading: "2. Data Collected & Legal Basis",
          paragraphs: [
            "We only process data you voluntarily submit when issuing a demonstrative exhibition pass (name, email, preferred date/slot) or creating a personal room in My Atelier.",
          ],
          bullets: [
            "Explicit opt-in consent checkbox required prior to reservation submission.",
            "Minimal persistence in PostgreSQL or browser local storage.",
            "Zero third-party ad trackers, zero profiling, zero data brokering.",
          ],
        },
        {
          heading: "3. Your Rights",
          paragraphs: [
            "You may revoke local preferences at any time via the Cookie Manager in the footer or request deletion of any demonstrative reservation record.",
          ],
        },
      ],
    },
  },
  terms: {
    es: {
      title: "Términos de Uso & Aviso Demostrativo",
      subtitle:
        "Condiciones claras de navegación, naturaleza no comercial del archivo y límites de responsabilidad.",
      sections: [
        {
          heading: "1. Naturaleza no comercial",
          paragraphs: [
            "NOCTURNE no está afiliado, patrocinado ni avalado oficialmente por los museos de origen citados. Las exposiciones temporales y boletos vintage emitidos son estrictamente ilustrativos y gratuitos.",
          ],
        },
        {
          heading: "2. Uso aceptable de la API",
          paragraphs: [
            "Los endpoints públicos bajo /api/v1 cuentan con validación de esquemas y limitación de tasa (rate limiting) para garantizar estabilidad y evitar abuso automatizado.",
          ],
        },
        {
          heading: "3. Propiedad intelectual del software y las obras",
          paragraphs: [
            "El código fuente, diseño de interfaz y textos curatoriales originales pertenecen a la autora del proyecto. Las reproducciones pictóricas pertenecen al Dominio Público (CC0 1.0).",
          ],
        },
      ],
    },
    en: {
      title: "Terms of Use & Demonstrative Notice",
      subtitle:
        "Clear browsing conditions, non-commercial educational nature, and scope of liability.",
      sections: [
        {
          heading: "1. Non-Commercial Showcase",
          paragraphs: [
            "NOCTURNE is not officially affiliated with, endorsed by, or sponsored by source museums. Exhibitions and vintage passes issued by the application are strictly demonstrative and free of charge.",
          ],
        },
        {
          heading: "2. Acceptable API Use",
          paragraphs: [
            "Endpoints under /api/v1 enforce strict schema validation and sliding-window rate limits to protect platform availability.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          paragraphs: [
            "Application code, UI craft, and original curatorial essays belong to the project author. All reproduced historical artworks are in the Public Domain (CC0 1.0).",
          ],
        },
      ],
    },
  },
  cookies: {
    es: {
      title: "Política de Cookies & Almacenamiento Local",
      subtitle:
        "Detalle transparente sobre qué guarda tu navegador y cómo controlar o revocar tu consentimiento.",
      sections: [
        {
          heading: "1. Almacenamiento estrictamente necesario",
          paragraphs: [
            "Utilizamos claves mínimas de localStorage para mantener tus salas en Mi Atelier y recordar tu elección de consentimiento de privacidad.",
          ],
        },
        {
          heading: "2. Preferencias editoriales",
          paragraphs: [
            "Si lo autorizas, guardamos tu tema visual preferido (Chiaroscuro Nocturno o Modo Pergamino) para mantener una experiencia consistente entre visitas.",
          ],
        },
        {
          heading: "3. Sin rastreadores de terceros",
          paragraphs: [
            "Este sitio no instala cookies de publicidad comportamental ni comparte identificadores con redes de anuncios.",
          ],
        },
      ],
    },
    en: {
      title: "Cookie & Local Storage Policy",
      subtitle:
        "Transparent overview of browser storage keys and how to update or revoke consent.",
      sections: [
        {
          heading: "1. Strictly Necessary Storage",
          paragraphs: [
            "Minimal localStorage entries preserve your My Atelier curatorial rooms and your privacy consent choice.",
          ],
        },
        {
          heading: "2. Editorial Preferences",
          paragraphs: [
            "When enabled, your preferred theme (Chiaroscuro Nocturnal or Classic Parchment) is remembered across sessions.",
          ],
        },
        {
          heading: "3. Zero Advertising Trackers",
          paragraphs: [
            "NOCTURNE loads zero third-party ad cookies or cross-site behavioral tracking scripts.",
          ],
        },
      ],
    },
  },
  attribution: {
    es: {
      title: "Licencia CC0 & Atribución Museográfica",
      subtitle:
        "Compromiso riguroso con el Dominio Público y la trazabilidad académica de cada pintura exhibida.",
      sections: [
        {
          heading: "1. Obras históricas en Dominio Público (CC0 1.0) y Estudios Originales",
          paragraphs: [
            "NOCTURNE combina dos fuentes 100% libres de derechos de terceros: (a) reproducciones históricas verificadas bajo CC0 1.0 Universal Public Domain Dedication de The Art Institute of Chicago, y (b) estudios pictóricos originales creados exclusivamente para NOCTURNE inspirados en el surrealismo oscuro y el neo-gótico.",
          ],
          bullets: [
            "Cada obra histórica incluye autor, fecha, técnica, dimensiones y enlace directo al registro oficial del museo.",
            "Las menciones críticas a artistas modernos o contemporáneos (como Zdzisław Beksiński o Suguru Tanaka) son exclusivamente textuales y editoriales; nunca se alojan ni reproducen obras protegidas por derechos de autor vigentes.",
          ],
        },
        {
          heading: "2. Canal de correcciones o retiro inmediato",
          paragraphs: [
            "Si cualquier institución o titular detecta un error de catalogación o atribución, se corregirá o retirará de forma inmediata.",
          ],
        },
      ],
    },
    en: {
      title: "CC0 License & Museum Attribution",
      subtitle:
        "Strict commitment to Public Domain compliance and scholarly provenance for every exhibited artwork.",
      sections: [
        {
          heading: "1. Verified Public Domain Works (CC0 1.0) & Original Studies",
          paragraphs: [
            "NOCTURNE pairs two copyright-safe sources: (a) historical paintings verified under The Art Institute of Chicago CC0 1.0 Open Access program, and (b) original digital oil studies created exclusively for NOCTURNE inspired by dark surrealism and neo-gothic aesthetics.",
          ],
          bullets: [
            "Every historical work includes artist, date, medium, dimensions, and a direct link to the museum's official catalogue entry.",
            "Editorial references to modern or living artists (such as Zdzisław Beksiński or Suguru Tanaka) are strictly critical commentary—no copyright-protected works are ever hosted or reproduced.",
          ],
        },
        {
          heading: "2. Attribution Corrections",
          paragraphs: [
            "Should any institution identify a cataloguing discrepancy, attribution details will be corrected or removed promptly.",
          ],
        },
      ],
    },
  },
};

export function getLegalDocument(
  key: LegalDocKey,
  locale: Locale,
): LegalDocumentContent {
  return legalDocs[key][locale];
}
