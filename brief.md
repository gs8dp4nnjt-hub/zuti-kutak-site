# Design Brief — Žuti kutak (Dessert Shop, Ilidža)

Source of truth: `./facts.json`. All facts cited below are pulled directly from it; anything not present there is explicitly marked GENERIC and never presented as a verified fact about this business.

## 1. Archetype

**Restaurant/café archetype: menu-led with food-photography hero.** Category is literally "Dessert shop" — this is a food business where the product *is* the visual. With only 2 real photos and zero menu line-items, the build can't lean on a big photo grid or long real menu, so the hero has to do more work per asset and the offering section leans on generic-but-honest category framing (section 4).

Layout geometry devices (chosen because we have exactly 2 photos, not 10+, and zero copy-heavy content to fill a dense layout):

- **Asymmetric split hero**: photo-1.jpg bleeds off-canvas on one side (large, angled/rounded mask edge, not a plain rectangle) with the wordmark/eyebrow/CTA stacked on the other side. This lets one photo carry full hero weight instead of getting cropped small.
- **Duotone-to-color reveal panel** for photo-2.jpg lower on the page (about/story section): image sits desaturated/duotone-tinted in the yellow-accent color, then wipes to full color on scroll-into-view. This makes 2 photos feel like a deliberate two-act reveal instead of "we only had two."

## 2. Palette

| Token | Hex | Role |
|---|---|---|
| Background | `#FFFBF2` | warm off-white, bakery-case paper tone |
| Surface | `#FFF3D6` | soft butter-yellow card/section surface |
| Text | `#2B2118` | deep espresso-brown, warm black substitute |
| Accent | `#F5B921` | egg-yolk yellow — direct nod to "Žuti" (Yellow) in the name |
| Accent-2 | `#D94F2B` | warm caramelized-orange-red, for CTAs/highlights against the yellow |

Reasoning: the business's own name means "Yellow Corner" — the palette is built around that yellow directly rather than a generic dessert-shop pastel, paired with warm brown/cream to read as bakery/patisserie rather than a nail salon.

Contrast check: Text `#2B2118` on Background `#FFFBF2` — extremely high contrast (near-black on near-white), clears AA easily for body text. Accent `#F5B921` on Background fails AA for text-sized use (yellow-on-cream is too low-contrast) — **use Accent only for large graphic elements, icons, and backgrounds, never for small body text**; use Accent-2 `#D94F2B` on Background for any accent-colored text/links/CTAs, which clears AA at normal text sizes. Body text pair: Text `#2B2118` on Background `#FFFBF2`.

## 3. Type pair

- **Display**: Fraunces (Fontsource `@fontsource/fraunces`) — a warm, high-contrast serif with a soft, almost hand-drawn wonkiness that fits a small neighborhood dessert shop rather than a corporate bakery chain. Full support for Bosnian extended Latin (č, ć, đ, š, ž).
- **Body**: Karla (Fontsource `@fontsource/karla`) — clean rounded-edge grotesk, friendly and legible at small sizes, full Bosnian Latin coverage.

Hero typographic decision: an oversized, heavy-weight Fraunces display word ("Žuti kutak") set large and slightly irregular/wonky (subtle letter-baseline variation or a hand-set feel), paired beside a thin-weight Fraunces italic companion word (e.g. "poslastičarnica"/"dessert shop"); above both, a small, wide-tracked all-caps Karla eyebrow label (e.g. "ILIDŽA · MALA ALEJA 15").

## 4. Offering / services content

`menuOrServices` is empty in facts.json — no real items exist to list. The section is NOT omitted; it is built entirely from generic category-typical offerings, clearly labeled as such and carrying no prices.

**GENERIC — CATEGORY-TYPICAL, NOT VERIFIED PER-BUSINESS FACTS, NO PRICES** `[GENERIC]`:

- Kolači (torte i kremšnite) — Cakes & cream slices
- Sladoled — Ice cream
- Palačinke — Crepes/pancakes
- Domaći kolači po komadu — Homemade pastries by the slice
- Šejkovi i frape — Milkshakes & frappés
- Kafa i topli napici — Coffee & hot drinks
- Poklon kutije slatkiša — Gift boxes of sweets
- Rođendanske torte po narudžbi — Custom birthday cakes

## 5. Trust / why-choose-us

Real stat available: `rating: 4.7` (no `reviewCount`, so display the rating alone — do not fabricate a review count number or badge like "500+ reviews").

Stat block copy:

- **4.7 ★** — Google ocjena / Google rating *(real, from facts.json)*
- "Sve se pravi svježe, svaki dan." — "Everything made fresh, every day." *(generic, category-appropriate craft-pride line)*
- "Mali kutak, veliki ukusi." — "Small corner, big flavors." *(generic — plays on the shop's own name, not a fabricated claim)*
- "Idealno mjesto za slatku pauzu u Ilidži." — "The perfect spot for a sweet break in Ilidža." *(generic, location-grounded)*

## 6. Signature moment(s)

**Primary**: **Animated rating-ring counter** — the 4.7 rating draws in as a circular progress ring with the number counting up from 0 to 4.7 on scroll-into-view, rendered in Accent-2 against a yellow surface. Chosen because we have one strong real stat (`rating: 4.7`) and zero review quotes to build a testimonial carousel from — this is the highest-leverage real data point on the whole site, so it gets the hero-level animation treatment rather than sitting flat in a stat card.

**Supporting motion beats**:
1. **Duotone wipe reveal on photo-2.jpg** (about/story section) — image sits yellow-duotone-tinted, transitions to full color as it scrolls into view. Justified by having only 2 real photos: this makes the second photo a deliberate narrative beat instead of a throwaway thumbnail.
2. **Magnetic/tilt CTA cluster** on the WhatsApp + Call buttons in the contact section — buttons subtly follow cursor/tilt on hover/press. Justified because the site has thin content depth (no menu prices, no reviews) so the two real, working contact channels (`whatsappNumber`, `phoneIntl`) deserve outsized tactile emphasis as the site's actual conversion point.

## 7. Section list

1. **Hero** — asymmetric split with photo-1.jpg, wordmark "Žuti kutak," eyebrow with address. Feeds from: `name`, `address`, `photos[0]`.
2. **About/story** — short, grounded copy: dessert shop in Ilidža, category + location + the 4.7 rating signal. No founding date or years-in-business exists in facts.json, so none is invented — keep this section brief (2-3 sentences) rather than padded with fabricated history. Duotone-reveal treatment on photo-2.jpg here. Feeds from: `category`, `address`, `rating`, `photos[1]`.
3. **Offering** — the 8 GENERIC category-typical items from section 4, no prices. Feeds from: `category` (menuOrServices is empty, so entirely generic).
4. **Trust / why-choose-us** — rating-ring stat block from section 5. Feeds from: `rating`. *Omitted element: no `reviewCount`, so no "X reviews" badge — rating number stands alone.*
5. **Social proof** — collapsed into the trust section above per instructions, since `reviews` is empty. *Omitted element: no quote carousel — no review text exists to quote.*
6. **Location** — embedded map + directions + address. Feeds from: `lat`, `lng`, `address`, `plusCode`, `mapsUrl`. Pinned coordinate map is buildable since `lat`/`lng` are both present; link out to `mapsUrl` for full directions/reviews-on-Google.
7. **Contact** — Call + WhatsApp CTAs with magnetic-tilt motion. Feeds from: `phoneLocal`, `phoneIntl`, `whatsappNumber`. Also link `facebook` as the only existing web presence (no separate `website` or `instagram`). *Omitted element: no `instagram`, so no Instagram CTA/feed embed.*
8. **Footer** — hours + address + socials repeat. Feeds from: `hoursRaw` (only Monday, 9 AM–11 PM is listed — display exactly that single day, do not extrapolate or invent hours for Tuesday–Sunday), `address`, `facebook`. *Omitted element: no full 7-day hours table — show only the one verified day, phrased so it doesn't look like an error (e.g. "Ponedjeljak: 09:00–23:00" standing alone, not a blank weekly grid).*

## 8. Tone of voice

Bosnian copy should read like a friendly neighbor from Ilidža wrote it — informal "ti," short warm sentences, the kind of tone used in an actual conversation over the counter, never stiff corporate-brochure Bosnian or a literal translation from English. English copy should mirror that same casual warmth rather than sounding like a formal translation — natural, inviting, a little playful given the shop's own punny name (Yellow Corner). Example hero headline: **"Tvoj slatki ćošak u Ilidži"** → English equivalent: **"Your sweet little corner in Ilidža"** (not a literal "Your sweet corner" — "little corner" better carries the cozy, small-shop warmth "kutak" implies in Bosnian).
