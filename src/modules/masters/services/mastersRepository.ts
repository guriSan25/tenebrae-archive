import type { Locale } from "@/shared/i18n/config";
import type { LineageEra, MasterArtistDto } from "../model/masterTypes";

interface MasterRecord {
  slug: string;
  name: string;
  lifespan: { es: string; en: string };
  country: { es: string; en: string };
  era: Exclude<LineageEra, "all">;
  movementLabel: { es: string; en: string };
  epithet: { es: string; en: string };
  biography: { es: string; en: string };
  techniqueAndPalette: { es: string; en: string };
  legacyConnection: { es: string; en: string };
  iconicWorks: {
    es: Array<{
      title: string;
      year: string;
      history: string;
      visualSignature: string;
    }>;
    en: Array<{
      title: string;
      year: string;
      history: string;
      visualSignature: string;
    }>;
  };
  copyrightProtected: boolean;
  legalNote: { es: string; en: string };
  officialSourceLabel: { es: string; en: string };
  officialSourceUrl: string;
  archiveArtworkSlug?: string;
  previewImagePath?: string;
  accentHex: string;
}

const masterRecords: MasterRecord[] = [
  {
    slug: "zdzislaw-beksinski",
    name: "Zdzisław Beksiński",
    lifespan: { es: "1929 – 2005", en: "1929 – 2005" },
    country: { es: "Polonia (Sanok / Varsovia)", en: "Poland (Sanok / Warsaw)" },
    era: "contemporaryDark",
    movementLabel: {
      es: "Surrealismo Distópico & Arte Fantástico Oscuro",
      en: "Dystopian Surrealism & Dark Fantastic Art",
    },
    epithet: {
      es: "«Quiero pintar como si fotografiara los sueños.»",
      en: "“I wish to paint in such a manner as if I were photographing dreams.”",
    },
    biography: {
      es: "Formado inicialmente como arquitecto en Cracovia, Beksiński transitó de la fotografía experimental y la escultura a su célebre «Período Fantástico» (1964–1984). Rechazaba poner títulos a sus cuadros porque consideraba que las palabras limitaban la interpretación emocional del espectador. Pintaba casi siempre sobre tableros de fibra (masonite) al óleo, aislado en su estudio mientras escuchaba sinfonías de Mahler, Górecki y rock progresivo.",
      en: "Trained initially as an architect in Kraków, Beksiński moved from avant-garde photography and sculpture into his renowned 'Fantastic Period' (1964–1984). He famously refused to title his paintings, insisting that words narrowed the viewer's emotional encounter. He worked primarily in oil on masonite panels in quiet solitude, listening to Mahler, Górecki, and classical symphonies.",
    },
    techniqueAndPalette: {
      es: "Veladuras meticulosas al óleo sobre paneles rígidos, texturas orgánicas que funden hueso, piedra erosionada y niebla, bajo una paleta de ocres calcinados, ceniza, azul plomo y carmesí apagado.",
      en: "Meticulous oil glazes over rigid board, organic textures fusing weathered bone, crumbling stone, and mist across burnt ochre, ash gray, leaden blue, and muted crimson.",
    },
    legacyConnection: {
      es: "Heredero directo de las bóvedas imposibles de Giovanni Battista Piranesi y de la gravedad de Francisco de Goya; pilar absoluto del surrealismo oscuro contemporáneo.",
      en: "Direct heir to Giovanni Battista Piranesi's impossible vaults and Francisco de Goya's psychological gravity; a cornerstone of contemporary dark surrealism.",
    },
    iconicWorks: {
      es: [
        {
          title: "Sin título (Catedral gótica erosionada)",
          year: "1978",
          history:
            "Perteneciente a la cúspide de su Período Fantástico, imagina una arquitectura sagrada que parece haber crecido orgánicamente como un esqueleto gigantesco en un páramo deshabitado.",
          visualSignature:
            "Verticalidad abismal, luz rasante ámbar y textura mineral envejecida.",
        },
        {
          title: "Sin título (El Trompetista / Ciclo AA72)",
          year: "1972",
          history:
            "Una de sus composiciones más reconocidas: una figura solitaria y etérea en medio de un paisaje de ruinas y bruma, cargada de melancolía más que de terror explícito.",
          visualSignature:
            "Horizonte bajo, atmósfera de polvo suspendido y claroscuro delicado.",
        },
        {
          title: "Sin título (La Cruz en la Niebla)",
          year: "1984",
          history:
            "Explora la monumentalidad silenciosa y el contraste entre estructuras colosales y el vacío del cielo crepuscular, reflejando su sensibilidad arquitectónica.",
          visualSignature:
            "Escala ciclópea, tonos tierra calcinados y quietud fúnebre.",
        },
      ],
      en: [
        {
          title: "Untitled (Weathered Gothic Cathedral)",
          year: "1978",
          history:
            "From the height of his Fantastic Period, envisioning sacred gothic architecture grown organically like a colossal skeleton across an empty wasteland.",
          visualSignature:
            "Dizzying verticality, amber raking light, and mineral impasto.",
        },
        {
          title: "Untitled (The Trumpeter / AA72 Cycle)",
          year: "1972",
          history:
            "Among his most beloved visions: a solitary ghostly figure amidst mist and ruin, resonating with solemn melancholy rather than shock.",
          visualSignature:
            "Low horizon, suspended ash haze, and delicate chiaroscuro.",
        },
        {
          title: "Untitled (Cross in the Fog)",
          year: "1984",
          history:
            "Balances monumental silence with colossal weathered structures beneath a fading twilight sky, echoing his architectural roots.",
          visualSignature:
            "Cyclopean scale, scorched earth tones, and elegiac stillness.",
        },
      ],
    },
    copyrightProtected: true,
    legalNote: {
      es: "Obras protegidas por derechos de autor hasta 2076 (Museo Histórico de Sanok). Por respeto legal, NOCTURNE presenta únicamente historia y análisis crítico, con enlace directo a su museo oficial.",
      en: "Original artworks remain copyright-protected until 2076 (Historical Museum in Sanok). Out of strict legal respect, NOCTURNE presents original commentary with a direct link to the official museum.",
    },
    officialSourceLabel: {
      es: "Museo Histórico de Sanok (Colección Oficial)",
      en: "Historical Museum in Sanok (Official Collection)",
    },
    officialSourceUrl: "https://www.muzeum.sanok.pl",
    accentHex: "#A82E31",
  },
  {
    slug: "suguru-tanaka",
    name: "Suguru Tanaka",
    lifespan: { es: "Contemporáneo · Activo", en: "Contemporary · Active" },
    country: { es: "Japón", en: "Japan" },
    era: "contemporaryDark",
    movementLabel: {
      es: "Surrealismo Oscuro Contemporáneo & Neo-Gótico",
      en: "Contemporary Dark Surrealism & Neo-Gothic",
    },
    epithet: {
      es: "Arquitecturas opresivas, rojos viscerales y silencio existencial.",
      en: "Oppressive corridors, visceral crimson, and hushed existential dread.",
    },
    biography: {
      es: "Artista visual japonés reconocido internacionalmente por su imaginario inquietante que entrelaza arquitectura industrial imposible, espacios cerrados, siluetas fantasmales y una tensión silenciosa profundamente poética. Ha publicado libros de arte como «Silence Cosmo», ediciones oficiales en galerías independientes y colaboró creando la memorable galería de arte dentro del videojuego independiente «Yuppie Psycho».",
      en: "Japanese visual artist internationally acclaimed for an uncanny body of work weaving impossible architectural corridors, visceral crimson shadows, solitary silhouettes, and quiet poetic dread. He has published art books including 'Silence Cosmo', released official print editions, and created the haunting in-game art gallery for the acclaimed indie title 'Yuppie Psycho'.",
    },
    techniqueAndPalette: {
      es: "Dominio dramático del negro profundo y el rojo sangre opresivo, texturas granulosas desgastadas, perspectiva claustrofóbica y una quietud que recuerda al cine de horror atmosférico japonés.",
      en: "Commanding contrasts of abyssal black and oppressive crimson, weathered granular textures, claustrophobic perspective, and atmospheric stillness.",
    },
    legacyConnection: {
      es: "Conecta la tradición japonesa de la atmósfera nocturna (Hiroshige) con la tradición europea del surrealismo oscuro (Beksiński, Klinger y Redon).",
      en: "Bridges Japan's nocturnal atmospheric heritage (Hiroshige) with European dark surrealism (Beksiński, Klinger, and Redon).",
    },
    iconicWorks: {
      es: [
        {
          title: "Serie «Silence Cosmo» (Libro de Arte)",
          year: "Edición Contemporánea",
          history:
            "Recopilación de sus escenarios más oníricos y desolados: habitaciones interminables, sombras rojas y presencias silenciosas que invitan a contemplar la fragilidad humana.",
          visualSignature:
            "Rojos densos, grano analógico y contraste extremo.",
        },
        {
          title: "Galería de Arte en «Yuppie Psycho»",
          year: "2019",
          history:
            "Colaboración interactiva donde el jugador recorre una sala de museo surrealista habitada por las obras del artista, llevando la pintura oscura al medio digital interactivo.",
          visualSignature:
            "Narrativa espacial, misterio psicológico y estética neo-gótica.",
        },
      ],
      en: [
        {
          title: "“Silence Cosmo” Art Book Series",
          year: "Contemporary Edition",
          history:
            "Collects his most dreamlike and desolate rooms—endless corridors, crimson gloom, and hushed presences contemplating solitude.",
          visualSignature:
            "Dense crimson, analog grain, and stark negative space.",
        },
        {
          title: "In-Game Art Gallery for “Yuppie Psycho”",
          year: "2019",
          history:
            "An interactive collaboration letting players explore a surreal museum wing curated with Tanaka's unsettling works.",
          visualSignature:
            "Spatial storytelling, psychological mystery, and neo-gothic mood.",
        },
      ],
    },
    copyrightProtected: true,
    legalNote: {
      es: "Artista vivo con derechos de autor vigentes. NOCTURNE no aloja ni reproduce sus imágenes; esta ficha honra su trayectoria con enlace directo a su archivo oficial.",
      en: "Living artist with active copyright. NOCTURNE does not host or reproduce his artwork; this dossier honors his career with a direct link to his official archive.",
    },
    officialSourceLabel: {
      es: "Archivo Oficial de Suguru Tanaka (Tumblr)",
      en: "Suguru Tanaka Official Archive (Tumblr)",
    },
    officialSourceUrl: "https://doumyakutosi.tumblr.com",
    accentHex: "#7E1F22",
  },
  {
    slug: "giovanni-battista-piranesi",
    name: "Giovanni Battista Piranesi",
    lifespan: { es: "1720 – 1778", en: "1720 – 1778" },
    country: { es: "Italia (Venecia / Roma)", en: "Italy (Venice / Rome)" },
    era: "gothic",
    movementLabel: {
      es: "Arquitectura Visionaria & Pre-Gótico",
      en: "Visionary Architecture & Proto-Gothic",
    },
    epithet: {
      es: "El arquitecto de las prisiones imposibles y las ruinas sublimes.",
      en: "The architect of impossible prisons and sublime ruins.",
    },
    biography: {
      es: "Grabador, arqueólogo y arquitecto veneciano afincado en Roma. Aunque construyó muy pocos edificios físicos, sus más de mil aguafuertes —en especial las «Carceri d'Invenzione» (Prisiones Imaginarias)— redefinieron para siempre la estética gótica, el cine expresionista y el surrealismo arquitectónico de los siglos XIX y XX.",
      en: "Venetian printmaker, archaeologist, and architect settled in Rome. Though few physical buildings bore his name, over a thousand etchings—above all the 'Carceri d'Invenzione' (Imaginary Prisons)—forever shaped gothic literature, cinema, and dark surrealist architecture.",
    },
    techniqueAndPalette: {
      es: "Aguafuerte profundo y entrecruzado múltiple sobre papel verjurado, logrando negros aterciopelados y perspectivas vertiginosas.",
      en: "Deeply bitten etching and dense cross-hatching on heavy laid paper, achieving velvety blacks and vertiginous perspective.",
    },
    legacyConnection: {
      es: "Precursor directo de los mundos ciclópeos de Zdzisław Beksiński, M. C. Escher y la arquitectura gótica romántica.",
      en: "Direct ancestor of the cyclopean worlds of Zdzisław Beksiński, M. C. Escher, and romantic gothic design.",
    },
    iconicWorks: {
      es: [
        {
          title: "La Gran Rueda (Lámina IX de Carceri d'Invenzione)",
          year: "1761",
          history:
            "En la segunda edición de las Prisiones, Piranesi oscureció drásticamente las planchas, transformando arcadas clásicas en un abismo de cadenas, puentes y escaleras sin fin.",
          visualSignature: "Arcos colosales y sombras arquitectónicas densas.",
        },
      ],
      en: [
        {
          title: "The Giant Wheel (Plate IX, Carceri d'Invenzione)",
          year: "1761",
          history:
            "For the second state of the Prisons, Piranesi heavily darkened his copperplates, turning classical vaults into an abyss of endless stairs and colossal wheels.",
          visualSignature: "Monumental arches and deep etched shadow.",
        },
      ],
    },
    copyrightProtected: false,
    legalNote: {
      es: "Obras en Dominio Público (CC0 1.0). Puedes inspeccionar sus grabados directamente en el archivo de NOCTURNE.",
      en: "Public Domain (CC0 1.0) works—available to inspect directly inside the NOCTURNE archive.",
    },
    officialSourceLabel: {
      es: "Ver obra CC0 en The Art Institute of Chicago",
      en: "View CC0 record at The Art Institute of Chicago",
    },
    officialSourceUrl: "https://www.artic.edu/artworks/7364",
    archiveArtworkSlug: "piranesi-imaginary-prison",
    previewImagePath: "/images/artworks/piranesi-imaginary-prison.jpg",
    accentHex: "#946F32",
  },
  {
    slug: "francisco-de-zurbaran",
    name: "Francisco de Zurbarán",
    lifespan: { es: "1598 – 1664", en: "1598 – 1664" },
    country: { es: "España (Sevilla / Madrid)", en: "Spain (Seville / Madrid)" },
    era: "baroque",
    movementLabel: {
      es: "Tenebrismo & Claroscuro Barroco",
      en: "Spanish Tenebrism & Baroque Chiaroscuro",
    },
    epithet: {
      es: "El escultor del silencio y la penumbra absoluta.",
      en: "The sculptor of silence and absolute tenebrist shadow.",
    },
    biography: {
      es: "Maestro del Siglo de Oro español contemporáneo de Velázquez. Zurbarán perfeccionó un claroscuro austero donde fondos completamente negros aislaban figuras y telas blancas con una nitidez casi sobrenatural.",
      en: "Spanish Golden Age master and contemporary of Velázquez. Zurbarán perfected an austere chiaroscuro where pitch-black voids isolated sculptural figures and ivory drapery with uncanny stillness.",
    },
    techniqueAndPalette: {
      es: "Iluminación lateral intensa sobre fondos de negro humo y tierras tostadas, contrastados con blancos cálidos y ocres minerales.",
      en: "Stark lateral illumination against lampblack and burnt umber grounds, contrasted with warm ivory and mineral ochres.",
    },
    legacyConnection: {
      es: "Demostró que el vacío oscuro puede ser el elemento más poderoso de una composición pictórica.",
      en: "Proved that an empty dark ground can be the most emotionally commanding element in a composition.",
    },
    iconicWorks: {
      es: [
        {
          title: "La Crucifixión",
          year: "1627",
          history:
            "Pintada para el convento de San Pablo el Real en Sevilla, causó asombro desde el siglo XVII porque la figura parecía esculpida en relieve real dentro de la capilla oscura.",
          visualSignature: "Vacío absoluto, luz rasante y pliegues escultóricos.",
        },
      ],
      en: [
        {
          title: "The Crucifixion",
          year: "1627",
          history:
            "Painted for the Dominican monastery of San Pablo el Real in Seville, celebrated since the 17th century for its lifelike sculptural illusion inside a darkened chapel.",
          visualSignature: "Total dark void, raking light, and crisp drapery.",
        },
      ],
    },
    copyrightProtected: false,
    legalNote: {
      es: "Obras en Dominio Público (CC0 1.0) disponibles en nuestro archivo.",
      en: "Public Domain (CC0 1.0) works available directly inside our archive.",
    },
    officialSourceLabel: {
      es: "Ver obra CC0 en The Art Institute of Chicago",
      en: "View CC0 record at The Art Institute of Chicago",
    },
    officialSourceUrl: "https://www.artic.edu/artworks/80084",
    archiveArtworkSlug: "zurbaran-chiaroscuro",
    previewImagePath: "/images/artworks/zurbaran-chiaroscuro.jpg",
    accentHex: "#6D8F7B",
  },
  {
    slug: "dante-gabriel-rossetti",
    name: "Dante Gabriel Rossetti",
    lifespan: { es: "1828 – 1882", en: "1828 – 1882" },
    country: { es: "Reino Unido (Londres)", en: "United Kingdom (London)" },
    era: "gothic",
    movementLabel: {
      es: "Prerrafaelismo & Romanticismo Gótico",
      en: "Pre-Raphaelite & Gothic Romanticism",
    },
    epithet: {
      es: "Poesía medieval, duelo carmesí y atmósferas etéreas.",
      en: "Medieval verse, crimson mourning, and ethereal stillness.",
    },
    biography: {
      es: "Pintor, poeta y cofundador de la Hermandad Prerrafaelita. Tras la muerte de su esposa y musa Elizabeth Siddal, su pintura evolucionó hacia retratos melancólicos envueltos en simbolismo gótico, literatura de Dante y colores crepusculares.",
      en: "Painter, poet, and co-founder of the Pre-Raphaelite Brotherhood. Following the loss of his wife and muse Elizabeth Siddal, his canvases deepened into melancholic gothic visions rooted in Dante's poetry.",
    },
    techniqueAndPalette: {
      es: "Veladuras vaporosas en carmesí, verde musgo y oro viejo, difuminando los bordes para generar sensación de ensoñación.",
      en: "Soft atmospheric glazes in crimson, moss green, and tarnished gold, dissolving contours into dreamlike haze.",
    },
    legacyConnection: {
      es: "Puente esencial entre el medievalismo romántico y el simbolismo melancólico europeo.",
      en: "A vital bridge between romantic medievalism and late nineteenth-century dark symbolism.",
    },
    iconicWorks: {
      es: [
        {
          title: "Beata Beatrix",
          year: "1871–72",
          history:
            "Elegía pintada en memoria de Elizabeth Siddal, donde cada símbolo —la paloma carmesí, la amapola blanca, el reloj de sol— marca la frontera entre la vida y el sueño.",
          visualSignature: "Bruma cálida, simbolismo literario y serenidad fúnebre.",
        },
      ],
      en: [
        {
          title: "Beata Beatrix",
          year: "1871–72",
          history:
            "A memorial elegy for Elizabeth Siddal in which every emblem—crimson dove, pale poppy, and sundial—marks the threshold between life and vision.",
          visualSignature: "Warm twilight haze and poetic symbolism.",
        },
      ],
    },
    copyrightProtected: false,
    legalNote: {
      es: "Obras en Dominio Público (CC0 1.0) disponibles en nuestro archivo.",
      en: "Public Domain (CC0 1.0) works available directly inside our archive.",
    },
    officialSourceLabel: {
      es: "Ver obra CC0 en The Art Institute of Chicago",
      en: "View CC0 record at The Art Institute of Chicago",
    },
    officialSourceUrl: "https://www.artic.edu/artworks/16551",
    archiveArtworkSlug: "rossetti-gothic",
    previewImagePath: "/images/artworks/rossetti-gothic.jpg",
    accentHex: "#8F2222",
  },
  {
    slug: "gustave-moreau",
    name: "Gustave Moreau",
    lifespan: { es: "1826 – 1898", en: "1826 – 1898" },
    country: { es: "Francia (París)", en: "France (Paris)" },
    era: "symbolism",
    movementLabel: {
      es: "Simbolismo & Mitología Crepuscular",
      en: "Symbolism & Twilight Mythology",
    },
    epithet: {
      es: "«Solo creo en lo que no veo y únicamente en lo que siento.»",
      en: "“I believe only in what I do not see, and solely in what I feel.”",
    },
    biography: {
      es: "Figura central del Simbolismo francés, Moreau transformó los mitos clásicos en visiones sombrías, silenciosas y minuciosas. Su casa-taller en París se convirtió en uno de los museos más atmosféricos del mundo.",
      en: "A founding voice of French Symbolism, Moreau transformed ancient myths into solemn, jewel-encrusted twilight visions. His Parisian studio remains one of the world's most atmospheric museums.",
    },
    techniqueAndPalette: {
      es: "Superficies ricas en empastes, ocres sulfurosos, rojos oscuros y detalles arquitectónicos casi visionarios.",
      en: "Rich impasto surfaces, sulfurous ochres, deep reds, and visionary architectural ruins.",
    },
    legacyConnection: {
      es: "Abrió la puerta para que la pintura priorizara el mundo interior y lo inquietante sobre el realismo literal.",
      en: "Opened the path for painting to prize inner mystery and psychological dread over literal realism.",
    },
    iconicWorks: {
      es: [
        {
          title: "Hércules y la Hidra de Lerna",
          year: "1875–76",
          history:
            "En lugar de mostrar acción frenética, Moreau presenta un acantilado sembrado de restos bajo un cielo denso donde héroe y monstruo se observan en silencio mortal.",
          visualSignature: "Cielos ocres, tensión inmóvil y detalle hipnótico.",
        },
      ],
      en: [
        {
          title: "Hercules and the Lernaean Hydra",
          year: "1875–76",
          history:
            "Instead of frantic motion, Moreau stages a bone-strewn cliff beneath bruised skies where hero and serpent lock eyes in deadly hush.",
          visualSignature: "Ochre twilight, frozen tension, and intricate texture.",
        },
      ],
    },
    copyrightProtected: false,
    legalNote: {
      es: "Obras en Dominio Público (CC0 1.0) disponibles en nuestro archivo.",
      en: "Public Domain (CC0 1.0) works available directly inside our archive.",
    },
    officialSourceLabel: {
      es: "Ver obra CC0 en The Art Institute of Chicago",
      en: "View CC0 record at The Art Institute of Chicago",
    },
    officialSourceUrl: "https://www.artic.edu/artworks/20579",
    archiveArtworkSlug: "moreau-symbolist",
    previewImagePath: "/images/artworks/moreau-symbolist.jpg",
    accentHex: "#C8A45D",
  },
];

export function listMasters(
  locale: Locale,
  era: LineageEra = "all",
): MasterArtistDto[] {
  const filtered =
    era === "all"
      ? masterRecords
      : masterRecords.filter((item) => item.era === era);

  return filtered.map((record) => ({
    slug: record.slug,
    name: record.name,
    lifespan: record.lifespan[locale],
    country: record.country[locale],
    era: record.era,
    movementLabel: record.movementLabel[locale],
    epithet: record.epithet[locale],
    biography: record.biography[locale],
    techniqueAndPalette: record.techniqueAndPalette[locale],
    legacyConnection: record.legacyConnection[locale],
    iconicWorks: record.iconicWorks[locale],
    copyrightProtected: record.copyrightProtected,
    legalNote: record.legalNote[locale],
    officialSourceLabel: record.officialSourceLabel[locale],
    officialSourceUrl: record.officialSourceUrl,
    archiveArtworkSlug: record.archiveArtworkSlug,
    previewImagePath: record.previewImagePath,
    accentHex: record.accentHex,
  }));
}
