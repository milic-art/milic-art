import halloweenOc from "../assets/halloween-oc.jpg";
import minccinoImg from "../assets/minccino.jpg";
import chibiImg from "../assets/chibi.jpg";
import yujinImg from "../assets/yujin.jpg";
/**
 * ============================================================
 *  milic_art. TODO el contenido del sitio vive en este archivo.
 * ============================================================
 *
 *  Todo lo que está entre [corchetes] es un lugar para completar.
 *  Los textos que ya son reales (Discord, redes, reglas, herramientas)
 *  no tienen corchetes.
 *
 *  Para cambiar un dibujo: ponelo en public/art/ y escribí
 *  image: "/art/mi-dibujo.png". Si queda "" se ve el dibujo de relleno.
 */

export type PlaceId = "periodismo" | "diseno" | "dibujo" | "programacion" | "casita";

/** Un proyecto o caso de una disciplina. Todo entre [corchetes] se completa después. */
export type Project = {
  title: string;
  kind: string;
  fields: { label: string; value: string }[];
  link: string;
};

export type Discipline = {
  heading: string;
  kicker: string;
  intro: string;
  does: string[];
  forWhom: string;
  projectsLabel: string;
  projects: Project[];
  tools: string[];
  extraLabel: string;
  extra: string[];
  pricesLabel: string;
  prices: { name: string; price: string; detail: string }[];
  testimonialsLabel: string;
  testimonials: { quote: string; author: string }[];
  /** Solo para Redacción: diario o newsletter. */
  journal?: {
    label: string;
    intro: string;
    openLabel: string;
    backLabel: string;
    listLabel: string;
    items: { title: string; date: string; tag: string; summary: string; body: string[]; link?: string }[];
    subscribe: string;
  };
  ctaLabel: string;
  ctaNote: string;
  /** Mensaje listo para copiar desde Contacto. */
  messageStarter: string;
};

/** Todavía no hay precios fijos: se consultan. Cuando los haya, se cambia "A consultar" por el valor. */
const consult = (name: string, detail: string) => ({ name, price: "A consultar", detail });

/** Sin testimonios por decisión de Mari (no le gustan en páginas web). */
const sampleTestimonials: { quote: string; author: string }[] = [];

const pendingProject = (kind: string, fields: string[]): Project => ({
  title: "[Título]",
  kind: `[${kind}]`,
  fields: fields.map((label) => ({ label, value: `[${label}]` })),
  link: "",
});

export const site = {
  brand: {
    wordmark: "milic_art",
    owner: "Mili",
    role: "periodista investigadora, diseñadora, dibujante y programadora",
    mapName: "Milicenda",
    mapNote: "El mapa de todo lo que hago",
    footerNote: "Los dibujos, diseños y textos propios pertenecen a milic_art. Los newsletters pertenecen a OLA Productiva. Por favor, no los repostees sin dar crédito.",
    builtNote: "Dibujado y armado de a poquito.",
  },

  meta: {
    title: "milic_art | Periodismo, diseño, dibujo y programación",
    description:
      "Portfolio de milic_art: periodismo de investigación, diseño y redes sociales, dibujo, papelería y programación de webs y juegos.",
  },

  mascot: {
    name: "Clocky",
    role: "guía del mapa",
    greeting: "¡Hola! Tocá un edificio y te llevo.",
    idle: [
      "Arrastrá el mapa para mirar más de cerca.",
      "Cada edificio es un trabajo distinto. Tocá el que te interese.",
      "Si querés ir directo a algo, probá el botón Ver como lista.",
      "¿Querés escribirme? El buzón está en Sobre mí.",
    ],
    lines: {
      periodismo: "Acá se investiga y se escribe. ¡Silencio, por favor!",
      diseno: "Acá se diseñan piezas y se cuidan las redes.",
      dibujo: "¡Dibujos terminados y encargos! Cuidado con la pintura.",
      programacion: "Acá se arman webs, juegos y pantallas.",
      casita: "Ahí vive milic. Y ahí está el buzón: ¡me encantan las cartas!",
    },
    hint: "Atajos: tocá del 1 al 5 para abrir lugares, Esc cierra la página.",
    poke: "Tocar a Clocky",
  },

  map: {
    intro: "Cinco lugares, un mundito. Recorrelo como quieras.",
    dragHint: "Arrastrá para recorrer",
    zoomHint: "Scroll o pellizco para acercar",
    /** x, y: lugar en pantallas anchas. px, py: lugar en pantallas altas (celular). */
    places: [
      { id: "periodismo" as PlaceId, name: "Periodismo", short: "Periodismo", blurb: "Notas e investigaciones", x: 20, y: 30, px: 57, py: 22, image: "" },
      { id: "diseno" as PlaceId, name: "Diseño y redes", short: "Diseño", blurb: "Piezas y redes sociales", x: 50, y: 24, px: 43, py: 36, image: "" },
      { id: "dibujo" as PlaceId, name: "Dibujo y encargos", short: "Dibujo", blurb: "Galería, encargos y papelería", x: 80, y: 30, px: 57, py: 50, image: "" },
      { id: "programacion" as PlaceId, name: "Programación", short: "Código", blurb: "Webs, juegos y UI/UX", x: 28, y: 74, px: 43, py: 64, image: "" },
      { id: "casita" as PlaceId, name: "Sobre mí", short: "Sobre mí", blurb: "Quién soy y contacto", x: 72, y: 74, px: 57, py: 78, image: "" },
    ],
  },

  /* ---------------------------------------------------------- periodismo */
  periodismo: {
    heading: "Periodismo",
    kicker: "Periodismo e investigación",
    intro:
      "Soy comunicadora y periodista investigadora. Acá están mis notas e investigaciones y los newsletters que escribo para OLA Productiva, sobre sostenibilidad y negocios de triple impacto.",
    does: [
      "Investigo y verifico información sobre sostenibilidad, economía local y comunidad.",
      "Escribo notas, newsletters y textos para la web.",
      "Planifico y produzco contenidos editoriales para organizaciones: calendario, textos y redes.",
    ],
    forWhom: "Organizaciones y proyectos que quieren comunicar con claridad, como OLA Productiva.",
    projectsLabel: "Notas e investigaciones",
    projects: [
      {
        title: "¿Qué significa hacer negocios de otra manera?",
        kind: "Newsletter · Edición 04",
        fields: [
          { label: "Dónde se publicó", value: "Newsletter de OLA Productiva" },
          { label: "Fecha", value: "3 de noviembre de 2026" },
          { label: "De qué trata", value: "Si una empresa puede ser rentable y a la vez cuidar a su comunidad y al ambiente, con los casos de Pacari y South Post." },
        ],
        link: "https://www.olaproductiva.com.ar/newsletters/que-significa-hacer-negocios-de-otra-manera",
      },
      {
        title: "¿Qué significa apostar por lo local?",
        kind: "Newsletter · Edición 03",
        fields: [
          { label: "Dónde se publicó", value: "Newsletter de OLA Productiva" },
          { label: "Fecha", value: "13 de octubre de 2026" },
          { label: "De qué trata", value: "Por qué el crecimiento no siempre mejora la calidad de vida y qué cambia al acercar las decisiones a las comunidades." },
        ],
        link: "https://www.olaproductiva.com.ar/newsletters/que-significa-apostar-por-lo-local",
      },
      {
        title: "OLA Productiva: planificación editorial",
        kind: "Comunicación editorial",
        fields: [
          { label: "Dónde", value: "Equipo de comunicación de OLA Productiva, desde septiembre de 2026" },
          { label: "Qué hago", value: "Planificación editorial, producción de contenidos y gestión de redes." },
          { label: "Resultado", value: "[Resultado: alcance, suscriptores, aprendizajes]" },
        ],
        link: "https://www.olaproductiva.com.ar",
      },
    ] as Project[],
    tools: ["[Herramientas de investigación]", "[Herramientas de edición]"],
    extraLabel: "Formación y reconocimientos",
    extra: ["Licenciatura en Comunicación Social, Universidad FASTA (cursé un año y medio)", "Tecnicatura en Comunicación Audiovisual, UNMdP (empiezo en marzo)", "Newsletters de OLA Productiva (ediciones 03 y 04)", "Pasantía de comunicación en MINKA Hábitat"],
    pricesLabel: "Colaboraciones y precios base",
    prices: [
      consult("Nota o artículo", "Redacción de notas y textos para la web."),
      consult("Newsletter", "Escritura y edición de newsletters."),
      consult("Planificación editorial", "Calendario, temas y producción de contenidos para una organización."),
    ],
    testimonialsLabel: "Qué dicen",
    testimonials: sampleTestimonials,
    journal: {
      label: "Blog y newsletter",
      intro: "Acá publico mis textos: las ediciones del newsletter de OLA Productiva y mis propias entradas.",
      openLabel: "Abrir el blog",
      backLabel: "Volver a Periodismo",
      listLabel: "Todas las entradas",
      items: [
        {
          title: "¿Qué significa hacer negocios de otra manera?",
          date: "3 de noviembre de 2026",
          tag: "Newsletter · OLA Productiva · Edición 04",
          summary: "Si una empresa puede ser rentable y a la vez cuidar a su comunidad y al ambiente. Con los casos de Pacari y South Post.",
          body: ["Leé la edición completa en la web de OLA Productiva."],
          link: "https://www.olaproductiva.com.ar/newsletters/que-significa-hacer-negocios-de-otra-manera",
        },
        {
          title: "¿Qué significa apostar por lo local?",
          date: "13 de octubre de 2026",
          tag: "Newsletter · OLA Productiva · Edición 03",
          summary: "Por qué el crecimiento no siempre mejora la calidad de vida y qué cambia al acercar las decisiones a las comunidades.",
          body: ["Leé la edición completa en la web de OLA Productiva."],
          link: "https://www.olaproductiva.com.ar/newsletters/que-significa-apostar-por-lo-local",
        },
        {
          title: "[Título de tu primera entrada]",
          date: "[Fecha]",
          tag: "[Tema o categoría]",
          summary: "[Resumen de una línea]",
          body: ["[Primer párrafo.]", "[Segundo párrafo.]"],
        },
      ],
      subscribe: "[Enlace para suscribirte al newsletter]",
    },
    ctaLabel: "Escribime por una nota o investigación",
    ctaNote: "Contame de qué se trata y te respondo.",
    messageStarter: "Hola Mili, te escribo por una nota o investigación periodística: [contame de qué se trata].",
  } satisfies Discipline,

  /* -------------------------------------------------------------- diseño */
  diseno: {
    heading: "Diseño y redes",
    kicker: "Diseño y redes sociales",
    intro:
      "Diseño piezas gráficas y gestiono redes sociales como community manager. Trabajo con consultoras, organizaciones y emprendimientos que quieren comunicar mejor.",
    does: [
      "Diseño piezas para redes: posteos, carruseles, historias y banners.",
      "Gestiono cuentas: estrategia de contenidos, publicación, community management, métricas y reportes.",
      "Armo identidades visuales y campañas de comunicación institucional.",
      "Edito videos cortos para reels y stories.",
    ],
    forWhom: "Consultoras, organizaciones y emprendimientos.",
    projectsLabel: "Casos de redes y diseño",
    projects: [
      {
        title: "Somos Consultoras",
        kind: "Web y redes de un círculo de seis consultoras",
        fields: [
          { label: "Cliente o cuenta", value: "Somos Consultoras, Mar del Plata · Instagram @somos_consultoras" },
          { label: "Objetivo", value: "Presentar al círculo y su primer evento: un desayuno de networking en Argentina Climate Week 2026." },
          { label: "Qué hice", value: "Estrategia de comunicación, branding, gestión de redes, planificación de campañas, creación de contenido y comunicación institucional, trabajando directamente con las consultoras." },
          { label: "Animación para stories", value: "[Archivo de la animación del logo, pendiente]" },
          { label: "Resultado", value: "[Resultado: asistentes, alcance, consultas]" },
        ],
        link: "https://somosconsultoras.com.ar",
      },
      {
        title: "OLA Productiva",
        kind: "Comunicación y redes de una organización",
        fields: [
          { label: "Cliente o cuenta", value: "OLA Productiva · equipo de comunicación desde septiembre de 2026" },
          { label: "Qué hice", value: "Planificación editorial, producción de contenidos y gestión de redes." },
          { label: "Objetivo", value: "[Objetivo]" },
          { label: "Resultado", value: "[Resultado: alcance, interacción, crecimiento]" },
        ],
        link: "https://www.olaproductiva.com.ar",
      },
      pendingProject("caso", ["Cliente o cuenta", "Objetivo", "Qué hice", "Resultado"]),
    ] as Project[],
    tools: ["Canva", "Figma", "Photopea", "CapCut", "Metricool"],
    extraLabel: "Cómo trabajo",
    extra: ["1. Primera reunión por Zoom o Meet para hacer el diagnóstico.", "2. Propuesta con plan y presupuesto.", "3. Producción, gestión y reportes."],
    pricesLabel: "Servicios y precios base",
    prices: [
      consult("Pack de piezas para redes", "Posteos, carruseles, historias y banners."),
      consult("Gestión mensual de redes", "Estrategia de contenidos, publicación, community management, métricas y reportes."),
      consult("Edición de video para reels", "Videos cortos para reels y stories."),
    ],
    testimonialsLabel: "Qué dicen",
    testimonials: sampleTestimonials,
    ctaLabel: "Escribime por diseño o redes",
    ctaNote: "Contame qué cuenta o marca tenés y qué necesitás.",
    messageStarter: "Hola Mili, te escribo por diseño o redes sociales: [contame qué cuenta o marca tenés y qué necesitás].",
  } satisfies Discipline,

  /* -------------------------------------------------------- programación */
  programacion: {
    heading: "Programación",
    kicker: "Webs, juegos y UI/UX",
    intro:
      "Programo webs y webjuegos y diseño interfaces (UI/UX). Esta página es uno de mis proyectos. Me gusta construir cosas con personalidad: mapas, mascotas, cursores y juegos chiquitos.",
    does: [
      "Programo webs: portfolios y sitios para emprendimientos.",
      "Desarrollo webjuegos y prototipos con Godot.",
      "Diseño interfaces UI/UX: pantallas, flujos y prototipos en Figma.",
      "Hago cursores, íconos y mascotas de escritorio en pixel art, a pedido.",
      "Armo character makers tipo Picrew, para que cada persona cree su personaje.",
      "Armo kits para crear páginas: un zip con el código y una guía paso a paso, para personalizar sin programar.",
    ],
    forWhom: "Proyectos propios y clientes que quieren algo con identidad.",
    projectsLabel: "Proyectos",
    projects: [
      {
        title: "Milicenda (esta web)",
        kind: "Web con mapa explorable",
        fields: [
          { label: "Qué es", value: "Mi portfolio, dibujado como un mapa para recorrer." },
          { label: "Hecho con", value: "React, TypeScript y Vite. Pixel art con Python, Aseprite y retoques en Krita." },
          { label: "Mi rol", value: "Diseño, dibujo y programación." },
          { label: "Qué aprendí", value: "[Qué aprendí y qué cambiaría]" },
        ],
        link: "",
      },
      {
        title: "Web de Somos Consultoras",
        kind: "Web de una sola página",
        fields: [
          { label: "Qué es", value: "La web de un círculo de seis consultoras de Mar del Plata, con secciones, formulario de contacto y página del primer evento." },
          { label: "Mi rol", value: "Diseño y armado de la web." },
          { label: "Hecho con", value: "[Herramientas]" },
          { label: "Qué aprendí", value: "[Qué aprendí y qué cambiaría]" },
        ],
        link: "https://somosconsultoras.com.ar",
      },
      {
        title: "Kit para armar páginas (zip)",
        kind: "Producto digital · próximamente",
        fields: [
          { label: "Qué incluye", value: "Código listo, un bloque de ajustes para editar, looks prediseñados y una guía en PDF." },
          { label: "Para quién", value: "Personas que quieren una página linda sin escribir código." },
          { label: "Precio", value: "[Precio o \"pagá lo que quieras\"]" },
          { label: "Disponibilidad", value: "[Fecha de salida]" },
        ],
        link: "",
      },
      pendingProject("webjuego o prototipo", ["Rol", "Herramientas", "Problema que resuelve", "Resultado"]),
      pendingProject("proyecto de UI/UX", ["Rol", "Herramientas", "Problema que resuelve", "Resultado"]),
    ] as Project[],
    tools: ["Figma", "React", "TypeScript", "Godot", "HTML", "Python y Java (bases)"],
    extraLabel: "Cómo trabajo un proyecto",
    extra: ["[Paso 1: idea y alcance]", "[Paso 2: prototipo]", "[Paso 3: prueba con gente real]"],
    pricesLabel: "Servicios y precios base",
    prices: [
      consult("Web simple", "Portfolio o sitio para un emprendimiento."),
      consult("Prototipo de UI/UX", "Pantallas, flujos y prototipo en Figma."),
      { name: "Kit para armar páginas (zip)", price: "[Precio]", detail: "Próximamente." },
    ],
    testimonialsLabel: "Qué dicen",
    testimonials: sampleTestimonials,
    ctaLabel: "Escribime por una web o un juego",
    ctaNote: "Contame la idea, aunque todavía esté verde.",
    messageStarter: "Hola Mili, te escribo por una web, un juego o una interfaz: [contame la idea].",
  } satisfies Discipline,

  /* ------------------------------------------------------------- dibujo */
  gallery: {
    heading: "Galería",
    kicker: "Dibujos terminados",
    intro: "Mis primeras obras terminadas. Van a sumarse más, separadas por tipo de trabajo.",
    items: [
      {
        id: "halloween-oc",
        title: "OC de Halloween",
        medium: "Digital, Krita",
        blurb: "Personaje original de Halloween.",
        description: "Hecho para un concurso de gachapon de Halloween en un servidor de Discord.",
        image: halloweenOc,
        variant: "lantern" as const,
      },
      {
        id: "minccino",
        title: "Minccino",
        medium: "Digital, Krita",
        blurb: "Fanart de Pokémon.",
        description: "Fanart de Minccino leyendo en el living. Tengo la versión animada, que pasa de día a noche.",
        image: minccinoImg,
        variant: "windowsill" as const,
      },
      {
        id: "tashiro",
        title: "Tashiro",
        medium: "Digital, Krita",
        blurb: "Chibi con fondo y sin fondo.",
        description: "Chibi de Tashiro. Lo hago con fondo y también sin fondo, para usar como avatar o sticker.",
        image: chibiImg,
        variant: "windowsill" as const,
      },
      {
        id: "yujin",
        title: "Yujin",
        medium: "Digital, Krita",
        blurb: "Retrato a partir de una foto.",
        description: "Retrato en línea y color plano, hecho a partir de una foto de referencia.",
        image: yujinImg,
        variant: "windowsill" as const,
      },
    ],
  },

  commissions: {
    heading: "Encargos",
    kicker: "Tablón de misiones",
    status: "Los encargos están abiertos. Se pagan con Nitro (Discord) o por transferencia. Escribime por Discord y lo coordinamos.",
    statusTag: "Abiertos",
    intro:
      "Así funcionan los encargos. Los valores se publican acá en dólares y en pesos argentinos.",
    payments: "Se paga con Nitro (Discord) o por transferencia a MercadoPago o Cuenta DNI. Pido una seña del 60 % después del boceto y el resto al entregar el dibujo. Los datos de pago te los paso por Discord.",
    turnaround: "El tiempo depende de la complejidad del dibujo y de mi disponibilidad. Un boceto tarda de 1 a 4 días.",
    rules: [
      "Después del lineart no acepto cambios grandes.",
      "Podés pedir hasta tres modelos de boceto, bien distintos entre sí (al menos un 70 % de diferencia). Elegís uno o armamos uno nuevo a partir de ellos.",
      "Las revisiones en la etapa de boceto no tienen un límite fijo: depende del pedido.",
      "Un segundo personaje en el mismo dibujo suma un 80 % o más, según el dibujo.",
      "Los fondos se cotizan aparte. También hago fondos solos.",
      "Para uso comercial, escribime y lo hablamos.",
      "Si algo no me hace sentir cómoda o me resulta muy difícil de realizar, puedo rechazar el pedido.",
      "Entrego el dibujo final sin firma.",
      "Con el boceto terminado podés pedir un timelapse.",
      "También podés pedir el archivo de Krita.",
      "Podés dejar observaciones en cada paso.",
      "Acordamos los encargos por Discord o por mensaje directo.",
      "Tamaños de lienzo: cuadrado 1:1, banner, wallpaper, A4, A3 u otro a convenir.",
    ],
    prices: [
      { name: "Ícono", price: "[Precio]", detail: "Un retrato chico para tu perfil.", time: "Depende del dibujo" },
      { name: "Busto", price: "[Precio]", detail: "Cabeza y hombros.", time: "Depende del dibujo" },
      { name: "Medio cuerpo", price: "[Precio]", detail: "De la cintura para arriba.", time: "Depende del dibujo" },
      { name: "Emotes y GIFs simples", price: "[Precio]", detail: "Chiquitos y expresivos.", time: "Depende del dibujo" },
    ],
    notDrawing: ["NSFW fuerte", "Gore de ningún tipo"],
    availability: "Abiertos. Mi lista de espera nunca se llena: abro y cierro los cupos para que nadie espere de más.",
    ctaLabel: "Saludame por Discord",
    ctaNote: "Contame qué querés dibujar y lo hablamos.",
    testimonialsLabel: "Qué dicen",
    testimonials: sampleTestimonials,
    tabGallery: "Galería",
    tabCommissions: "Encargos",
    tabStationery: "Papelería",
  },

  /* ----------------------------------------------------------- papelería */
  stationery: {
    heading: "Papelería",
    kicker: "Cosas para el escritorio",
    intro: "Diseño papelería con mis ilustraciones: te entrego el archivo para que lo imprimas. Puede ser un diseño ya hecho o uno personalizado solo para vos, que cuesta más. Es para uso propio. Si lo querés usar comercialmente, el valor es mayor: consultame.",
    items: [
      { name: "Washi tapes", detail: "[Diseños, medidas y cantidad por rollo]", price: "[Precio]" },
      { name: "Stickers", detail: "[Tamaños y acabado, por ejemplo mate o brillante]", price: "[Precio]" },
      { name: "Sticker sheets", detail: "[Qué diseños trae cada hoja]", price: "[Precio]" },
      { name: "Memo pads", detail: "[Tamaño y cantidad de hojas]", price: "[Precio]" },
      { name: "Prints", detail: "[Tamaños y papel]", price: "[Precio]" },
    ],
    availability: "Próximamente. Va a salir con un pack temático que trae una pieza de cada tipo.",
    ctaLabel: "Escribime por papelería",
    ctaNote: "Preguntame por stock, envíos o pedidos.",
    messageStarter: "Hola Mili, te escribo por tu papelería (washi tapes, stickers, memo pads, sticker sheets o prints): [contame qué te interesa].",
  },

  /* -------------------------------------------------------------- about */
  about: {
    heading: "Sobre mí",
    kicker: "Casita",
    name: "milic",
    intro:
      "Soy milic: comunicadora y periodista investigadora, diseñadora, community manager, dibujante y programadora. También escribo, edito videos y hago papelería: washi tapes, stickers, memo pads, sticker sheets y prints. Dibujo con debilidad por los chibis.",
    paragraphs: [
      "Comparto mi arte primero en X, y después en Instagram y otras plataformas. Publico en español y en inglés.",
      "Trabajo en el equipo de comunicación de OLA Productiva y en la comunicación de Somos Consultoras, y hago freelance como community manager, diseñadora web e ilustradora.",
      "Estoy armando este portfolio. Los encargos están abiertos por Discord. Cuando el portfolio esté listo, publico las reglas y los precios completos.",
    ],
    nowLabel: "Novedades",
    now: ["Noviembre de 2026: armando este portfolio y dibujando a Clocky.", "Noviembre de 2026: aprendiendo Figma y pixel art."],
    tools: [
      { name: "Krita", note: "dibujo la mayoría de mis obras" },
      { name: "Photopea", note: "ediciones y arreglos rápidos" },
      { name: "Canva", note: "diseño de piezas y gráficos" },
      { name: "Figma", note: "estoy aprendiendo a diseñar interfaces" },
      { name: "CapCut", note: "edición de video" },
    ],
    facts: [
      "Me encantan los perros y los pingüinos.",
      "Me encanta jugar.",
      "Clocky, el cocodrilo de este mapa, es mi mascota: le gustan los girasoles.",
      "Sigo aprendiendo Figma. Este mapa es parte de la práctica.",
    ],
    portrait: "",
    signOff: "Gracias por visitar. Clocky te acompaña a la salida.",
  },

  /* ------------------------------------------------------------ contact */
  contact: {
    heading: "Contacto",
    kicker: "El buzón",
    intro:
      "Escribime por encargos, colaboraciones o para saludar. Hablo español e inglés. Mi horario es el de Argentina. Los precios van en dólares y en pesos argentinos. En pesos se paga por MercadoPago o Cuenta DNI.",
    pickLabel: "¿Qué necesitás?",
    pickHint: "Elegí una opción. Armo un mensaje que podés copiar y enviarme por Discord.",
    messageLabel: "Tu mensaje",
    otherMessage: "Hola Mili, te escribo por: [contame qué necesitás].",
    email: "",
    emailNote: "",
    links: [
      {
        id: "discord",
        label: "Discord",
        handle: "oshagang",
        url: "",
        note: "Es la vía más rápida. Acá acordamos los encargos.",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@milic_art",
        url: "https://instagram.com/milic_art",
        note: "Piezas terminadas y papelería.",
      },
      {
        id: "x",
        label: "X",
        handle: "@milic_art",
        url: "https://x.com/milic_art",
        note: "Dibujos y novedades.",
      },
      {
        id: "cv",
        label: "CV y kit de prensa",
        handle: "[Enlace]",
        url: "",
        note: "[Currículum y presentación para medios y marcas.]",
      },
    ],
    responseTime: "Respondo en 3 a 4 días como máximo. Por Discord respondo más rápido.",
    copyLabel: "Copiar mensaje",
    copiedLabel: "¡Copiado!",
    copyFail: "No pude copiar. Seleccioná el texto y copialo a mano.",
  },

  loading: { text: "Cargando Milicenda…" },
  welcome: {
    title: "¡Hola! Esto es Milicenda",
    text: "Soy milic: periodista, diseñadora, dibujante y programadora. Este mapa es mi portfolio y cada casita es un trabajo distinto.",
    hint: "Podés recorrerlo tocando las casitas, o ir directo a la lista.",
    notice: "Es una primera versión, pensada para probar cómo funciona la página y no la información escrita. Los textos todavía están en proceso.",
  },
  labels: {
    menu: "Lugares",
    openPlace: "Abrir",
    close: "Cerrar",
    closeHint: "Esc",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    resetView: "Reiniciar vista",
    previous: "Anterior",
    next: "Siguiente",
    viewPiece: "Ver en grande",
    prices: "Precios",
    rules: "Cómo funciona",
    availability: "Disponibilidad",
    notDrawing: "Lo que no dibujo",
    tools: "Herramientas",
    littleFacts: "Datos chiquitos",
    whatIDo: "Qué hago",
    forWhom: "Para quién",
    pending: "Falta completar",
    visit: "Abrir proyecto",
    basePrices: "Precio base",
    list: "Ver como lista",
    welcomeMap: "Recorrer el mapa",
    map: "Ver mapa",
    write: "Escribime",
    tabAbout: "Sobre mí",
    tabContact: "Contacto",
    prevPlace: "Lugar anterior",
    nextPlace: "Lugar siguiente",
  },
};

export type SiteContent = typeof site;
