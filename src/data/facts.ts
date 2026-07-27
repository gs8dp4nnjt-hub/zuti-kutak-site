// Real, verified facts sourced directly from ../../facts.json — do not hand-edit values here.
export const facts = {
  name: "Žuti kutak",
  category: "Dessert shop",
  phoneLocal: "061 353 489",
  phoneIntl: "+387 61 353 489",
  whatsappNumber: "38761353489",
  address: "Mala aleja 15, Ilidža",
  plusCode: "R8H4+XP Ilidža",
  lat: 43.8299871,
  lng: 18.3063968,
  hoursRaw: ["Monday, 9 AM to 11 PM"],
  rating: 4.7,
  facebook: "https://www.facebook.com/Zutikutak/",
  mapsUrl:
    "https://www.google.com/maps/place/%C5%BDuti+kutak/@43.8299871,18.3063968,167m/data=!3m1!1e3!4m6!3m5!1s0x4758ca6aa4d73c13:0x6465e27be2c3cf46!8m2!3d43.8299873!4d18.3068356!16s%2Fg%2F11bztfmsf7?entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D&hl=en",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=0x4758ca6aa4d73c13:0x6465e27be2c3cf46",
} as const;

// Derived, cleaned values for use in href attributes.
export const telHref = `tel:${facts.phoneIntl.replace(/[^\d+]/g, "")}`;
export const waHref = (message: string) =>
  `https://wa.me/${facts.whatsappNumber}?text=${encodeURIComponent(message)}`;
export const mapsEmbedSrc = `https://www.google.com/maps?q=${facts.lat},${facts.lng}&output=embed`;
