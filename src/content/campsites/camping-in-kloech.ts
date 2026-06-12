import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-in-kloech";

const campingInKloech: CampsiteConfig = {
  name: "Camping in Klöch",
  shortName: "Klöch",
  slug: "camping-in-kloech",
  ort: "Klöch",
  region: "Steiermark",
  brandKind: "Camping",
  regionLong: "Vulkanland Steiermark · Südoststeiermark · Österreich",

  heroVariant: "center",

  claim: "Campingurlaub mitten in den Klöcher Weinbergen",
  claimEmphasis: "Klöcher Weinbergen",
  emailDetail: "die Lage mitten im steirischen Vulkanland",
  intro:
    "Klein, familiär und mitten im Weinort Klöch: Bei Familie Puff stellst du Wohnmobil, Wohnwagen oder Zelt zwischen Weinberge und Vulkanhügel — Wandern, Radeln und die Parktherme liegen vor der Tür.",

  statement: {
    text: "Bei uns campst du dort, wo der Klöcher Traminer wächst — zwischen Weinhängen, Buschenschank und Vulkanhügeln.",
    emphasis: "Klöcher Traminer",
  },

  pillars: [
    {
      title: "Mitten im Weinland",
      text: "Rund um den Platz ziehen sich die Weinhänge von Klöch — Heimat des berühmten Klöcher Traminers und unzähliger Buschenschänken.",
      image: { src: `${IMG}/gallery-c536635f56.webp`, alt: "Weinberge und Hügel rund um Klöch" },
    },
    {
      title: "Dein Stellplatz",
      text: "Ebene Plätze für Wohnmobil, Wohnwagen und Zelt, jeder mit Stromanschluss — ruhig gelegen unter Bäumen am Ortsrand.",
      image: { src: `${IMG}/gallery-54f00cf263.webp`, alt: "Silberfarbener Camper Van auf dem Kiesstellplatz in Klöch" },
    },
    {
      title: "Wein, Wandern, Radeln",
      text: "Direkt ab dem Platz führen Traminer-Wanderweg und Weinberg-Radtouren durch die ehemalige Vulkanlandschaft.",
      image: { src: `${IMG}/gallery-391fdf8903.webp`, alt: "Weingärten mit reifen Trauben bei Klöch" },
    },
  ],

  usps: [
    "Stellplätze mit Strom",
    "Gratis WLAN",
    "Ganzjährig geöffnet",
    "Kinder bis 15 frei",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Klein, persönlich, mittendrin",
    headingEmphasis: "persönlich",
    intro:
      "Familie Puff führt den Platz selbst — überschaubar und ruhig. Du stehst direkt im Weinort Klöch: Vinothek und Buschenschank sind zu Fuß erreichbar, die Parktherme Bad Radkersburg nur eine kurze Fahrt entfernt.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-d8fdbd8ea8.webp`, alt: "Luftaufnahme von Klöch mit Weinbergen, Kirche und Burgruine" },
  },

  breather: {
    image: { src: `${IMG}/gallery-a75fdc40cb.webp`, alt: "Weingarten mit Kellerstöckl in den Hügeln von Klöch" },
    line: "Zwischen Reben und Vulkanhügeln wird der Tag wie von selbst langsamer.",
  },

  camping: {
    heading: "Camping mitten in Klöch",
    intro:
      "Überschaubarer Familienplatz mit allem fürs Wesentliche — Strom, Sanitär und Abwaschküche, dazu Gratis-WLAN und kurze Wege ins Dorf.",
    features: [
      {
        title: "Der Platz von oben",
        text: "Mitten im Dorf gelegen: ebene Stellplätze zwischen Häusern, Weingärten und Vulkanhügeln — und das ganzjährig geöffnet.",
        image: { src: `${IMG}/gallery-43450f288e.webp`, alt: "Luftbild des Campingplatzes mitten im Ort Klöch" },
      },
      {
        title: "Warmwasser-Duschen",
        text: "Gepflegte Duschen mit warmem Wasser im sauberen Sanitärbereich — kurze Wege von jedem Stellplatz aus.",
        image: { src: `${IMG}/gallery-3304859a83.webp`, alt: "Dusche im Sanitärgebäude des Campingplatzes" },
      },
      {
        title: "Abwaschküche fürs Geschirr",
        text: "Eigene Abwaschmöglichkeit mit Spüle für dein Geschirr — praktisch nach dem gemeinsamen Kochen am Platz.",
        image: { src: `${IMG}/gallery-0483c0238d.webp`, alt: "Abwaschküche mit Spüle für das Geschirr der Gäste" },
      },
      {
        title: "Mitten im Weinort Klöch",
        text: "Du campst direkt im Ort: Vinothek, Buschenschank und Wanderwege beginnen nur ein paar Schritte vom Platz.",
        image: { src: `${IMG}/gallery-2134f0fcd5.webp`, alt: "Ortsschild „Bis bald in Klöch“ am Ortseingang" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Raus ins Klöcher Weinland",
    intro:
      "Wandern auf dem Traminerweg, Radrunden durchs Vulkanland und ein Glas Klöcher Traminer beim Buschenschank — rund um den Platz ist viel los.",
    items: [
      {
        title: "Traminerweg wandern",
        text: "Der Klöcher Traminer-Wanderweg führt in zwei Abschnitten (7 und 6,5 km) über den Klöchberg und die Weinhänge zurück ins Dorf.",
        image: { src: `${IMG}/gallery-028ff3fdd2.webp`, alt: "Wanderweg durch herbstliche Weingärten bei Klöch" },
      },
      {
        title: "Wein, Vinothek & Buschenschank",
        text: "Welschriesling, Weißburgunder und der berühmte Traminer wachsen rund um Klöch — verkostet in Vinothek und Buschenschank.",
        image: { src: `${IMG}/gallery-9fbae3718d.webp`, alt: "Winzer bei der Arbeit in den Weingärten von Klöch" },
      },
      {
        title: "Burgruine & Aussichtswarte",
        text: "Über den Weinbergen thronen die Burgruine Klöch und die Aussichtswarte — kurze Wanderungen mit weitem Blick ins Grenzland.",
        image: { src: `${IMG}/gallery-2e260c9fda.webp`, alt: "Herbstlicher Weingarten mit Kirche und Burgruine Klöch" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Klöch",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A2 Südautobahn ins steirische Vulkanland, dann den Schildern Richtung Klöch folgen — Klöch 16 liegt mitten im Ort.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Bad Radkersburg, von dort rund 15 Minuten mit dem Auto — Abholung nach Absprache.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Der Flughafen Graz liegt etwa eine Autostunde entfernt.",
      },
    ],
  },

  galerie: {
    heading: "Klöch durch die Jahreszeiten",
    headingEmphasis: "Klöch",
    intro:
      "Von goldenen Weinbergen im Herbst bis zum Blick über die Dächer von Klöch — ein paar Eindrücke rund um den Platz.",
    tag: "Vulkanland Steiermark",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-e1659a3328.webp`, alt: "Sonnenuntergang hinter den Weinreben bei Klöch" },
      { src: `${IMG}/gallery-b680f8239b.webp`, alt: "Blick über die Dächer und die Kirche von Klöch" },
      { src: `${IMG}/gallery-72fedc0f22.webp`, alt: "Weinlaub-überwachsenes Kellerstöckl in den Klöcher Weinbergen" },
      { src: `${IMG}/gallery-aefcccee86.webp`, alt: "Pappel und Weingärten im Abendlicht bei Klöch" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Weinland",
    headingEmphasis: "im Weinland",
    intro:
      "Sag uns Zeitraum und Fahrzeug — Familie Puff bestätigt deinen Stellplatz persönlich. Um telefonische Voranmeldung wird gebeten.",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz pro Nacht · Kinder bis 15 Jahre frei · zzgl. Kurtaxe € 2 pro Person/Nacht · Strom € 0,70/kWh · Hund € 1 — Stand Quelle, bei Buchung bestätigen.",
    highlight: { title: "7 = 6", text: "Bleibst du sieben Nächte, ist eine davon geschenkt." },
    categories: [
      { id: "wohnmobil", label: "Wohnmobil", perNight: 20 },
      { id: "wohnwagen", label: "Wohnwagen + Auto", perNight: 24 },
      { id: "zelt-klein", label: "Kleines Zelt", perNight: 16 },
      { id: "zelt-gross", label: "Großes Zelt", perNight: 20 },
    ],
  },

  kontakt: {
    coords: { lat: 46.764231, lng: 15.966886, approx: true },
    tel: "+43 664 1812337",
    telHref: "tel:+436641812337",
    mail: "admin@camping-in-kloech.at",
    adresse: "Klöch 16 · 8493 Klöch · Steiermark",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default campingInKloech;
