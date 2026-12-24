export interface SeedArtworkRecord {
  slug: string;
  catalogueCode: string;
  titleEs: string;
  titleEn: string;
  artist: string;
  artistNationality: string;
  yearDisplay: string;
  yearSort: number;
  century: string;
  movement: string;
  mood: string;
  mediumEs: string;
  mediumEn: string;
  dimensions: string;
  museum: string;
  originRegion: string;
  dominantColorHex: string;
  dominantColorKey: string;
  orientation: "portrait" | "landscape";
  imagePath: string;
  sourceUrl: string;
  license: string;
  summaryEs: string;
  summaryEn: string;
  curatorialNoteEs: string;
  curatorialNoteEn: string;
  featured: boolean;
}

export interface SeedExhibitionRecord {
  slug: string;
  code: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  curatorEs: string;
  curatorEn: string;
  galleryHallEs: string;
  galleryHallEn: string;
  dateRangeEs: string;
  dateRangeEn: string;
  descriptionEs: string;
  descriptionEn: string;
  coverImagePath: string;
  totalSeats: number;
  reservedSeats: number;
  status: string;
}

export interface SeedEssayRecord {
  slug: string;
  issueNumber: string;
  titleEs: string;
  titleEn: string;
  excerptEs: string;
  excerptEn: string;
  bodyEs: string;
  bodyEn: string;
  categoryEs: string;
  categoryEn: string;
  readingTime: number;
  publishedDate: string;
  coverImage: string;
}

export const seedArtworks: SeedArtworkRecord[] = [
  {
    slug: "nocturne-cathedral-ash",
    catalogueCode: "NOC-2026-01",
    titleEs: "Catedral de Ceniza",
    titleEn: "Cathedral of Ash",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "solemn",
    mediumEs: "Estudio pictórico digital · Textura de óleo y craquelado",
    mediumEn: "Original digital oil study · Impasto & craquelure finish",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#7A5B3A",
    dominantColorKey: "sepia",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-cathedral-ash.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Catedral gótica monumental erosionada en piedra y bronce sobre un valle de ceniza bajo un crepúsculo carmesí, inspirada en la tradición del surrealismo oscuro europeo.",
    summaryEn:
      "A monumental weathered gothic cathedral rising from an ash valley beneath a bruised crimson twilight—an original study inspired by European dark surrealism.",
    curatorialNoteEs:
      "Estudio original creado exclusivamente para NOCTURNE en diálogo con la monumentalidad arquitectónica y desolada del surrealismo oscuro contemporáneo (evocando la atmósfera de Zdzisław Beksiński sin reproducir obra ajena).",
    curatorialNoteEn:
      "An original study created exclusively for NOCTURNE in dialogue with the desolate architectural monumentality of dark surrealism—evoking the lineage of Zdzisław Beksiński while remaining 100% original.",
    featured: true,
  },
  {
    slug: "nocturne-mist-sentinel",
    catalogueCode: "NOC-2026-02",
    titleEs: "Centinela de la Niebla",
    titleEn: "Sentinel of the Mist",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "melancholic",
    mediumEs: "Estudio pictórico digital · Veladuras atmosféricas",
    mediumEn: "Original digital oil study · Atmospheric glazes",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#31424A",
    dominantColorKey: "patina",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-mist-sentinel.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Una figura velada frente a un lago negro como espejo, envuelta en bruma plateada, cipreses esqueléticos y el fulgor lejano de una linterna.",
    summaryEn:
      "A solitary veiled figure before a black mirror lake, wrapped in silver mist, skeletal cypresses, and a distant lantern glow.",
    curatorialNoteEs:
      "Estudio original creado para NOCTURNE que explora la quietud inquietante, la melancolía poética y el espacio negativo neogótico presentes en la sensibilidad contemporánea japonesa-europea (como Suguru Tanaka).",
    curatorialNoteEn:
      "An original NOCTURNE study exploring uncanny stillness, poetic melancholy, and neo-gothic negative space reminiscent of contemporary Japanese-European dark art (such as Suguru Tanaka).",
    featured: true,
  },
  {
    slug: "nocturne-monolith-veil",
    catalogueCode: "NOC-2026-03",
    titleEs: "Monolito del Velo",
    titleEn: "Monolith of the Veil",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "mystical",
    mediumEs: "Estudio pictórico digital · Claroscuro y óleo",
    mediumEn: "Original digital oil study · Chiaroscuro impasto",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#2B2825",
    dominantColorKey: "obsidian",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-monolith-veil.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Un monolito orgánico fisurado como costillas de piedra en un páramo silencioso donde la luz lunar atraviesa nubes sepia y carbón.",
    summaryEn:
      "A towering organic stone monolith split like weathered ribs across a silent wasteland under charcoal clouds and pale moonlight.",
    curatorialNoteEs:
      "Construido sobre tonos ceniza y sepia envejecido, este estudio indaga en la frontera surrealista entre la anatomía y la arquitectura olvidada.",
    curatorialNoteEn:
      "Built on ash gray and antique sepia tones, this study explores the surrealist boundary between weathered anatomy and forgotten architecture.",
    featured: false,
  },
  {
    slug: "nocturne-abyss-stairway",
    catalogueCode: "NOC-2026-04",
    titleEs: "Escalinata hacia el Abismo Áureo",
    titleEn: "Stairway to the Amber Abyss",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "dramatic",
    mediumEs: "Estudio pictórico digital · Arquitectura visionaria",
    mediumEn: "Original digital oil study · Visionary architecture",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#9A7440",
    dominantColorKey: "gold",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-abyss-stairway.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Bóvedas góticas colosales y una escalera en espiral que desciende hacia una bruma dorada, puente entre Piranesi y el surrealismo oscuro.",
    summaryEn:
      "Colossal soot-black gothic vaults and a spiral stone stair descending into luminous amber fog—bridging Piranesi and dark surrealism.",
    curatorialNoteEs:
      "La verticalidad imposible y los haces de luz polvorienta retoman la herencia directa de las Carceri de Piranesi llevada a una escala onírica.",
    curatorialNoteEn:
      "Impossible vertical scale and dusty chiaroscuro beams extend Piranesi's Carceri lineage into a dreamlike architectural abyss.",
    featured: true,
  },
  {
    slug: "nocturne-withered-bloom",
    catalogueCode: "NOC-2026-05",
    titleEs: "Floración Marchita en Mármol",
    titleEn: "Withered Bloom in Marble",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "melancholic",
    mediumEs: "Estudio pictórico digital · Vanitas y claroscuro",
    mediumEn: "Original digital oil study · Vanitas chiaroscuro",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#7E2025",
    dominantColorKey: "crimson",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-withered-bloom.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Naturaleza muerta neo-gótica: rosas carmesí marchitas y lirios de porcelana surgiendo de mármol agrietado entre humo y penumbra.",
    summaryEn:
      "A neo-gothic vanitas study of wilted crimson roses and porcelain lilies rising from fractured marble amidst velvet shadow.",
    curatorialNoteEs:
      "Reinterpreta la tradición barroca de la vanitas con una sensibilidad íntima, frágil y oscura donde la decadencia se convierte en belleza silenciosa.",
    curatorialNoteEn:
      "Reinterprets baroque vanitas through a fragile, intimate dark lens where quiet decay becomes luminous beauty.",
    featured: false,
  },
  {
    slug: "nocturne-eclipse-marsh",
    catalogueCode: "NOC-2026-06",
    titleEs: "Puente del Eclipse",
    titleEn: "Bridge of the Eclipse",
    artist: "NOCTURNE Atelier (Estudio Original)",
    artistNationality: "Global Digital Study",
    yearDisplay: "2026",
    yearSort: 2026,
    century: "21st",
    movement: "darkSurrealism",
    mood: "nocturnal",
    mediumEs: "Estudio pictórico digital · Paisaje nocturno",
    mediumEn: "Original digital oil study · Nocturnal oil landscape",
    dimensions: "Estudio Digital · 3:4",
    museum: "NOCTURNE Original Studies",
    originRegion: "Global",
    dominantColorHex: "#202A34",
    dominantColorKey: "indigo",
    orientation: "portrait",
    imagePath: "/images/artworks/nocturne-eclipse-marsh.jpg",
    sourceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    license: "Original NOCTURNE Study (CC0)",
    summaryEs:
      "Un puente medieval anegado reflejado sobre aguas de obsidiana bajo una luna eclipsada y ramas retorcidas en el horizonte ámbar.",
    summaryEn:
      "A flooded medieval stone bridge mirrored in obsidian water beneath a veiled eclipse moon and gnarled willow silhouettes.",
    curatorialNoteEs:
      "Combina el silencio lacustre del romanticismo oscuro con una geometría melancólica que invita a cruzar hacia lo desconocido.",
    curatorialNoteEn:
      "Blends the hushed stillness of dark romanticism with melancholic reflections inviting the viewer across an uncanny threshold.",
    featured: false,
  },
  {
    slug: "piranesi-imaginary-prison",
    catalogueCode: "NOC-1761-19",
    titleEs: "La Gran Rueda (Lámina IX de «Prisiones Imaginarias»)",
    titleEn: "The Giant Wheel, Plate 9 from Imaginary Prisons (Carceri)",
    artist: "Giovanni Battista Piranesi",
    artistNationality: "Italy",
    yearDisplay: "1761",
    yearSort: 1761,
    century: "18th",
    movement: "gothic",
    mood: "dramatic",
    mediumEs: "Aguafuerte y grabado sobre papel verjurado",
    mediumEn: "Etching and engraving on heavy ivory laid paper",
    dimensions: "54.5 × 40.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Italy",
    dominantColorHex: "#4A3F34",
    dominantColorKey: "sepia",
    orientation: "portrait",
    imagePath: "/images/artworks/piranesi-imaginary-prison.jpg",
    sourceUrl: "https://www.artic.edu/artworks/7364",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Arcos monumentales, pasarelas imposibles y ruedas gigantescas: la obra precursora directa de las arquitecturas laberínticas del surrealismo oscuro.",
    summaryEn:
      "Monumental arches, impossible catwalks, and colossal wheels—the direct eighteenth-century ancestor of dark surrealist labyrinths.",
    curatorialNoteEs:
      "Las Carceri d'Invenzione de Piranesi fundaron el imaginario de las estructuras ciclópeas y opresivas que siglos después resonarían en el arte fantástico oscuro y en Zdzisław Beksiński.",
    curatorialNoteEn:
      "Piranesi's Carceri d'Invenzione invented the vocabulary of towering, uncanny labyrinths that echoed centuries later in dark surrealism and Zdzisław Beksiński.",
    featured: false,
  },
  {
    slug: "klinger-dark-etching",
    catalogueCode: "NOC-1884-20",
    titleEs: "Abandonada (Lámina V de «Una Vida»)",
    titleEn: "Abandoned, Plate Five from A Life",
    artist: "Max Klinger",
    artistNationality: "Germany",
    yearDisplay: "1884",
    yearSort: 1884,
    century: "19th",
    movement: "symbolism",
    mood: "melancholic",
    mediumEs: "Aguafuerte y aguatinta en tinta marrón oscura",
    mediumEn: "Etching and aquatint in dark brown and reddish-orange ink",
    dimensions: "27.4 × 42.4 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Germany",
    dominantColorHex: "#3C2D25",
    dominantColorKey: "sepia",
    orientation: "landscape",
    imagePath: "/images/artworks/klinger-dark-etching.jpg",
    sourceUrl: "https://www.artic.edu/artworks/119424",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Aguatinta simbolista alemana cargada de soledad psicológica y sombras densas, precursora del surrealismo europeo del siglo XX.",
    summaryEn:
      "German Symbolist aquatint steeped in psychological solitude and velvety ink shadow—an acclaimed forerunner of twentieth-century surrealism.",
    curatorialNoteEs:
      "Max Klinger fue admirado por los surrealistas por convertir el grabado en un espacio de tensión emocional cruda y silencio inquietante.",
    curatorialNoteEn:
      "Admired by the Surrealists, Max Klinger transformed printmaking into a theatre of raw psychological tension and eerie stillness.",
    featured: false,
  },
  {
    slug: "zurbaran-chiaroscuro",
    catalogueCode: "NOC-1627-01",
    titleEs: "La Crucifixión",
    titleEn: "The Crucifixion",
    artist: "Francisco de Zurbarán",
    artistNationality: "Spain",
    yearDisplay: "1627",
    yearSort: 1627,
    century: "17th",
    movement: "chiaroscuro",
    mood: "solemn",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "290.3 × 165.5 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Spain",
    dominantColorHex: "#1E1916",
    dominantColorKey: "obsidian",
    orientation: "portrait",
    imagePath: "/images/artworks/zurbaran-chiaroscuro.jpg",
    sourceUrl: "https://www.artic.edu/artworks/80084",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Obra cumbre del tenebrismo español: una figura escultórica emergiendo del vacío absoluto bajo un haz de luz lateral implacable.",
    summaryEn:
      "A pinnacle of Spanish tenebrism: a sculptural figure emerging from absolute darkness under a stark raking light.",
    curatorialNoteEs:
      "Zurbarán elimina todo paisaje para confrontar al espectador con el silencio de la penumbra. Los pliegues blancos del paño absorben la luz con precisión casi arquitectónica, convirtiendo la oscuridad en un espacio contemplativo.",
    curatorialNoteEn:
      "Zurbarán strips away all scenery to confront the viewer with quiet shadow. Every fold of ivory drapery catches the raking beam with sculptural precision, turning darkness itself into an architectural sanctuary.",
    featured: true,
  },
  {
    slug: "rossetti-gothic",
    catalogueCode: "NOC-1871-02",
    titleEs: "Beata Beatrix",
    titleEn: "Beata Beatrix",
    artist: "Dante Gabriel Rossetti",
    artistNationality: "England",
    yearDisplay: "1871–72",
    yearSort: 1871,
    century: "19th",
    movement: "gothic",
    mood: "melancholic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "87.5 × 69.3 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "England",
    dominantColorHex: "#7A2825",
    dominantColorKey: "crimson",
    orientation: "portrait",
    imagePath: "/images/artworks/rossetti-gothic.jpg",
    sourceUrl: "https://www.artic.edu/artworks/16551",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Elegía prerrafaelita bañada en bruma carmesí y verde musgo, símbolo del tránsito entre la vigilia, el duelo y la eternidad.",
    summaryEn:
      "A Pre-Raphaelite elegy steeped in crimson haze and mossy green, capturing the liminal threshold between grief and transcendence.",
    curatorialNoteEs:
      "Inspirada en la Vita Nuova de Dante y pintada en memoria de Elizabeth Siddal, la composición teje símbolos góticos —la paloma carmesí, la amapola, el reloj de sol— dentro de una atmósfera etérea e hipnótica.",
    curatorialNoteEn:
      "Inspired by Dante's Vita Nuova and painted in memory of Elizabeth Siddal, the canvas weaves gothic emblems—a crimson dove, a pale poppy, a shadowed sundial—into a hauntingly serene trance.",
    featured: true,
  },
  {
    slug: "whistler-nocturne",
    catalogueCode: "NOC-1872-03",
    titleEs: "Nocturno: Azul y Oro — Aguas de Southampton",
    titleEn: "Nocturne: Blue and Gold—Southampton Water",
    artist: "James McNeill Whistler",
    artistNationality: "United States",
    yearDisplay: "1872",
    yearSort: 1872,
    century: "19th",
    movement: "nocturne",
    mood: "nocturnal",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "51.0 × 76.7 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "United Kingdom",
    dominantColorHex: "#203040",
    dominantColorKey: "indigo",
    orientation: "landscape",
    imagePath: "/images/artworks/whistler-nocturne.jpg",
    sourceUrl: "https://www.artic.edu/artworks/56905",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Sinfonía visual de niebla azul profundo y destellos dorados sobre el agua nocturna, donde el horizonte casi se disuelve.",
    summaryEn:
      "A visual symphony of deep indigo mist and muted gold reflections over night water where sea and sky merge.",
    curatorialNoteEs:
      "Whistler tomó el término musical 'Nocturno' para emancipar la pintura de la anécdota literal. Finísimas veladuras traslúcidas crean un silencio húmedo que dio nombre e inspiración a nuestro archivo.",
    curatorialNoteEn:
      "Whistler borrowed the musical term 'Nocturne' to free painting from literal storytelling. Thin translucent glazes build a hushed, atmospheric twilight that inspires the spirit of this archive.",
    featured: true,
  },
  {
    slug: "moreau-symbolist",
    catalogueCode: "NOC-1875-04",
    titleEs: "Hércules y la Hidra de Lerna",
    titleEn: "Hercules and the Lernaean Hydra",
    artist: "Gustave Moreau",
    artistNationality: "France",
    yearDisplay: "1875–76",
    yearSort: 1875,
    century: "19th",
    movement: "symbolism",
    mood: "mystical",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "179.3 × 154.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#8C6D3F",
    dominantColorKey: "gold",
    orientation: "portrait",
    imagePath: "/images/artworks/moreau-symbolist.jpg",
    sourceUrl: "https://www.artic.edu/artworks/20579",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Mitología crepuscular cargada de tensión interior: un paisaje desolado bajo un cielo ocre donde el mito se vuelve visión gótica.",
    summaryEn:
      "Twilight mythology charged with quiet dread: a desolate crag under bruised ochre skies where legend becomes gothic vision.",
    curatorialNoteEs:
      "A diferencia de las batallas académicas ruidosas, Moreau detiene el instante previo al combate en un silencio mineral. Sus tonos sulfurosos y detalles casi joyeros anticipan el simbolismo oscuro de fin de siglo.",
    curatorialNoteEn:
      "Rather than loud academic action, Moreau freezes the ominous hush before conflict. Sulfurous golds and jewel-like textures define late nineteenth-century dark symbolism.",
    featured: true,
  },
  {
    slug: "dore-gothic",
    catalogueCode: "NOC-1865-05",
    titleEs: "Escena Alpina",
    titleEn: "Alpine Scene",
    artist: "Gustave Doré",
    artistNationality: "France",
    yearDisplay: "1865",
    yearSort: 1865,
    century: "19th",
    movement: "romanticism",
    mood: "dramatic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "195.5 × 130.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#2F3D34",
    dominantColorKey: "patina",
    orientation: "portrait",
    imagePath: "/images/artworks/dore-gothic.jpg",
    sourceUrl: "https://www.artic.edu/artworks/28146",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Abismos rocosos, brumas ascendentes y pinos retorcidos pintados por el maestro visionario del romanticismo gótico europeo.",
    summaryEn:
      "Towering crags, rising mist, and gnarled pines painted by the visionary master of European gothic romanticism.",
    curatorialNoteEs:
      "Conocido por ilustrar la Divina Comedia y El Cuervo, Doré traslada al gran formato al óleo la escala sublime de la naturaleza: aquí el ser humano es diminuto frente a la arquitectura sombría de la montaña.",
    curatorialNoteEn:
      "Renowned for illustrating Dante's Inferno and Poe's The Raven, Doré brings sublime scale to monumental oil painting—dwarfing human presence beneath brooding mountain shadows.",
    featured: true,
  },
  {
    slug: "ribera-baroque",
    catalogueCode: "NOC-1630-06",
    titleEs: "San Pedro Penitente",
    titleEn: "Penitent Saint Peter",
    artist: "Jusepe de Ribera",
    artistNationality: "Spain",
    yearDisplay: "c. 1630",
    yearSort: 1630,
    century: "17th",
    movement: "chiaroscuro",
    mood: "solemn",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "126.5 × 97.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Spain / Italy",
    dominantColorHex: "#3A2D22",
    dominantColorKey: "sepia",
    orientation: "portrait",
    imagePath: "/images/artworks/ribera-baroque.jpg",
    sourceUrl: "https://www.artic.edu/artworks/120172",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Naturalismo crudo y tenebrismo caravaggista: arrugas, manos entrelazadas y emoción profunda talladas entre sombras densas.",
    summaryEn:
      "Raw naturalism and Caravaggesque tenebrism: weathered skin, clasped hands, and quiet anguish carved out of dense shadow.",
    curatorialNoteEs:
      "Activo en Nápoles, Ribera llevó el dramatismo del claroscuro a una honestidad táctil inigualable. La pincelada pastosa acentúa la vulnerabilidad humana sin idealizaciones.",
    curatorialNoteEn:
      "Working in Naples, Ribera pushed chiaroscuro to startling tactile honesty. Thick impasto highlights catch every contour of emotion without idealized distance.",
    featured: true,
  },
  {
    slug: "el-greco-assumption",
    catalogueCode: "NOC-1577-07",
    titleEs: "La Asunción de la Virgen",
    titleEn: "The Assumption of the Virgin",
    artist: "El Greco (Doménikos Theotokópoulos)",
    artistNationality: "Greece / Spain",
    yearDisplay: "1577–79",
    yearSort: 1577,
    century: "16th",
    movement: "chiaroscuro",
    mood: "dramatic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "403.2 × 211.8 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Spain",
    dominantColorHex: "#7E242A",
    dominantColorKey: "crimson",
    orientation: "portrait",
    imagePath: "/images/artworks/el-greco-assumption.jpg",
    sourceUrl: "https://www.artic.edu/artworks/87479",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Figuras estilizadas, cielos eléctricos y ropajes carmesí en una monumental visión manierista pintada en Toledo.",
    summaryEn:
      "Elongated figures, electric skies, and glowing crimson drapery in a monumental Mannerist vision painted in Toledo.",
    curatorialNoteEs:
      "Primera gran obra de El Greco tras llegar a España: su tensión vertical, los contrastes ácidos y la espiritualidad febril marcaron para siempre el imaginario del arte profundo europeo.",
    curatorialNoteEn:
      "El Greco's first monumental commission in Spain fuses Byzantine intensity with Venetian color, stretching space vertically into an incandescent spiritual crescendo.",
    featured: false,
  },
  {
    slug: "mucha-nouveau",
    catalogueCode: "NOC-1896-08",
    titleEs: "Zodiaco («La Plume»)",
    titleEn: 'Zodiaque ("La Plume")',
    artist: "Alphonse Marie Mucha",
    artistNationality: "Czech Republic",
    yearDisplay: "1896–97",
    yearSort: 1896,
    century: "19th",
    movement: "decadent",
    mood: "mystical",
    mediumEs: "Litografía a color sobre papel avitelado",
    mediumEn: "Color lithograph on tan wove paper",
    dimensions: "63.0 × 47.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Czech Republic / France",
    dominantColorHex: "#B58D4E",
    dominantColorKey: "gold",
    orientation: "portrait",
    imagePath: "/images/artworks/mucha-nouveau.jpg",
    sourceUrl: "https://www.artic.edu/artworks/111986",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Icono del Art Nouveau esotérico: perfiles áureos, ornamento astronómico y líneas sinuosas impresas sobre papel antiguo.",
    summaryEn:
      "An icon of esoteric Art Nouveau: gilded profiles, zodiacal halos, and sinuous linework printed on warm antique stock.",
    curatorialNoteEs:
      "Mucha transformó el cartel impreso en objeto sagrado de bolsillo. La geometría celestial y las filigranas doradas demuestran cómo el diseño gráfico vintage puede sostener una densidad simbólica intacta.",
    curatorialNoteEn:
      "Mucha elevated printmaking into portable ornament. Celestial geometry and gilded filigree demonstrate how vintage graphic craft sustains enduring symbolic weight.",
    featured: false,
  },
  {
    slug: "redon-nocturne",
    catalogueCode: "NOC-1903-09",
    titleEs: "Nubes de Flores",
    titleEn: "Flower Clouds",
    artist: "Odilon Redon",
    artistNationality: "France",
    yearDisplay: "c. 1903",
    yearSort: 1903,
    century: "20th",
    movement: "symbolism",
    mood: "mystical",
    mediumEs: "Pastel sobre papel gris azulado",
    mediumEn: "Pastel on blue-gray wove paper",
    dimensions: "44.5 × 54.2 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#4D5F6A",
    dominantColorKey: "indigo",
    orientation: "landscape",
    imagePath: "/images/artworks/redon-nocturne.jpg",
    sourceUrl: "https://www.artic.edu/artworks/76395",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Una barca silenciosa a la deriva frente a una nube espectral de pigmento: el paso de Redon desde sus 'Noirs' al sueño cromático.",
    summaryEn:
      "A lone vessel drifting beneath a spectral bloom of pastel pigment—bridging Redon's dark 'Noirs' with dreamlike color.",
    curatorialNoteEs:
      "Tras décadas trabajando exclusivamente en carbón y litografías oscuras, Redon conservó el misterio en el color pastel: cada flor flotante parece una aparición suspendida sobre el mar.",
    curatorialNoteEn:
      "After decades devoted to charcoal and black lithography, Redon carried the same nocturnal mystery into pastel—turning floating blossoms into an apparition above calm waters.",
    featured: false,
  },
  {
    slug: "piranesi-carceri",
    catalogueCode: "NOC-1763-10",
    titleEs: "Vista del Ponte Lugano sobre el Anio",
    titleEn: "View of Ponte Lugano on the Anio, from Views of Rome",
    artist: "Giovanni Battista Piranesi",
    artistNationality: "Italy",
    yearDisplay: "1763",
    yearSort: 1763,
    century: "18th",
    movement: "gothic",
    mood: "melancholic",
    mediumEs: "Aguafuerte sobre papel verjurado marfil",
    mediumEn: "Etching on heavy ivory laid paper",
    dimensions: "45.2 × 66.1 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Italy",
    dominantColorHex: "#5C4D3E",
    dominantColorKey: "sepia",
    orientation: "landscape",
    imagePath: "/images/artworks/piranesi-carceri.jpg",
    sourceUrl: "https://www.artic.edu/artworks/19",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Ruinas romanas devoradas por la vegetación y grabadas en tinta profunda: arquitectura sublime precursora de la sensibilidad gótica.",
    summaryEn:
      "Ancient Roman masonry overtaken by wild foliage in deep etched ink—sublime ruins that shaped the gothic imagination.",
    curatorialNoteEs:
      "Los grabados de Piranesi definieron la poética de la ruina durante el siglo XVIII y XIX. Sus sombras entrecruzadas dotan a la piedra antigua de una presencia melancólica y casi teatral.",
    curatorialNoteEn:
      "Piranesi's etchings forged the eighteenth-century poetics of ruin. Dense cross-hatching imbues weathered stone with melancholic, almost theatrical gravitas.",
    featured: false,
  },
  {
    slug: "rembrandt-old-man",
    catalogueCode: "NOC-1641-11",
    titleEs: "Tres Figuras Orientales (¿Jacob y Labán?)",
    titleEn: "Three Oriental Figures (Jacob and Laban?)",
    artist: "Rembrandt van Rijn",
    artistNationality: "Netherlands",
    yearDisplay: "1641",
    yearSort: 1641,
    century: "17th",
    movement: "chiaroscuro",
    mood: "solemn",
    mediumEs: "Aguafuerte sobre papel",
    mediumEn: "Etching on paper",
    dimensions: "14.3 × 11.1 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Netherlands",
    dominantColorHex: "#4E4237",
    dominantColorKey: "sepia",
    orientation: "portrait",
    imagePath: "/images/artworks/rembrandt-old-man.jpg",
    sourceUrl: "https://www.artic.edu/artworks/74",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Intimidad grabada en miniatura: Rembrandt construye volumen, diálogo y penumbra doméstica con apenas unos milímetros de tinta.",
    summaryEn:
      "Miniature intimacy in etched ink: Rembrandt sculpts volume, silent dialogue, and shadowed thresholds across just a few inches.",
    curatorialNoteEs:
      "En sus aguafuertes, Rembrandt trata la línea como si fuera sombra líquida. El umbral oscuro de la puerta enmarca a las figuras con una calidez narrativa inconfundible.",
    curatorialNoteEn:
      "In his etchings, Rembrandt wields line like liquid shadow. A darkened doorway frames the conversing figures with unmistakable narrative warmth.",
    featured: false,
  },
  {
    slug: "beardsley-decadent",
    catalogueCode: "NOC-1892-12",
    titleEs: "Retrato de Whistler con Traje Español del Siglo XVII",
    titleEn: "Portrait of Whistler in Spanish 17th Century Costume",
    artist: "Aubrey Vincent Beardsley",
    artistNationality: "England",
    yearDisplay: "1892–98",
    yearSort: 1892,
    century: "19th",
    movement: "decadent",
    mood: "nocturnal",
    mediumEs: "Pluma y tinta negra sobre papel marfil",
    mediumEn: "Pen and black ink on ivory wove paper",
    dimensions: "7.8 × 8.5 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "England",
    dominantColorHex: "#191716",
    dominantColorKey: "obsidian",
    orientation: "portrait",
    imagePath: "/images/artworks/beardsley-decadent.jpg",
    sourceUrl: "https://www.artic.edu/artworks/14358",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Tinta negra pura y contraste radical del movimiento decadente inglés, uniendo ironía literaria y elegancia oscura.",
    summaryEn:
      "Pure black ink and razor-sharp negative space from the English Decadent movement, fusing literary wit with dark elegance.",
    curatorialNoteEs:
      "Beardsley demostró que la línea negra sobre papel marfil puede resultar más hipnótica que toda una paleta de óleos, influenciando el diseño editorial y la estética gótica moderna.",
    curatorialNoteEn:
      "Beardsley proved that stark black ink on ivory paper can rival any oil palette in hypnotic intensity, shaping modern gothic editorial illustration.",
    featured: false,
  },
  {
    slug: "hiroshige-night",
    catalogueCode: "NOC-1837-13",
    titleEs: "Hamamatsu — Cincuenta y Tres Estaciones del Tōkaidō",
    titleEn: "Hamamatsu, Fifty-three Stations of the Tokaido",
    artist: "Utagawa Hiroshige",
    artistNationality: "Japan",
    yearDisplay: "c. 1837–42",
    yearSort: 1837,
    century: "19th",
    movement: "nocturne",
    mood: "nocturnal",
    mediumEs: "Xilografía a color (Ukiyo-e)",
    mediumEn: "Color woodblock print (Ukiyo-e)",
    dimensions: "17.1 × 22.9 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Japan",
    dominantColorHex: "#2D4754",
    dominantColorKey: "patina",
    orientation: "landscape",
    imagePath: "/images/artworks/hiroshige-night.jpg",
    sourceUrl: "https://www.artic.edu/artworks/4371",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Poesía visual japonesa en xilografía: degradados de horizonte, árboles solitarios y viajeros bajo la quietud del camino.",
    summaryEn:
      "Japanese woodblock poetry: graded twilight horizons, solitary pines, and travelers moving through quiet distance.",
    curatorialNoteEs:
      "Los degradados bokashi de Hiroshige inspiraron directamente a Whistler, Van Gogh y a toda la estética nocturna europea, demostrando el diálogo global de la pintura atmosférica.",
    curatorialNoteEn:
      "Hiroshige's bokashi color gradations directly inspired Whistler and European nocturnal painting—anchoring the global dialogue of atmospheric art.",
    featured: false,
  },
  {
    slug: "turner-storm",
    catalogueCode: "NOC-1837-14",
    titleEs: "Barcos Pesqueros bajo Tormenta",
    titleEn: "Fishing Boats with Hucksters Bargaining for Fish",
    artist: "Joseph Mallord William Turner",
    artistNationality: "England",
    yearDisplay: "1837–38",
    yearSort: 1837,
    century: "19th",
    movement: "romanticism",
    mood: "dramatic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "174.5 × 224.9 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "England",
    dominantColorHex: "#445158",
    dominantColorKey: "indigo",
    orientation: "landscape",
    imagePath: "/images/artworks/turner-storm.jpg",
    sourceUrl: "https://www.artic.edu/artworks/4796",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Oleaje turbulento y nubes cargadas de luz metálica: el romanticismo sublime convertido en energía atmosférica pura.",
    summaryEn:
      "Churning swells and storm clouds pierced by metallic light—the Romantic sublime distilled into pure atmospheric force.",
    curatorialNoteEs:
      "Turner disuelve las fronteras entre el mar y el cielo en una vorágine de espuma y sombras plomizas, capturando el instante exacto en que la tormenta amenaza con cerrarse.",
    curatorialNoteEn:
      "Turner dissolves the boundary between sea and sky in a vortex of spray and leaden shadow, catching the exact heartbeat before a tempest breaks.",
    featured: false,
  },
  {
    slug: "courbet-shadows",
    catalogueCode: "NOC-1855-15",
    titleEs: "Mère Grégoire",
    titleEn: "Mère Grégoire",
    artist: "Gustave Courbet",
    artistNationality: "France",
    yearDisplay: "1855–59",
    yearSort: 1855,
    century: "19th",
    movement: "romanticism",
    mood: "melancholic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "129.0 × 97.5 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#2A2420",
    dominantColorKey: "obsidian",
    orientation: "portrait",
    imagePath: "/images/artworks/courbet-shadows.jpg",
    sourceUrl: "https://www.artic.edu/artworks/4428",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Retrato de profunda gravedad psicológica envuelto en tonos tierra y negros aterciopelados del realismo francés.",
    summaryEn:
      "A portrait of quiet psychological depth wrapped in velvety blacks and warm earth tones of French Realism.",
    curatorialNoteEs:
      "Courbet heredó el peso tonal de Rembrandt y la escuela española para dignificar escenas cotidianas con la solemnidad de un retrato regio.",
    curatorialNoteEn:
      "Courbet drew on the dark tonal weight of Rembrandt and Spanish masters to grant everyday presence the solemnity of a royal portrait.",
    featured: false,
  },
  {
    slug: "fantin-latour-still",
    catalogueCode: "NOC-1867-16",
    titleEs: "Retrato de Édouard Manet",
    titleEn: "Édouard Manet",
    artist: "Henri Fantin-Latour",
    artistNationality: "France",
    yearDisplay: "1867",
    yearSort: 1867,
    century: "19th",
    movement: "chiaroscuro",
    mood: "solemn",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "117.5 × 90.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#201D1B",
    dominantColorKey: "obsidian",
    orientation: "portrait",
    imagePath: "/images/artworks/fantin-latour-still.jpg",
    sourceUrl: "https://www.artic.edu/artworks/87467",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Sobriedad aristocrática en negros mates y fondo neutro: un tributo íntimo entre pintores del París decimonónico.",
    summaryEn:
      "Aristocratic restraint in matte blacks and hushed neutrals—an intimate tribute between painters of nineteenth-century Paris.",
    curatorialNoteEs:
      "Con una economía cromática casi monocroma, Fantin-Latour logra que la mirada, el guante y el bastón sostengan toda la tensión compositiva del lienzo.",
    curatorialNoteEn:
      "With near-monochrome restraint, Fantin-Latour lets gaze, glove, and cane carry the entire compositional tension of the frame.",
    featured: false,
  },
  {
    slug: "goya-dark-plate",
    catalogueCode: "NOC-1786-17",
    titleEs: "Niño sobre un Carnero",
    titleEn: "Boy on a Ram",
    artist: "Francisco José de Goya y Lucientes",
    artistNationality: "Spain",
    yearDisplay: "1786–87",
    yearSort: 1786,
    century: "18th",
    movement: "romanticism",
    mood: "melancholic",
    mediumEs: "Óleo sobre lienzo",
    mediumEn: "Oil on canvas",
    dimensions: "127.2 × 112.1 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "Spain",
    dominantColorHex: "#8B7456",
    dominantColorKey: "gold",
    orientation: "portrait",
    imagePath: "/images/artworks/goya-dark-plate.jpg",
    sourceUrl: "https://www.artic.edu/artworks/111559",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Luz crepuscular española y pincelada suelta de Goya antes de adentrarse en sus célebres Caprichos y Pinturas Negras.",
    summaryEn:
      "Spanish twilight palette and loose brushwork from Goya shortly before his famed Caprichos and Black Paintings.",
    curatorialNoteEs:
      "Incluso en un encargo cortesano, Goya introduce horizontes bajos y cielos densos que presagian la inquietud emocional de su etapa tardía.",
    curatorialNoteEn:
      "Even within a court commission, Goya introduces low horizons and brooding skies that foreshadow the psychological intensity of his later years.",
    featured: false,
  },
  {
    slug: "delacroix-romantic",
    catalogueCode: "NOC-1826-18",
    titleEs: "Hoja de Estudios Románticos",
    titleEn: "Sheet of Sketches",
    artist: "Eugène Delacroix",
    artistNationality: "France",
    yearDisplay: "1826",
    yearSort: 1826,
    century: "19th",
    movement: "gothic",
    mood: "dramatic",
    mediumEs: "Litografía en negro sobre papel avitelado",
    mediumEn: "Lithograph in black on white wove paper",
    dimensions: "20.0 × 33.0 cm",
    museum: "The Art Institute of Chicago",
    originRegion: "France",
    dominantColorHex: "#51483E",
    dominantColorKey: "sepia",
    orientation: "landscape",
    imagePath: "/images/artworks/delacroix-romantic.jpg",
    sourceUrl: "https://www.artic.edu/artworks/14446",
    license: "CC0 1.0 Public Domain",
    summaryEs:
      "Trazos febriles en piedra litográfica: estudios de caballeros, anatomía y drama medieval del gran maestro del romanticismo.",
    summaryEn:
      "Feverish strokes on lithographic stone: studies of knights, gesture, and medieval drama by the master of Romanticism.",
    curatorialNoteEs:
      "Delacroix utilizó la litografía para explorar sombras nerviosas y personajes medievales con una libertad imposible en la pintura académica oficial.",
    curatorialNoteEn:
      "Delacroix turned to lithography to explore nervous shadows and medieval motifs with a raw immediacy impossible in official salon painting.",
    featured: false,
  },
];

export const seedExhibitions: SeedExhibitionRecord[] = [
  {
    slug: "anatomy-of-shadow",
    code: "EXH-I",
    titleEs: "Anatomía de la Sombra: Tenebrismo Español y Barroco",
    titleEn: "Anatomy of Shadow: Spanish Tenebrism & Baroque",
    subtitleEs:
      "Del vacío de Zurbarán a la emoción cruda de Ribera y El Greco.",
    subtitleEn:
      "From Zurbarán's austere void to the raw intensity of Ribera and El Greco.",
    curatorEs: "Curaduría Nocturne · Sala Norte",
    curatorEn: "Nocturne Curatorial Desk · North Hall",
    galleryHallEs: "Pabellón I — Galería del Claroscuro",
    galleryHallEn: "Pavilion I — Chiaroscuro Wing",
    dateRangeEs: "15 Ene – 30 Abr 2027",
    dateRangeEn: "Jan 15 – Apr 30, 2027",
    descriptionEs:
      "Un recorrido íntimo por la luz lateral que esculpe el rostro y el silencio en el siglo XVI y XVII. Iluminación tenue y lectura pausada de cada pincelada.",
    descriptionEn:
      "An intimate study of raking light sculpting stillness and grief across the 16th and 17th centuries, presented under museum low-light pacing.",
    coverImagePath: "/images/artworks/zurbaran-chiaroscuro.jpg",
    totalSeats: 60,
    reservedSeats: 18,
    status: "active",
  },
  {
    slug: "gothic-elegies",
    code: "EXH-II",
    titleEs: "Elegías Góticas & Visiones del Simbolismo",
    titleEn: "Gothic Elegies & Symbolist Visions",
    subtitleEs:
      "Rossetti, Gustave Moreau, Odilon Redon y la melancolía fin-de-siècle.",
    subtitleEn:
      "Rossetti, Gustave Moreau, Odilon Redon, and fin-de-siècle melancholy.",
    curatorEs: "Curaduría Nocturne · Sala Carmesí",
    curatorEn: "Nocturne Curatorial Desk · Crimson Room",
    galleryHallEs: "Pabellón II — Cámara Prerrafaelita",
    galleryHallEn: "Pavilion II — Pre-Raphaelite Chamber",
    dateRangeEs: "01 Feb – 20 Jun 2027",
    dateRangeEn: "Feb 01 – Jun 20, 2027",
    descriptionEs:
      "Cuando la pintura abandona la luz del día para habitar el mito, el duelo y el sueño. Incluye grabados en tinta de Aubrey Beardsley y carteles astronómicos de Mucha.",
    descriptionEn:
      "When painting stepped away from daylight to inhabit myth, mourning, and dream—featuring Rossetti, Moreau, Beardsley inkwork, and Mucha.",
    coverImagePath: "/images/artworks/rossetti-gothic.jpg",
    totalSeats: 48,
    reservedSeats: 22,
    status: "active",
  },
  {
    slug: "global-nocturnes",
    code: "EXH-III",
    titleEs: "Nocturnos del Mundo: Niebla, Agua y Tinta",
    titleEn: "Global Nocturnes: Mist, Water & Ink",
    subtitleEs:
      "Un diálogo entre Whistler, Hiroshige, Doré y las tormentas de Turner.",
    subtitleEn:
      "A dialogue between Whistler, Hiroshige, Doré, and Turner's tempests.",
    curatorEs: "Curaduría Nocturne · Sala Horizonte",
    curatorEn: "Nocturne Curatorial Desk · Horizon Wing",
    galleryHallEs: "Pabellón III — Rotonda Nocturna",
    galleryHallEn: "Pavilion III — Nocturne Rotunda",
    dateRangeEs: "10 Mar – 15 Ago 2027",
    dateRangeEn: "Mar 10 – Aug 15, 2027",
    descriptionEs:
      "Cómo Oriente y Occidente pintaron la noche sin negro plano: veladuras de azul índigo, xilografía bokashi japonesa y paisajes alpinos monumentales.",
    descriptionEn:
      "How East and West painted night without flat black: translucent indigo glazes, Japanese bokashi woodblocks, and towering alpine twilight.",
    coverImagePath: "/images/artworks/whistler-nocturne.jpg",
    totalSeats: 55,
    reservedSeats: 11,
    status: "upcoming",
  },
  {
    slug: "monoliths-of-ash",
    code: "EXH-IV",
    titleEs: "Monolitos de Ceniza: Ecos del Surrealismo Oscuro",
    titleEn: "Monoliths of Ash: Echoes of Dark Surrealism",
    subtitleEs:
      "De las Prisiones Imaginarias de Piranesi a los estudios neo-góticos contemporáneos.",
    subtitleEn:
      "From Piranesi's Imaginary Prisons to contemporary neo-gothic oil studies.",
    curatorEs: "Curaduría Nocturne · Bóveda Sur",
    curatorEn: "Nocturne Curatorial Desk · South Vault",
    galleryHallEs: "Pabellón IV — Cripta del Surrealismo Oscuro",
    galleryHallEn: "Pavilion IV — Dark Surrealism Vault",
    dateRangeEs: "05 Abr – 30 Sep 2027",
    dateRangeEn: "Apr 05 – Sep 30, 2027",
    descriptionEs:
      "Muestra dedicada a la arquitectura imposible, la niebla melancólica y el diálogo entre los grabados visionarios de Piranesi y Klinger con los estudios originales de NOCTURNE inspirados en la tradición de Beksiński y Suguru Tanaka.",
    descriptionEn:
      "A showcase of impossible architecture, melancholic fog, and the dialogue between Piranesi and Klinger's visionary prints and NOCTURNE's original studies inspired by the lineage of Beksiński and Suguru Tanaka.",
    coverImagePath: "/images/artworks/nocturne-cathedral-ash.jpg",
    totalSeats: 50,
    reservedSeats: 16,
    status: "active",
  },
];

export const seedEssays: SeedEssayRecord[] = [
  {
    slug: "poetics-of-chiaroscuro",
    issueNumber: "NO. 01",
    titleEs:
      "La poética del claroscuro: por qué la sombra cuenta más que la luz",
    titleEn: "The Poetics of Chiaroscuro: Why Shadow Speaks Louder Than Light",
    excerptEs:
      "De Zurbarán y Ribera a la dirección de arte contemporánea: cómo ocultar tres cuartas partes del lienzo multiplica la emoción.",
    excerptEn:
      "From Zurbarán and Ribera to contemporary art direction: how concealing three-quarters of a canvas amplifies emotion.",
    bodyEs:
      "En la pintura tenebrista del siglo XVII, la oscuridad nunca es ausencia ni error técnico: es un escenario deliberado. Cuando Zurbarán sumerge el fondo en un negro cálido de tierra de sombra y hueso calcinado, obliga al ojo humano a detenerse en un único gesto luminoso.\n\nEse principio compositivo sigue vivo hoy en el diseño editorial y digital de alto contraste. Reducir el ruido visual, permitir que el lienzo respire en penumbra y reservar el acento carmesí o dorado para los puntos de tensión transforma una interfaz común en una experiencia contemplativa.",
    bodyEn:
      "In seventeenth-century tenebrist painting, darkness is never emptiness or technical restraint—it is a deliberate stage. When Zurbarán submerges the background in warm umber and bone black, the eye has nowhere to wander except into a single luminous gesture.\n\nThat exact compositional discipline remains vital in modern high-contrast editorial design. Removing visual noise, letting surfaces breathe in shadow, and reserving crimson or antique gold for moments of tension elevates an ordinary interface into a contemplative space.",
    categoryEs: "Técnica & Estética",
    categoryEn: "Technique & Aesthetics",
    readingTime: 4,
    publishedDate: "2026-12-10",
    coverImage: "/images/artworks/zurbaran-chiaroscuro.jpg",
  },
  {
    slug: "gothic-symbolism-and-dream",
    issueNumber: "NO. 02",
    titleEs: "Entre lo gótico y el sueño: el simbolismo como refugio interior",
    titleEn: "Between Gothic and Dream: Symbolism as Inner Sanctuary",
    excerptEs:
      "Rossetti, Moreau y Redon construyeron mundos cerrados donde cada flor, ruina y mirada encierra un código secreto.",
    excerptEn:
      "Rossetti, Moreau, and Redon built sealed worlds where every flower, ruin, and averted gaze holds a quiet cipher.",
    bodyEs:
      "Frente a la aceleración industrial del siglo XIX, los pintores prerrafaelitas y simbolistas buscaron refugio en la literatura medieval, la ruina gótica y la mitología crepuscular. En Beata Beatrix, Rossetti difumina los contornos para que el espectador perciba la pintura como un recuerdo que se desvanece.\n\nEsta sensibilidad profunda nos recuerda que el arte —y también los productos digitales que diseñamos— perduran cuando despiertan curiosidad y atmósfera, no solo velocidad.",
    bodyEn:
      "Against nineteenth-century industrial acceleration, Pre-Raphaelite and Symbolist painters turned toward medieval poetry, gothic ruin, and twilight myth. In Beata Beatrix, Rossetti softens every edge so the painting feels like a memory hovering just out of reach.\n\nThat deep sensibility reminds us that art—and the digital experiences we craft—endure when they evoke atmosphere and curiosity rather than sheer haste.",
    categoryEs: "Historia & Símbolo",
    categoryEn: "History & Symbol",
    readingTime: 5,
    publishedDate: "2026-12-16",
    coverImage: "/images/artworks/rossetti-gothic.jpg",
  },
  {
    slug: "from-edo-to-london-nocturnes",
    issueNumber: "NO. 03",
    titleEs:
      "De Edo a Londres: cómo Japón enseñó a Occidente a pintar la noche",
    titleEn: "From Edo to London: How Japan Taught the West to Paint the Night",
    excerptEs:
      "El diálogo silencioso entre los degradados bokashi de Hiroshige y los Nocturnos en azul y oro de Whistler.",
    excerptEn:
      "The quiet dialogue between Hiroshige's bokashi woodblock gradients and Whistler's Nocturnes in blue and gold.",
    bodyEs:
      "Cuando las xilografías Ukiyo-e de Utagawa Hiroshige llegaron a Europa a mediados del siglo XIX, revolucionaron la composición occidental. Sus horizontes altos, siluetas asimétricas y cielos nocturnos degradados demostraron que la atmósfera podía ser la verdadera protagonista de una obra.\n\nJames McNeill Whistler absorbió esa lección en sus célebres Nocturnos: menos detalle literal, más resonancia musical. Un puente cultural que confirma que el arte profundo siempre ha sido global.",
    bodyEn:
      "When Utagawa Hiroshige's Ukiyo-e woodblock prints reached Europe in the mid-nineteenth century, they transformed Western composition. High horizons, asymmetric silhouettes, and graded twilight skies proved that atmosphere itself could be the true subject of an artwork.\n\nJames McNeill Whistler absorbed that lesson into his iconic Nocturnes: less literal detail, more musical resonance—a cultural bridge proving that deep art has always been global.",
    categoryEs: "Diálogo Global",
    categoryEn: "Global Dialogue",
    readingTime: 4,
    publishedDate: "2026-12-21",
    coverImage: "/images/artworks/whistler-nocturne.jpg",
  },
  {
    slug: "heirs-of-shadow-beksinski-tanaka",
    issueNumber: "NO. 04",
    titleEs:
      "Herederos de la Penumbra: del grabado gótico al surrealismo oscuro de Beksiński y Suguru Tanaka",
    titleEn:
      "Heirs of Shadow: From Gothic Etching to the Dark Surrealism of Beksiński & Suguru Tanaka",
    excerptEs:
      "Cómo las arquitecturas imposibles de Piranesi y los silencios simbolistas renacieron en el imaginario distópico polaco y el neo-gótico atmosférico japonés.",
    excerptEn:
      "How Piranesi's impossible vaults and Symbolist stillness reborn in Polish dystopian surrealism and Japanese neo-gothic atmosphere.",
    bodyEs:
      "El arte oscuro nunca nació de la nada: es una conversación subterránea que cruza siglos y fronteras. Cuando observamos las catedrales erosionadas y los horizontes de ceniza del maestro polaco Zdzisław Beksiński (1929–2005), resuenan inmediatamente las bóvedas vertiginosas de las Carceri de Giovanni Battista Piranesi y la crudeza tenebrista de la pintura barroca.\n\nAl otro lado del mundo, artistas contemporáneos como el japonés Suguru Tanaka llevan esa misma profundidad hacia un territorio más silencioso e íntimo: brumas suaves, figuras solitarias, texturas desgastadas y una melancolía que recuerda tanto a los nocturnos de Whistler como al grabado simbolista de Max Klinger.\n\nEn NOCTURNE respetamos estrictamente los derechos de autor de los artistas modernos y contemporáneos —por eso no reproducimos sus lienzos protegidos—, pero celebramos su linaje combinando sus precursores históricos en Dominio Público (CC0) con estudios pictóricos originales creados para dialogar con esa estética profunda.",
    bodyEn:
      "Dark fine art never emerged in isolation—it is a subterranean dialogue crossing centuries and continents. In the monumental weathered cathedrals and ash-lit horizons of Polish master Zdzisław Beksiński (1929–2005), we hear direct echoes of Giovanni Battista Piranesi's dizzying Carceri vaults and baroque tenebrism.\n\nHalf a world away, contemporary artists like Japan's Suguru Tanaka steer that same emotional gravity into an eerie, hushed register: pale fog, solitary silhouettes, weathered pigment, and melancholic poise recalling both Whistler's nocturnes and Max Klinger's Symbolist aquatints.\n\nOut of strict respect for copyright law, NOCTURNE never reproduces protected modern or living artists' works—instead, we honor their lineage by pairing verified Public Domain (CC0) precursors with original digital oil studies created exclusively to converse with this dark surrealist tradition.",
    categoryEs: "Surrealismo Oscuro",
    categoryEn: "Dark Surrealism",
    readingTime: 5,
    publishedDate: "2026-12-23",
    coverImage: "/images/artworks/nocturne-cathedral-ash.jpg",
  },
];
