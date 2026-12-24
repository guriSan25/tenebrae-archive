import type { Locale } from "./config";

export interface Dictionary {
  brand: {
    name: string;
    subtitle: string;
    motto: string;
  };
  meta: {
    homeTitle: string;
    homeDescription: string;
    archiveTitle: string;
    archiveDescription: string;
    exhibitionsTitle: string;
    exhibitionsDescription: string;
    atelierTitle: string;
    atelierDescription: string;
    journalTitle: string;
    journalDescription: string;
  };
  nav: {
    home: string;
    archive: string;
    masters: string;
    exhibitions: string;
    atelier: string;
    journal: string;
    toggleTheme: string;
    switchLanguage: string;
    openMenu: string;
    closeMenu: string;
    savedCount: string;
  };
  home: {
    heroEdition: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroDescription: string;
    exploreArchive: string;
    bookExhibition: string;
    featuredHeading: string;
    featuredSubheading: string;
    viewFullArchive: string;
    movementsHeading: string;
    movementsSubheading: string;
    exhibitionsHeading: string;
    exhibitionsSubheading: string;
    viewAllExhibitions: string;
    journalHeading: string;
    journalSubheading: string;
    readJournal: string;
  };
  archive: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allMovements: string;
    allCenturies: string;
    allMoods: string;
    allColors: string;
    sortLabel: string;
    sortOptions: {
      featured: string;
      oldest: string;
      newest: string;
      title: string;
    };
    resetFilters: string;
    resultsSingular: string;
    resultsPlural: string;
    pageOf: string;
    prevPage: string;
    nextPage: string;
    emptyTitle: string;
    emptyDescription: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    inspectWork: string;
    saveToAtelier: string;
    savedInAtelier: string;
    magnifierHint: string;
    backToArchive: string;
    catalogueNumber: string;
    artistLabel: string;
    dateLabel: string;
    movementLabel: string;
    mediumLabel: string;
    dimensionsLabel: string;
    originLabel: string;
    museumLabel: string;
    licenseLabel: string;
    sourceLink: string;
    curatorialNote: string;
    relatedWorks: string;
    movements: Record<string, string>;
    moods: Record<string, string>;
    colors: Record<string, string>;
  };
  exhibitions: {
    title: string;
    subtitle: string;
    curatorLabel: string;
    hallLabel: string;
    seatsLeft: string;
    soldOut: string;
    reservePass: string;
    modalTitle: string;
    modalNotice: string;
    visitorName: string;
    visitorNamePlaceholder: string;
    visitorEmail: string;
    visitorEmailPlaceholder: string;
    visitDate: string;
    timeSlot: string;
    guests: string;
    privacyAcceptPrefix: string;
    privacyLink: string;
    privacyAcceptSuffix: string;
    submitBooking: string;
    submitting: string;
    ticketIssuedTitle: string;
    ticketIssuedSubtitle: string;
    ticketCodeLabel: string;
    printTicket: string;
    closeModal: string;
  };
  atelier: {
    title: string;
    subtitle: string;
    createBoard: string;
    boardNamePlaceholder: string;
    boardDescPlaceholder: string;
    saveBoard: string;
    deleteBoard: string;
    emptyBoardsTitle: string;
    emptyBoardsDesc: string;
    savedWorksHeading: string;
    emptyWorksDesc: string;
    removeWork: string;
    exploreNow: string;
    syncStatus: string;
  };
  journal: {
    title: string;
    subtitle: string;
    minRead: string;
    issueLabel: string;
    readEssay: string;
    closeEssay: string;
  };
  legal: {
    demoNotice: string;
    privacyTitle: string;
    termsTitle: string;
    cookiesTitle: string;
    attributionTitle: string;
    manageCookies: string;
    bannerTitle: string;
    bannerDescription: string;
    acceptAll: string;
    essentialOnly: string;
    preferencesTitle: string;
    necessaryLabel: string;
    necessaryDesc: string;
    preferencesLabel: string;
    preferencesDesc: string;
    savePreferences: string;
    lastUpdated: string;
  };
  footer: {
    description: string;
    explore: string;
    legal: string;
    craftedByPrefix: string;
    rights: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    brand: {
      name: "TENEBRAE",
      subtitle: "Santuario de Arte Gótico & Claroscuro",
      motto: "Luz, sombra y memoria pictórica universal",
    },
    meta: {
      homeTitle: "TENEBRAE — Santuario de Arte Gótico, Claroscuro y Pintura Clásica",
      homeDescription:
        "Galería curatorial y archivo digital bilingüe dedicado a la pintura gótica, el claroscuro, el simbolismo y el romanticismo oscuro.",
      archiveTitle: "Colección Permanente | TENEBRAE",
      archiveDescription:
        "Recorre nuestra colección pictórica por corriente artística, siglo, atmósfera emocional y pigmento dominante.",
      exhibitionsTitle: "Salas & Exposiciones | TENEBRAE",
      exhibitionsDescription:
        "Exposiciones temporales dedicadas al claroscuro, el simbolismo y la poética de la noche con reserva de pase curatorial.",
      atelierTitle: "Mi Atelier — Gabinete Privado | TENEBRAE",
      atelierDescription:
        "Reúne tus obras predilectas y organiza salas temáticas personales dentro de la colección.",
      journalTitle: "Bitácora & Ensayos | TENEBRAE",
      journalDescription:
        "Monografías y ensayos curatoriales sobre tenebrismo, estética gótica, simbolismo y surrealismo oscuro.",
    },
    nav: {
      home: "Inicio",
      archive: "Colección",
      masters: "Maestros",
      exhibitions: "Salas",
      atelier: "Atelier",
      journal: "Bitácora",
      toggleTheme: "Alternar entre Chiaroscuro y Pergamino",
      switchLanguage: "Cambiar idioma a inglés",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      savedCount: "obras guardadas",
    },
    home: {
      heroEdition: "TENEBRAE · COLECCIÓN PERMANENTE",
      heroTitleLine1: "Donde la sombra",
      heroTitleLine2: "esculpe la memoria.",
      heroDescription:
        "Un santuario digital dedicado al claroscuro, el gótico romántico, el simbolismo y la pintura profunda de distintos siglos y continentes.",
      exploreArchive: "Recorrer la colección",
      bookExhibition: "Solicitar pase de sala",
      featuredHeading: "Obras en Penumbra",
      featuredSubheading:
        "Selección curatorial donde el silencio, el dramatismo y el simbolismo dialogan a través de los siglos.",
      viewFullArchive: "Ver colección completa",
      movementsHeading: "Corrientes de la Penumbra",
      movementsSubheading:
        "Explora cada corriente artística según su atmósfera y época.",
      exhibitionsHeading: "Exposiciones Actuales",
      exhibitionsSubheading:
        "Muestras temporales de acceso libre con pase editorial de cortesía.",
      viewAllExhibitions: "Ver programa completo",
      journalHeading: "Bitácora Curatorial",
      journalSubheading:
        "Lecturas pausadas sobre técnica, simbolismo y la poética de la oscuridad en la pintura.",
      readJournal: "Leer ensayos",
    },
    archive: {
      title: "Colección Permanente",
      subtitle:
        "Recorre veintiséis lienzos y grabados marcados por el silencio, el duelo y la luz rasante. Filtra por época, corriente, atmósfera o pigmento dominante.",
      searchPlaceholder: "Buscar obra, artista o procedencia...",
      allMovements: "Todas las corrientes",
      allCenturies: "Todos los siglos",
      allMoods: "Todas las atmósferas",
      allColors: "Todos los pigmentos",
      sortLabel: "Orden",
      sortOptions: {
        featured: "Selección curatorial",
        oldest: "Más antiguas",
        newest: "Más recientes",
        title: "Alfabético (A–Z)",
      },
      resetFilters: "Restablecer",
      resultsSingular: "obra en sala",
      resultsPlural: "obras en sala",
      pageOf: "Sala",
      prevPage: "Anterior",
      nextPage: "Siguiente",
      emptyTitle: "Sin obras para esta selección",
      emptyDescription:
        "Ninguna pintura coincide con los criterios actuales. Restablece tu búsqueda para volver a recorrer la colección.",
      errorTitle: "No fue posible abrir la sala",
      errorDescription:
        "Ocurrió una interrupción momentánea al cargar las obras. Intenta nuevamente.",
      retry: "Reintentar",
      inspectWork: "Contemplar obra",
      saveToAtelier: "Guardar en mi Atelier",
      savedInAtelier: "En mi Atelier",
      magnifierHint: "Desliza sobre el lienzo para observar el detalle de pincelada",
      backToArchive: "Volver a la colección",
      catalogueNumber: "Catálogo",
      artistLabel: "Artista",
      dateLabel: "Fecha",
      movementLabel: "Corriente",
      mediumLabel: "Técnica",
      dimensionsLabel: "Dimensiones",
      originLabel: "Procedencia",
      museumLabel: "Acervo de origen",
      licenseLabel: "Derechos",
      sourceLink: "Consultar ficha museográfica",
      curatorialNote: "Lectura curatorial",
      relatedWorks: "Obras en diálogo",
      movements: {
        darkSurrealism: "Surrealismo Oscuro & Neo-Gótico",
        chiaroscuro: "Claroscuro & Barroco",
        gothic: "Gótico & Prerrafaelismo",
        symbolism: "Simbolismo & Onirismo",
        romanticism: "Romanticismo Oscuro",
        nocturne: "Nocturnismo & Ukiyo-e",
        decadent: "Art Nouveau & Tinta",
      },
      moods: {
        solemn: "Solemne",
        melancholic: "Melancólico",
        mystical: "Místico",
        dramatic: "Dramático",
        nocturnal: "Nocturno",
      },
      colors: {
        obsidian: "Obsidiana",
        crimson: "Carmesí",
        gold: "Oro antiguo",
        indigo: "Índigo nocturno",
        sepia: "Sepia",
        patina: "Verde pátina",
      },
    },
    exhibitions: {
      title: "Salas & Exposiciones",
      subtitle:
        "Muestras temporales curadas por emoción y simbolismo. Explora cada pabellón y solicita un pase editorial de cortesía para tu recorrido.",
      curatorLabel: "Curaduría",
      hallLabel: "Sala",
      seatsLeft: "pases disponibles",
      soldOut: "Aforo completo",
      reservePass: "Solicitar pase",
      modalTitle: "Pase de Acceso Curatorial",
      modalNotice:
        "Acceso cultural demostrativo y gratuito: no procesa pagos ni envía comunicaciones comerciales.",
      visitorName: "Nombre completo",
      visitorNamePlaceholder: "Ej. Elena Vargas",
      visitorEmail: "Correo electrónico",
      visitorEmailPlaceholder: "elena@ejemplo.com",
      visitDate: "Fecha de visita",
      timeSlot: "Horario",
      guests: "Cantidad de pases",
      privacyAcceptPrefix: "Acepto la ",
      privacyLink: "Política de Privacidad",
      privacyAcceptSuffix: " para la emisión de este pase de cortesía.",
      submitBooking: "Emitir pase de sala",
      submitting: "Confirmando aforo...",
      ticketIssuedTitle: "Pase emitido",
      ticketIssuedSubtitle:
        "Conserva tu código de acceso o imprime tu pase editorial.",
      ticketCodeLabel: "CÓDIGO DE SALA",
      printTicket: "Imprimir pase",
      closeModal: "Cerrar",
    },
    atelier: {
      title: "Mi Atelier Privado",
      subtitle:
        "Tu rincón íntimo dentro de TENEBRAE. Crea salas con tu propio criterio y guarda las obras que resonaron contigo para volver a ellas cuando quieras.",
      createBoard: "Nueva sala privada",
      boardNamePlaceholder: "Ej. Sombras del Siglo XVII",
      boardDescPlaceholder: "Nota curatorial breve (opcional)",
      saveBoard: "Crear sala",
      deleteBoard: "Eliminar sala",
      emptyBoardsTitle: "Tu gabinete aguarda su primera sala",
      emptyBoardsDesc:
        "Crea una sala temática para agrupar tus pinturas góticas y nocturnas predilectas.",
      savedWorksHeading: "Obras reunidas en tu gabinete",
      emptyWorksDesc:
        "Aún no has guardado pinturas. Recorre la colección y marca cualquier obra para sumarla aquí.",
      removeWork: "Retirar",
      exploreNow: "Recorrer la colección",
      syncStatus: "Gabinete personal activo",
    },
    journal: {
      title: "Bitácora de Penumbra",
      subtitle:
        "Lecturas íntimas sobre por qué la oscuridad conmueve más que la luz: técnica pictórica, simbolismo, arquitectura ruinosa y herencia del arte gótico.",
      minRead: "min de lectura",
      issueLabel: "Cuaderno",
      readEssay: "Leer ensayo",
      closeEssay: "Cerrar lectura",
    },
    legal: {
      demoNotice:
        "Archivo cultural de carácter educativo. Todas las reproducciones históricas pertenecen al Dominio Público (CC0 1.0).",
      privacyTitle: "Privacidad",
      termsTitle: "Términos de Uso",
      cookiesTitle: "Cookies",
      attributionTitle: "Atribución CC0",
      manageCookies: "Preferencias de privacidad",
      bannerTitle: "Privacidad y preferencias",
      bannerDescription:
        "Guardamos solo preferencias locales de idioma y tus salas privadas, sin rastreadores publicitarios.",
      acceptAll: "Aceptar",
      essentialOnly: "Solo esenciales",
      preferencesTitle: "Preferencias de Privacidad",
      necessaryLabel: "Esenciales",
      necessaryDesc: "Idioma activo y almacenamiento de tu Atelier privado.",
      preferencesLabel: "Preferencias de lectura",
      preferencesDesc:
        "Recuerda tus filtros recientes y preferencias de recorrido dentro de la galería.",
      savePreferences: "Guardar cambios",
      lastUpdated: "Actualización: Diciembre 2026",
    },
    footer: {
      description:
        "Santuario digital dedicado al arte gótico, el claroscuro y la pintura profunda de cinco siglos.",
      explore: "Recorrido",
      legal: "Transparencia",
      craftedByPrefix: "Creado por",
      rights: "Proyecto cultural y editorial.",
    },
  },

  en: {
    brand: {
      name: "TENEBRAE",
      subtitle: "Sanctuary of Gothic & Chiaroscuro Art",
      motto: "Light, shadow, and universal painterly memory",
    },
    meta: {
      homeTitle: "TENEBRAE — Sanctuary of Gothic, Chiaroscuro & Classical Art",
      homeDescription:
        "Bilingual curatorial gallery and digital sanctuary devoted to gothic painting, chiaroscuro, symbolism, and dark romanticism.",
      archiveTitle: "Permanent Collection | TENEBRAE",
      archiveDescription:
        "Wander the pictorial collection by artistic movement, century, emotional atmosphere, and dominant pigment.",
      exhibitionsTitle: "Exhibition Halls | TENEBRAE",
      exhibitionsDescription:
        "Temporary exhibitions dedicated to chiaroscuro, symbolism, and nocturnal poetics with complimentary curatorial passes.",
      atelierTitle: "My Atelier — Private Cabinet | TENEBRAE",
      atelierDescription:
        "Gather your favorite masterworks and curate personal thematic rooms within the collection.",
      journalTitle: "Curatorial Journal | TENEBRAE",
      journalDescription:
        "Monographs and essays on tenebrism, gothic aesthetics, symbolism, and dark surrealism.",
    },
    nav: {
      home: "Home",
      archive: "Collection",
      masters: "Masters",
      exhibitions: "Halls",
      atelier: "Atelier",
      journal: "Journal",
      toggleTheme: "Toggle between Chiaroscuro and Parchment",
      switchLanguage: "Switch language to Spanish",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      savedCount: "saved works",
    },
    home: {
      heroEdition: "TENEBRAE · PERMANENT COLLECTION",
      heroTitleLine1: "Where shadow",
      heroTitleLine2: "carves memory.",
      heroDescription:
        "A digital sanctuary devoted to chiaroscuro, dark romanticism, gothic imagery, and deep painting across five centuries.",
      exploreArchive: "Enter the collection",
      bookExhibition: "Request gallery pass",
      featuredHeading: "Works in Shadow",
      featuredSubheading:
        "A curatorial selection where silence, drama, and symbolism converse across centuries.",
      viewFullArchive: "View full collection",
      movementsHeading: "Currents of Shadow",
      movementsSubheading:
        "Explore each artistic movement by era and atmosphere.",
      exhibitionsHeading: "Current Exhibitions",
      exhibitionsSubheading:
        "Temporary halls open with complimentary editorial passes.",
      viewAllExhibitions: "Full program",
      journalHeading: "Curatorial Journal",
      journalSubheading:
        "Unhurried essays on painterly technique, symbolism, and the poetics of darkness.",
      readJournal: "Read essays",
    },
    archive: {
      title: "Permanent Collection",
      subtitle:
        "Wander twenty-six canvases and etchings shaped by silence, grief, and stark light. Filter by era, movement, mood, or dominant pigment.",
      searchPlaceholder: "Search artwork, artist, or provenance...",
      allMovements: "All movements",
      allCenturies: "All centuries",
      allMoods: "All atmospheres",
      allColors: "All pigments",
      sortLabel: "Order",
      sortOptions: {
        featured: "Curatorial selection",
        oldest: "Earliest works",
        newest: "Latest works",
        title: "Alphabetical (A–Z)",
      },
      resetFilters: "Reset",
      resultsSingular: "work on view",
      resultsPlural: "works on view",
      pageOf: "Room",
      prevPage: "Previous",
      nextPage: "Next",
      emptyTitle: "No works match this selection",
      emptyDescription:
        "No canvases match your current criteria. Reset your search to return to the full collection.",
      errorTitle: "Unable to open this room",
      errorDescription:
        "A momentary interruption occurred while loading the collection. Please try again.",
      retry: "Try again",
      inspectWork: "Inspect canvas",
      saveToAtelier: "Save to Atelier",
      savedInAtelier: "In your Atelier",
      magnifierHint: "Glide across the canvas to examine brushwork detail",
      backToArchive: "Return to collection",
      catalogueNumber: "Catalogue",
      artistLabel: "Artist",
      dateLabel: "Date",
      movementLabel: "Movement",
      mediumLabel: "Medium",
      dimensionsLabel: "Dimensions",
      originLabel: "Provenance",
      museumLabel: "Source collection",
      licenseLabel: "Rights",
      sourceLink: "View museum record",
      curatorialNote: "Curatorial reading",
      relatedWorks: "Works in dialogue",
      movements: {
        darkSurrealism: "Dark Surrealism & Neo-Gothic",
        chiaroscuro: "Chiaroscuro & Baroque",
        gothic: "Gothic & Pre-Raphaelite",
        symbolism: "Symbolism & Dream",
        romanticism: "Dark Romanticism",
        nocturne: "Nocturnes & Ukiyo-e",
        decadent: "Art Nouveau & Ink",
      },
      moods: {
        solemn: "Solemn",
        melancholic: "Melancholic",
        mystical: "Mystical",
        dramatic: "Dramatic",
        nocturnal: "Nocturnal",
      },
      colors: {
        obsidian: "Obsidian",
        crimson: "Crimson",
        gold: "Antique Gold",
        indigo: "Night Indigo",
        sepia: "Sepia",
        patina: "Patina Green",
      },
    },
    exhibitions: {
      title: "Exhibition Halls",
      subtitle:
        "Temporary exhibitions curated by mood and symbolism. Explore each hall and reserve a complimentary editorial pass for your visit.",
      curatorLabel: "Curated by",
      hallLabel: "Hall",
      seatsLeft: "passes available",
      soldOut: "At capacity",
      reservePass: "Request pass",
      modalTitle: "Curatorial Gallery Pass",
      modalNotice:
        "Complimentary cultural showcase: no real payments or marketing messages are ever sent.",
      visitorName: "Full name",
      visitorNamePlaceholder: "e.g. Clara Vance",
      visitorEmail: "Email address",
      visitorEmailPlaceholder: "clara@example.com",
      visitDate: "Visit date",
      timeSlot: "Time slot",
      guests: "Number of passes",
      privacyAcceptPrefix: "I accept the ",
      privacyLink: "Privacy Policy",
      privacyAcceptSuffix: " for issuing this complimentary pass.",
      submitBooking: "Issue gallery pass",
      submitting: "Confirming availability...",
      ticketIssuedTitle: "Pass issued",
      ticketIssuedSubtitle:
        "Keep your hall code or print your editorial pass.",
      ticketCodeLabel: "HALL CODE",
      printTicket: "Print pass",
      closeModal: "Close",
    },
    atelier: {
      title: "Private Atelier",
      subtitle:
        "Your intimate chamber inside TENEBRAE. Arrange personal rooms and keep the canvases that stayed with you, ready whenever you return.",
      createBoard: "New private room",
      boardNamePlaceholder: "e.g. Shadows of the 17th Century",
      boardDescPlaceholder: "Short curatorial note (optional)",
      saveBoard: "Create room",
      deleteBoard: "Delete room",
      emptyBoardsTitle: "Your cabinet awaits its first room",
      emptyBoardsDesc:
        "Create a thematic room to gather your favorite gothic and nocturnal works.",
      savedWorksHeading: "Works gathered in your cabinet",
      emptyWorksDesc:
        "No canvases saved yet. Wander the collection and bookmark any work to collect it here.",
      removeWork: "Remove",
      exploreNow: "Enter collection",
      syncStatus: "Private cabinet active",
    },
    journal: {
      title: "Journal of Shadow",
      subtitle:
        "Intimate essays on why shadow moves us more deeply than light—exploring technique, symbolism, ruined architecture, and the soul of gothic art.",
      minRead: "min read",
      issueLabel: "Issue",
      readEssay: "Read essay",
      closeEssay: "Close reading",
    },
    legal: {
      demoNotice:
        "Cultural & educational archive. All historical reproductions belong to the Public Domain (CC0 1.0).",
      privacyTitle: "Privacy",
      termsTitle: "Terms of Use",
      cookiesTitle: "Cookies",
      attributionTitle: "CC0 Attribution",
      manageCookies: "Privacy preferences",
      bannerTitle: "Privacy & preferences",
      bannerDescription:
        "We store only local preferences for language and your private rooms—never ad trackers.",
      acceptAll: "Accept",
      essentialOnly: "Essential only",
      preferencesTitle: "Privacy Preferences",
      necessaryLabel: "Essential",
      necessaryDesc: "Active language and your private Atelier storage.",
      preferencesLabel: "Reading preferences",
      preferencesDesc:
        "Remembers your recent gallery filters and browsing preferences.",
      savePreferences: "Save preferences",
      lastUpdated: "Updated: December 2026",
    },
    footer: {
      description:
        "Digital sanctuary devoted to gothic art, chiaroscuro, and deep painting across five centuries.",
      explore: "Explore",
      legal: "Transparency",
      craftedByPrefix: "Crafted by",
      rights: "Cultural & editorial archive.",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
