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
    architectureNote: string;
    rights: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    brand: {
      name: "NOCTURNE",
      subtitle: "Archivo Global de Arte Gótico & Profundo",
      motto: "Luz, sombra y memoria pictórica universal",
    },
    meta: {
      homeTitle:
        "NOCTURNE — Archivo Global de Arte Gótico, Claroscuro y Pintura Clásica",
      homeDescription:
        "Galería curatorial y archivo digital bilingüe de pintura gótica, claroscuro, simbolismo y romanticismo oscuro en Dominio Público CC0.",
      archiveTitle: "Archivo Curatorial | NOCTURNE",
      archiveDescription:
        "Explora el catálogo global con búsqueda, filtros por movimiento, atmósfera y paleta cromática, lupa curatorial y paginación.",
      exhibitionsTitle: "Exposiciones & Boletería | NOCTURNE",
      exhibitionsDescription:
        "Exposiciones temporales de claroscuro, simbolismo y nocturnos con reserva de pase editorial demostrativo.",
      atelierTitle: "Mi Atelier — Colecciones Curatoriales | NOCTURNE",
      atelierDescription:
        "Organiza tus propias salas y tableros curatoriales guardando obras maestras del archivo.",
      journalTitle: "Bitácora & Ensayos | NOCTURNE",
      journalDescription:
        "Ensayos breves sobre tenebrismo, gótico prerrafaelita, simbolismo y estética nocturna.",
    },
    nav: {
      home: "Galería",
      archive: "Archivo",
      masters: "Maestros",
      exhibitions: "Exposiciones",
      atelier: "Mi Atelier",
      journal: "Bitácora",
      toggleTheme: "Cambiar entre modo Chiaroscuro y Pergamino",
      switchLanguage: "Cambiar idioma a inglés",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      savedCount: "obras guardadas",
    },
    home: {
      heroEdition: "ARCHIVO CURATORIAL GLOBAL · DOMINIO PÚBLICO CC0",
      heroTitleLine1: "Donde la sombra",
      heroTitleLine2: "revela la pintura.",
      heroDescription:
        "Un museo digital de estética vintage dedicado al claroscuro, el gótico romántico, el simbolismo y la pintura profunda de distintos continentes. Obras verificadas en dominio público con curaduría interactiva.",
      exploreArchive: "Explorar el archivo",
      bookExhibition: "Reservar exposición",
      featuredHeading: "Salas Destacadas",
      featuredSubheading:
        "Selección de obras maestras donde la penumbra, el dramatismo y el simbolismo dialogan a través de los siglos.",
      viewFullArchive: "Abrir catálogo paginado",
      movementsHeading: "Corrientes de la Penumbra",
      movementsSubheading:
        "Filtra el archivo directamente por el movimiento artístico que inspira tu mirada.",
      exhibitionsHeading: "Exposiciones Temporales",
      exhibitionsSubheading:
        "Muestras curadas con pases demostrativos generados al instante mediante nuestra API v1.",
      viewAllExhibitions: "Ver boletería completa",
      journalHeading: "Bitácora de Arte",
      journalSubheading:
        "Lecturas curatoriales sobre técnica, simbolismo y el lenguaje emocional de la oscuridad en la pintura.",
      readJournal: "Leer ensayos",
    },
    archive: {
      title: "Archivo Pictórico Global",
      subtitle:
        "Catálogo servido desde /api/v1/artworks con paginación real, búsqueda con debounce, filtros por movimiento, época, atmósfera y paleta cromática.",
      searchPlaceholder: "Buscar obra, artista, museo o código...",
      allMovements: "Todos los movimientos",
      allCenturies: "Todos los siglos",
      allMoods: "Todas las atmósferas",
      allColors: "Todas las paletas",
      sortLabel: "Ordenar",
      sortOptions: {
        featured: "Selección curatorial",
        oldest: "Más antiguas primero",
        newest: "Más recientes primero",
        title: "Alfabético (A–Z)",
      },
      resetFilters: "Limpiar filtros",
      resultsSingular: "obra catalogada",
      resultsPlural: "obras catalogadas",
      pageOf: "Página",
      prevPage: "Anterior",
      nextPage: "Siguiente",
      emptyTitle: "Sin obras para esta combinación",
      emptyDescription:
        "No encontramos piezas que coincidan con los filtros activos. Restablece los criterios para volver a explorar todo el archivo.",
      errorTitle: "No pudimos consultar el catálogo",
      errorDescription:
        "Ocurrió un inconveniente temporal al cargar las obras desde la API.",
      retry: "Reintentar",
      inspectWork: "Inspeccionar obra",
      saveToAtelier: "Guardar en Mi Atelier",
      savedInAtelier: "En Mi Atelier",
      magnifierHint:
        "Pasa el cursor sobre el lienzo para activar la lupa curatorial",
      backToArchive: "Volver al archivo",
      catalogueNumber: "N.º de catálogo",
      artistLabel: "Artista",
      dateLabel: "Fecha",
      movementLabel: "Movimiento",
      mediumLabel: "Técnica",
      dimensionsLabel: "Dimensiones",
      originLabel: "Origen",
      museumLabel: "Colección de origen",
      licenseLabel: "Licencia",
      sourceLink: "Ver registro oficial CC0",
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
      title: "Exposiciones & Boletería",
      subtitle:
        "Reserva un pase de acceso editorial (demostrativo, sin costo real) validado en servidor y persistido en PostgreSQL.",
      curatorLabel: "Curaduría",
      hallLabel: "Sala",
      seatsLeft: "pases disponibles",
      soldOut: "Cupo completo",
      reservePass: "Solicitar pase",
      modalTitle: "Emisión de Pase Curatorial",
      modalNotice:
        "Proyecto educativo/demostrativo: no procesa pagos ni envía publicidad. Tus datos se validan únicamente para emitir el boleto simulado.",
      visitorName: "Nombre completo",
      visitorNamePlaceholder: "Ej. Elena Vargas",
      visitorEmail: "Correo electrónico",
      visitorEmailPlaceholder: "elena@ejemplo.com",
      visitDate: "Fecha de visita",
      timeSlot: "Horario de sala",
      guests: "Cantidad de pases",
      privacyAcceptPrefix: "Acepto la ",
      privacyLink: "Política de Privacidad",
      privacyAcceptSuffix:
        " para la emisión demostrativa de este pase (Ley N.º 8968 CR / GDPR).",
      submitBooking: "Emitir ticket vintage",
      submitting: "Validando cupo...",
      ticketIssuedTitle: "Pase emitido correctamente",
      ticketIssuedSubtitle:
        "Conserva tu código de sala o imprime el boleto editorial.",
      ticketCodeLabel: "CÓDIGO DE PASE",
      printTicket: "Imprimir boleto",
      closeModal: "Cerrar",
    },
    atelier: {
      title: "Mi Atelier Curatorial",
      subtitle:
        "Crea tus propias salas privadas y guarda tus pinturas favoritas del archivo. Sincronizado mediante Zustand y /api/v1/collections.",
      createBoard: "Crear nueva sala",
      boardNamePlaceholder: "Ej. Sombras del Siglo XVII",
      boardDescPlaceholder: "Nota curatorial breve (opcional)",
      saveBoard: "Crear sala",
      deleteBoard: "Eliminar sala",
      emptyBoardsTitle: "Aún no has creado salas temáticas",
      emptyBoardsDesc:
        "Crea una colección para organizar tus obras góticas y nocturnas favoritas.",
      savedWorksHeading: "Obras guardadas en tu selección",
      emptyWorksDesc:
        "Todavía no has marcado obras. Explora el archivo y presiona el ícono de marcador en cualquier pintura.",
      removeWork: "Quitar",
      exploreNow: "Explorar el archivo",
      syncStatus: "Estado modular activo · Zustand + API v1",
    },
    journal: {
      title: "Bitácora de Penumbra",
      subtitle:
        "Ensayos breves sobre pintura gótica, claroscuro barroco, simbolismo y la poética de la noche.",
      minRead: "min de lectura",
      issueLabel: "Edición",
      readEssay: "Leer ensayo completo",
      closeEssay: "Cerrar lectura",
    },
    legal: {
      demoNotice:
        "Proyecto cultural y demostrativo de ingeniería Frontend/Full Stack. Todas las imágenes pictóricas pertenecen al Dominio Público (CC0 1.0) con atribución museográfica.",
      privacyTitle: "Política de Privacidad",
      termsTitle: "Términos de Uso & Aviso Demostrativo",
      cookiesTitle: "Política de Cookies & Almacenamiento",
      attributionTitle: "Licencia CC0 & Atribución Museográfica",
      manageCookies: "Gestionar cookies",
      bannerTitle: "Privacidad, Cookies y Transparencia",
      bannerDescription:
        "Utilizamos almacenamiento local esencial para recordar tu tema visual, idioma y salas curatoriales (sin rastreadores publicitarios). Cumplimiento Ley N.º 8968 (CR) y GDPR.",
      acceptAll: "Aceptar preferencias",
      essentialOnly: "Solo esenciales",
      preferencesTitle: "Preferencias de Privacidad",
      necessaryLabel: "Estrictamente necesarias",
      necessaryDesc:
        "Idioma, sesión de Mi Atelier y prevención de abuso en API.",
      preferencesLabel: "Preferencias editoriales",
      preferencesDesc:
        "Recuerda tu tema preferido (Chiaroscuro / Pergamino) y última vista.",
      savePreferences: "Guardar preferencias",
      lastUpdated: "Última actualización: Diciembre 2026",
    },
    footer: {
      description:
        "Archivo curatorial bilingüe de estética vintage dedicado al arte gótico, el claroscuro y la pintura profunda universal.",
      explore: "Explorar",
      legal: "Marco Legal & CC0",
      architectureNote:
        "Monolito Modular · Next.js 15 · TypeScript · Zustand · Prisma + PostgreSQL",
      rights: "Proyecto de portafolio e ingeniería de software.",
    },
  },

  en: {
    brand: {
      name: "NOCTURNE",
      subtitle: "Global Archive of Gothic & Deep Art",
      motto: "Light, shadow, and universal painterly memory",
    },
    meta: {
      homeTitle:
        "NOCTURNE — Global Archive of Gothic, Chiaroscuro & Classical Painting",
      homeDescription:
        "Bilingual curatorial gallery and digital archive dedicated to gothic painting, chiaroscuro, symbolism, and dark romanticism in CC0 Public Domain.",
      archiveTitle: "Curatorial Archive | NOCTURNE",
      archiveDescription:
        "Explore the global catalogue with search, multi-facet filters, color palette swatches, curatorial magnifier, and real pagination.",
      exhibitionsTitle: "Exhibitions & Box Office | NOCTURNE",
      exhibitionsDescription:
        "Temporary exhibitions of chiaroscuro, symbolism, and nocturnes with instant demonstrative vintage pass issuance.",
      atelierTitle: "My Atelier — Curated Collections | NOCTURNE",
      atelierDescription:
        "Assemble your own curatorial boards and save masterpieces from the archive.",
      journalTitle: "Journal & Essays | NOCTURNE",
      journalDescription:
        "Curatorial essays on tenebrism, gothic Pre-Raphaelitism, symbolism, and nocturnal aesthetics.",
    },
    nav: {
      home: "Gallery",
      archive: "Archive",
      masters: "Masters",
      exhibitions: "Exhibitions",
      atelier: "My Atelier",
      journal: "Journal",
      toggleTheme: "Switch between Chiaroscuro and Parchment mode",
      switchLanguage: "Switch language to Spanish",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      savedCount: "saved works",
    },
    home: {
      heroEdition: "GLOBAL CURATORIAL ARCHIVE · CC0 PUBLIC DOMAIN",
      heroTitleLine1: "Where shadow",
      heroTitleLine2: "reveals the canvas.",
      heroDescription:
        "A vintage-editorial digital museum devoted to chiaroscuro, dark romanticism, gothic imagery, and deep painting across centuries and continents—built with verified Public Domain works.",
      exploreArchive: "Explore the archive",
      bookExhibition: "Reserve exhibition pass",
      featuredHeading: "Featured Rooms",
      featuredSubheading:
        "A curated selection of masterworks where shadow, drama, and symbolism converse across centuries.",
      viewFullArchive: "Open paginated archive",
      movementsHeading: "Currents of Shadow",
      movementsSubheading:
        "Jump straight into the archive filtered by the movement that speaks to you.",
      exhibitionsHeading: "Temporary Exhibitions",
      exhibitionsSubheading:
        "Curated showcases with instant demonstrative passes issued via our REST API v1.",
      viewAllExhibitions: "View box office",
      journalHeading: "Curatorial Journal",
      journalSubheading:
        "Focused readings on painterly technique, symbolism, and the emotional weight of darkness.",
      readJournal: "Read essays",
    },
    archive: {
      title: "Global Pictorial Archive",
      subtitle:
        "Catalogue served from /api/v1/artworks with real pagination, debounced search, movement, century, mood, and color palette filters.",
      searchPlaceholder: "Search artwork, artist, museum, or code...",
      allMovements: "All movements",
      allCenturies: "All centuries",
      allMoods: "All atmospheres",
      allColors: "All palettes",
      sortLabel: "Sort",
      sortOptions: {
        featured: "Curatorial pick",
        oldest: "Oldest first",
        newest: "Newest first",
        title: "Alphabetical (A–Z)",
      },
      resetFilters: "Reset filters",
      resultsSingular: "catalogued work",
      resultsPlural: "catalogued works",
      pageOf: "Page",
      prevPage: "Previous",
      nextPage: "Next",
      emptyTitle: "No artworks match these filters",
      emptyDescription:
        "We could not find pieces matching your current criteria. Reset filters to explore the entire archive.",
      errorTitle: "Unable to query the archive",
      errorDescription:
        "A temporary error occurred while fetching artworks from the API.",
      retry: "Retry",
      inspectWork: "Inspect artwork",
      saveToAtelier: "Save to My Atelier",
      savedInAtelier: "Saved in Atelier",
      magnifierHint:
        "Hover across the canvas to engage the curatorial magnifier",
      backToArchive: "Back to archive",
      catalogueNumber: "Catalogue No.",
      artistLabel: "Artist",
      dateLabel: "Date",
      movementLabel: "Movement",
      mediumLabel: "Medium",
      dimensionsLabel: "Dimensions",
      originLabel: "Origin",
      museumLabel: "Source collection",
      licenseLabel: "License",
      sourceLink: "View official CC0 record",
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
      title: "Exhibitions & Box Office",
      subtitle:
        "Reserve a complimentary demonstrative vintage pass validated on the server and persisted in PostgreSQL.",
      curatorLabel: "Curated by",
      hallLabel: "Hall",
      seatsLeft: "passes remaining",
      soldOut: "Fully booked",
      reservePass: "Request pass",
      modalTitle: "Issue Curatorial Pass",
      modalNotice:
        "Educational demonstrative project: no real payments or marketing emails are sent. Your details are used solely to issue this simulated ticket.",
      visitorName: "Full name",
      visitorNamePlaceholder: "e.g. Clara Vance",
      visitorEmail: "Email address",
      visitorEmailPlaceholder: "clara@example.com",
      visitDate: "Visit date",
      timeSlot: "Gallery time slot",
      guests: "Number of passes",
      privacyAcceptPrefix: "I accept the ",
      privacyLink: "Privacy Policy",
      privacyAcceptSuffix:
        " for the demonstrative issuance of this pass (CR Law 8968 / GDPR).",
      submitBooking: "Issue vintage ticket",
      submitting: "Validating availability...",
      ticketIssuedTitle: "Pass issued successfully",
      ticketIssuedSubtitle:
        "Keep your gallery code or print your editorial pass.",
      ticketCodeLabel: "PASS CODE",
      printTicket: "Print pass",
      closeModal: "Close",
    },
    atelier: {
      title: "My Curatorial Atelier",
      subtitle:
        "Create private rooms and save your favorite paintings from the archive. Powered by Zustand and /api/v1/collections.",
      createBoard: "Create new room",
      boardNamePlaceholder: "e.g. Shadows of the 17th Century",
      boardDescPlaceholder: "Short curatorial note (optional)",
      saveBoard: "Create room",
      deleteBoard: "Delete room",
      emptyBoardsTitle: "No curatorial rooms yet",
      emptyBoardsDesc:
        "Create a collection to organize your favorite gothic and nocturnal masterworks.",
      savedWorksHeading: "Works saved in your selection",
      emptyWorksDesc:
        "You have not bookmarked any artworks yet. Explore the archive and click the bookmark button on any painting.",
      removeWork: "Remove",
      exploreNow: "Explore archive",
      syncStatus: "Modular store active · Zustand + API v1",
    },
    journal: {
      title: "Journal of Shadow",
      subtitle:
        "Focused curatorial essays on gothic imagery, baroque chiaroscuro, symbolism, and nocturnal poetics.",
      minRead: "min read",
      issueLabel: "Issue",
      readEssay: "Read full essay",
      closeEssay: "Close essay",
    },
    legal: {
      demoNotice:
        "Cultural & software engineering showcase project. Every artwork image is verified Public Domain (CC0 1.0) with scholarly museum attribution.",
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms of Use & Demonstrative Notice",
      cookiesTitle: "Cookie & Storage Policy",
      attributionTitle: "CC0 License & Museum Attribution",
      manageCookies: "Manage cookies",
      bannerTitle: "Privacy, Cookies & Transparency",
      bannerDescription:
        "We use essential local storage to remember your theme, language, and curatorial rooms (zero ad trackers). Compliant with Costa Rica Law 8968 and GDPR.",
      acceptAll: "Accept preferences",
      essentialOnly: "Essential only",
      preferencesTitle: "Privacy Preferences",
      necessaryLabel: "Strictly necessary",
      necessaryDesc: "Language, My Atelier session, and API rate-limit safety.",
      preferencesLabel: "Editorial preferences",
      preferencesDesc:
        "Remembers your preferred theme (Chiaroscuro / Parchment) and view.",
      savePreferences: "Save preferences",
      lastUpdated: "Last updated: December 2026",
    },
    footer: {
      description:
        "Bilingual vintage curatorial archive dedicated to gothic art, chiaroscuro, and deep global painting.",
      explore: "Explore",
      legal: "Legal & CC0",
      architectureNote:
        "Modular Monolith · Next.js 15 · TypeScript · Zustand · Prisma + PostgreSQL",
      rights: "Software engineering & frontend craft showcase.",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
