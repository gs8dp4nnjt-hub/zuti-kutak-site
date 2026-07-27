export type Lang = "bs" | "en";

export const offeringIcons = [
  "cake", "icecream", "pancake", "slice", "shake", "coffee", "gift", "birthday", "waffle",
] as const;

export const copy = {
  bs: {
    lang: "bs" as Lang,
    htmlLang: "bs",
    meta: {
      title: "Žuti kutak — slatkiši i poslastice, Ilidža",
      description:
        "Žuti kutak je poslastičarnica u Ilidži, Mala aleja 15. Kolači, sladoled, palačinke i vafle — tvoj slatki ćošak sa ocjenom 4.7 na Googleu.",
    },
    nav: {
      home: "Početna",
      about: "O nama",
      offering: "Ponuda",
      trust: "Zašto mi",
      location: "Lokacija",
      contact: "Kontakt",
      langSwitch: "EN",
      langSwitchHref: "en/",
    },
    hero: {
      eyebrow: "ILIDŽA · MALA ALEJA 15",
      titleBold: "Žuti",
      titleThin: "kutak",
      subtitle: "poslastičarnica",
      headline: "Tvoj slatki ćošak u Ilidži",
      lede: "Kolači, sladoled, palačinke i vafle — pravljeno svježe, u malom ćošku koji voliš.",
      ctaPrimary: "Pozovi nas",
      ctaSecondary: "Piši na WhatsApp",
    },
    about: {
      eyebrow: "O NAMA",
      heading: "Mali kutak, veliki ukusi",
      body: "Žuti kutak je poslastičarnica na Maloj aleji u Ilidži — mjesto gdje svratiš na brzu slatku pauzu ili se zadržiš uz kafu i kremšnitu. Ime govori samo za sebe: sve je toplo, žuto i domaće. Gostima se to očito sviđa — trenutna Google ocjena je 4.7.",
    },
    offering: {
      eyebrow: "PONUDA",
      heading: "Šta te čeka u kutku",
      note: "Za trenutnu ponudu i cijene, javi nam se direktno.",
      items: [
        { name: "Kolači, torte i kremšnite", desc: "Slojevi koje pamtiš poslije prvog zalogaja." },
        { name: "Sladoled", desc: "Hladna nagrada za svaki dan u godini." },
        { name: "Palačinke", desc: "Tanke, tople, s nadjevom po želji." },
        { name: "Vafle", desc: "Hrskave izvana, mekane iznutra." },
        { name: "Domaći kolači po komadu", desc: "Uzmi koliko želiš, probaj sve." },
        { name: "Šejkovi i frape", desc: "Kremasti, hladni, za osvježenje." },
        { name: "Kafa i topli napici", desc: "Društvo uz svaki slatki zalogaj." },
        { name: "Rođendanske torte po narudžbi", desc: "Za rođendane i proslave koje pamtiš." },
      ],
    },
    trust: {
      eyebrow: "ZAŠTO MI",
      heading: "Ocjena koja govori sama za sebe",
      ratingLabel: "Google ocjena",
      points: [
        "Sve se pravi svježe, svaki dan.",
        "Mali kutak, veliki ukusi.",
        "Idealno mjesto za slatku pauzu u Ilidži.",
      ],
    },
    location: {
      eyebrow: "LOKACIJA",
      heading: "Nađi svoj kutak",
      addressLabel: "Adresa",
      directions: "Otvori u Google Maps",
    },
    contact: {
      eyebrow: "KONTAKT",
      heading: "Javi nam se",
      call: "Pozovi",
      whatsapp: "WhatsApp",
      facebook: "Facebook",
      whatsappMessage:
        "Pozdrav, vidio/la sam vašu stranicu Žuti kutak i zanima me ponuda.",
      phoneLabel: "Telefon",
    },
    footer: {
      hoursHeading: "Radno vrijeme",
      hoursLine: "Ponedjeljak: 09:00–23:00",
      addressHeading: "Adresa",
      socialsHeading: "Pratite nas",
      rights: "Sva prava zadržana.",
    },
    rateUs: {
      redirecting: "Preusmjeravamo vas na Google recenzije…",
      manualLink: "Ako preusmjeravanje ne uspije, kliknite ovdje.",
    },
  },
  en: {
    lang: "en" as Lang,
    htmlLang: "en",
    meta: {
      title: "Žuti kutak — Dessert Shop in Ilidža",
      description:
        "Žuti kutak is a dessert shop in Ilidža, Mala aleja 15. Cakes, ice cream, crepes and waffles — your sweet little corner, rated 4.7 on Google.",
    },
    nav: {
      home: "Home",
      about: "About",
      offering: "Menu",
      trust: "Why us",
      location: "Location",
      contact: "Contact",
      langSwitch: "BS",
      langSwitchHref: "bs/",
    },
    hero: {
      eyebrow: "ILIDŽA · MALA ALEJA 15",
      titleBold: "Žuti",
      titleThin: "kutak",
      subtitle: "dessert shop",
      headline: "Your sweet little corner in Ilidža",
      lede: "Cakes, ice cream, crepes and waffles — made fresh, in a small corner you'll love.",
      ctaPrimary: "Call us",
      ctaSecondary: "Message on WhatsApp",
    },
    about: {
      eyebrow: "ABOUT",
      heading: "Small corner, big flavors",
      body: "Žuti kutak is a dessert shop on Mala aleja in Ilidža — the kind of place you duck into for a quick sweet break, or settle into with coffee and a cream slice. The name says it all: everything here is warm, yellow, and homemade. Guests clearly agree — the current Google rating sits at 4.7.",
    },
    offering: {
      eyebrow: "MENU",
      heading: "What's waiting in the corner",
      note: "For current offerings and pricing, reach out to us directly.",
      items: [
        { name: "Cakes & cream slices", desc: "Layers you'll remember after the first bite." },
        { name: "Ice cream", desc: "A cold reward for any day of the year." },
        { name: "Crepes", desc: "Thin, warm, filled however you like." },
        { name: "Waffles", desc: "Crisp outside, soft inside." },
        { name: "Homemade pastries by the slice", desc: "Take as much as you want, try it all." },
        { name: "Milkshakes & frappés", desc: "Creamy, cold, endlessly refreshing." },
        { name: "Coffee & hot drinks", desc: "Good company for every sweet bite." },
        { name: "Custom birthday cakes", desc: "For birthdays and celebrations you'll remember." },
      ],
    },
    trust: {
      eyebrow: "WHY US",
      heading: "A rating that speaks for itself",
      ratingLabel: "Google rating",
      points: [
        "Everything made fresh, every day.",
        "Small corner, big flavors.",
        "The perfect spot for a sweet break in Ilidža.",
      ],
    },
    location: {
      eyebrow: "LOCATION",
      heading: "Find your corner",
      addressLabel: "Address",
      directions: "Open in Google Maps",
    },
    contact: {
      eyebrow: "CONTACT",
      heading: "Get in touch",
      call: "Call",
      whatsapp: "WhatsApp",
      facebook: "Facebook",
      whatsappMessage:
        "Hi, I saw your Žuti kutak page and I'd like to know more about your offerings.",
      phoneLabel: "Phone",
    },
    footer: {
      hoursHeading: "Hours",
      hoursLine: "Monday: 09:00–23:00",
      addressHeading: "Address",
      socialsHeading: "Follow us",
      rights: "All rights reserved.",
    },
    rateUs: {
      redirecting: "Redirecting you to Google reviews…",
      manualLink: "If the redirect doesn't work, click here.",
    },
  },
} as const;

export const languages: Lang[] = ["bs", "en"];
