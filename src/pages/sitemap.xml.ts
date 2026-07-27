import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const origin = "https://the-account.github.io";
  const base = "/zuti-kutak-site/";
  const urls = [`${origin}${base}bs/`, `${origin}${base}en/`];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
