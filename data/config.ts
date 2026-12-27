/**
 * ============================================================
 *  MONTE CARLO — ARCHIVO CENTRAL DE CONFIGURACIÓN
 * ============================================================
 *  Todo lo editable de la demo está acá:
 *  negocio, contacto, horarios, envío, precios, formatos,
 *  gustos y promociones. No hace falta tocar componentes.
 *
 *  IMPORTANTE: los precios y datos son de DEMOSTRACIÓN.
 * ============================================================
 */

import type { Flavor, FlavorCategory, Presentation, Promotion } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  NEGOCIO                                                            */
/* ------------------------------------------------------------------ */

export const business = {
  name: "Monte Carlo",
  tagline: "Heladería artesanal",
  headline: "Un momento dulce, una experiencia única.",
  subheadline: "Descubrí nuestros sabores y disfrutá Monte Carlo donde quieras.",
  /** Logo: reemplazá /public/logo.svg por el logo real (mismo nombre) */
  logo: "/logo.svg",

  /**
   * WhatsApp del local, solo números, con código de país.
   * PLACEHOLDER: reemplazar por el número real antes de usarlo.
   * Ejemplo de formato: 5491123456789
   */
  whatsapp: "5490000000000",

  // Reemplazar por el enlace real "Pedir reseñas" del Perfil de Empresa en Google
  googleReviewUrl: "https://www.google.com/maps",
  instagram: {
    handle: "@montecarlo.heladeria",
    /** PLACEHOLDER: reemplazar por la URL real de la cuenta */
    url: "https://www.instagram.com/",
  },

  /** PLACEHOLDER: dirección de ejemplo */
  address: "Av. Siempreviva 742, Buenos Aires",
  mapsUrl: "https://maps.google.com/?q=Buenos+Aires",

  hours: [
    { days: "Lunes a jueves", time: "13:00 a 00:00" },
    { days: "Viernes a domingo", time: "12:00 a 02:00" },
  ],

  /** Muestra el aviso "precios de demostración" en la web */
  showDemoNotice: true,
};

/* ------------------------------------------------------------------ */
/*  ENVÍO                                                              */
/* ------------------------------------------------------------------ */

export const delivery = {
  /** Costo de envío a domicilio */
  fee: 1500,
  /** Envío gratis desde este subtotal (0 = nunca gratis) */
  freeFrom: 30000,
  eta: "30 a 45 min",
  pickupEta: "Listo en 15 min",
};

/* ------------------------------------------------------------------ */
/*  PRECIOS (todos en un solo lugar)                                   */
/* ------------------------------------------------------------------ */

export const PRICES = {
  cuarto: 6500,
  medio: 11500,
  kilo: 20000,
  cucurucho: 3000,
  vasito: 2500,

  promoFamiliar: 23900,
  promoFamiliarRegular: 26500,
  promoCombo: 21000,
  promoComboRegular: 23000,
  promoFinde: 17900,
  promoFindeRegular: 20000,
  promoEspecial: 13900,
  promoEspecialRegular: 15500,
};

/* ------------------------------------------------------------------ */
/*  LÍMITE DE GUSTOS POR FORMATO                                       */
/* ------------------------------------------------------------------ */

export const FLAVOR_LIMITS = {
  cuarto: 2,
  medio: 3,
  kilo: 4,
  cucurucho: 2,
  vasito: 2,
};

/* ------------------------------------------------------------------ */
/*  FOTOS (IDs de Unsplash, uso libre — reemplazables por fotos reales) */
/* ------------------------------------------------------------------ */

export const PHOTOS = {
  hero: "1580915411954-282cb1b0d780",
  about: "1575031745961-1ed57f800a4c",
  aboutDetail: "1628815870980-f416105d89b3",
  og: "1580915411954-282cb1b0d780",
};

/* ------------------------------------------------------------------ */
/*  CATEGORÍAS                                                         */
/* ------------------------------------------------------------------ */

export const categories: { id: FlavorCategory; label: string; short: string }[] = [
  { id: "crema", label: "Helados de crema", short: "Crema" },
  { id: "frutales", label: "Helados frutales", short: "Frutales" },
  { id: "especiales", label: "Especiales", short: "Especiales" },
];

/* ------------------------------------------------------------------ */
/*  GUSTOS (ilustrativos)                                              */
/* ------------------------------------------------------------------ */

export const flavors: Flavor[] = [
  // — Helados de crema —
  {
    id: "dulce-de-leche",
    name: "Dulce de leche",
    description: "El clásico argentino: cremoso, intenso y con el punto justo de caramelo.",
    category: "crema",
    image: "1576506295286-5cda18df43e7",
    tag: "Favorito",
  },
  {
    id: "ddl-granizado",
    name: "Dulce de leche granizado",
    description: "Nuestro dulce de leche con lluvia de chocolate crocante en cada cucharada.",
    category: "crema",
    image: "1629385744299-74b9cf013f52",
  },
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Cacao seleccionado, textura sedosa y un final profundo.",
    category: "crema",
    image: "1562790879-dfde82829db0",
  },
  {
    id: "chocolate-amargo",
    name: "Chocolate amargo",
    description: "Intenso y elegante, con alto porcentaje de cacao. Para los que van en serio.",
    category: "crema",
    image: "1580915411954-282cb1b0d780",
  },
  {
    id: "vainilla",
    name: "Vainilla",
    description: "Vainilla de verdad, suave y perfumada. Simple y perfecta.",
    category: "crema",
    image: "1568903880699-b53f3e0c2b96",
  },
  {
    id: "tramontana",
    name: "Tramontana",
    description: "Crema americana con vetas de dulce de leche y galletitas bañadas en chocolate.",
    category: "crema",
    image: "1560008581-09826d1de69e",
  },
  {
    id: "oreo",
    name: "Oreo",
    description: "Crema de vainilla con trozos generosos de galletita de chocolate.",
    category: "crema",
    image: "1649348361043-0b6ed964508c",
  },
  {
    id: "frutilla-crema",
    name: "Frutilla a la crema",
    description: "Frutillas frescas fundidas en crema. Dulce, suave y bien rosado.",
    category: "crema",
    image: "1633933358116-a27b902fad35",
  },
  {
    id: "crema-americana",
    name: "Crema americana",
    description: "La crema más pura: leche, crema y nada que esconder.",
    category: "crema",
    image: "1594900543396-760a9add24ee",
  },
  {
    id: "banana-split",
    name: "Banana split",
    description: "Banana madura, dulce de leche y chocolate. Un postre en un gusto.",
    category: "crema",
    image: "1724805053558-aea1220afbfa",
  },

  // — Helados frutales —
  {
    id: "limon",
    name: "Limón",
    description: "Fresco, ácido y bien helado. El que limpia el paladar.",
    category: "frutales",
    image: "1580412012747-f5b444ca9a0f",
  },
  {
    id: "frutilla-agua",
    name: "Frutilla al agua",
    description: "Pura fruta, sin lácteos. Frutillas maduras y nada más.",
    category: "frutales",
    image: "1621096229451-38ce90f1035c",
  },
  {
    id: "maracuya",
    name: "Maracuyá",
    description: "Tropical, perfumado y con ese toque ácido que engancha.",
    category: "frutales",
    image: "1570197788417-0e82375c9371",
  },
  {
    id: "naranja",
    name: "Naranja",
    description: "Naranjas exprimidas en el día. Vibrante y refrescante.",
    category: "frutales",
    image: "1751688256197-e27a30081f51",
  },
  {
    id: "anana",
    name: "Ananá",
    description: "Dulce, jugoso y tropical. El verano en una cucharada.",
    category: "frutales",
    image: "1765478006783-2df9698dfef6",
  },

  // — Especiales —
  {
    id: "pistacho",
    name: "Pistacho",
    description: "Pistachos tostados, cremoso y con trocitos. Un pequeño lujo.",
    category: "especiales",
    image: "1603736029103-dafad0eb0906",
    tag: "Premium",
  },
  {
    id: "sambayon",
    name: "Sambayón",
    description: "Receta tradicional al oporto, suave y aterciopelado.",
    category: "especiales",
    image: "1477505982272-ead89926a577",
  },
  {
    id: "mascarpone",
    name: "Mascarpone",
    description: "Mascarpone italiano con un toque de frutos rojos.",
    category: "especiales",
    image: "1707553851664-5985b32734c0",
  },
  {
    id: "chocolate-almendras",
    name: "Chocolate con almendras",
    description: "Chocolate intenso con almendras tostadas y caramelizadas.",
    category: "especiales",
    image: "1690571135405-3606ad29cf05",
  },
  {
    id: "kinder",
    name: "Kinder",
    description: "Chocolate con leche y crema de avellanas. Puro antojo.",
    category: "especiales",
    image: "1557480091-8b815bba4064",
  },
  {
    id: "ferrero",
    name: "Ferrero",
    description: "Avellanas, chocolate y oblea crocante. El especial de la casa.",
    category: "especiales",
    image: "1581098721508-b9c242bb2e1b",
    tag: "Nuevo",
  },
];

/* ------------------------------------------------------------------ */
/*  FORMATOS / PRESENTACIONES                                          */
/* ------------------------------------------------------------------ */

export const presentations: Presentation[] = [
  {
    id: "cuarto",
    name: "1/4 kg",
    description: "Ideal para darte un gusto o compartir de a dos.",
    price: PRICES.cuarto,
    maxFlavors: FLAVOR_LIMITS.cuarto,
    image: "1628815870980-f416105d89b3",
  },
  {
    id: "medio",
    name: "1/2 kg",
    description: "Para compartir en pareja o con amigos.",
    price: PRICES.medio,
    maxFlavors: FLAVOR_LIMITS.medio,
    image: "1567206563064-6f60f40a2b57",
    badge: "Más pedido",
  },
  {
    id: "kilo",
    name: "1 kg",
    description: "La opción para la familia o la juntada.",
    price: PRICES.kilo,
    maxFlavors: FLAVOR_LIMITS.kilo,
    image: "1764337008605-44abfb0f3816",
    badge: "Rinde más",
  },
  {
    id: "cucurucho",
    name: "Cucurucho",
    description: "Cucurucho crocante, armado al momento.",
    price: PRICES.cucurucho,
    maxFlavors: FLAVOR_LIMITS.cucurucho,
    image: "1559703248-dcaaec9fab78",
  },
  {
    id: "vasito",
    name: "Vasito",
    description: "Práctico, rico y para el camino.",
    price: PRICES.vasito,
    maxFlavors: FLAVOR_LIMITS.vasito,
    image: "1534706936160-d5ee67737249",
  },
];

/* ------------------------------------------------------------------ */
/*  PROMOCIONES                                                        */
/* ------------------------------------------------------------------ */

export const promotions: Promotion[] = [
  {
    id: "promo-familiar",
    title: "Promo familiar",
    description: "Para la mesa grande: helado para todos y gustos para cada uno.",
    includes: ["1 kg + 1/4 kg de helado", "Hasta 6 gustos"],
    price: PRICES.promoFamiliar,
    regularPrice: PRICES.promoFamiliarRegular,
    maxFlavors: 6,
    image: "1648971413826-8377e3c65039",
    badge: "Ahorrás",
    accent: "blue",
  },
  {
    id: "combo-dos-medios",
    title: "Combo dos potes",
    description: "Dos potes de 1/2 kg para que nadie tenga que negociar los gustos.",
    includes: ["2 potes de 1/2 kg", "Hasta 6 gustos en total"],
    price: PRICES.promoCombo,
    regularPrice: PRICES.promoComboRegular,
    maxFlavors: 6,
    image: "1555992643-0c053cbd87e1",
    accent: "pink",
  },
  {
    id: "promo-finde",
    title: "Promo fin de semana",
    description: "Sábados y domingos, el kilo tiene precio especial.",
    includes: ["1 kg de helado", "Hasta 4 gustos", "Válida sábados y domingos"],
    price: PRICES.promoFinde,
    regularPrice: PRICES.promoFindeRegular,
    maxFlavors: 4,
    image: "1497034825429-c343d7c6a68f",
    badge: "Sáb y dom",
    accent: "gold",
  },
  {
    id: "especial-monte-carlo",
    title: "Especial Monte Carlo",
    description: "Medio kilo solo de nuestros sabores especiales, con salsa de chocolate de regalo.",
    includes: ["1/2 kg de sabores especiales", "Salsa de chocolate de regalo"],
    price: PRICES.promoEspecial,
    regularPrice: PRICES.promoEspecialRegular,
    maxFlavors: 3,
    allowedCategories: ["especiales"],
    image: "1630859885680-8f780e2e65a9",
    badge: "De la casa",
    accent: "chocolate",
  },
];
