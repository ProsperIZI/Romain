import type { APIRoute } from 'astro';
import { getAllMembres } from '../data/membres';

export const prerender = false;

function xmlUrl(loc: string) {
  return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
}

export const GET: APIRoute = async ({ site, locals }) => {
  const base = (site?.toString() ?? '/').replace(/\/$/, '');
  const db = locals.runtime.env.DB;
  const membres = await getAllMembres(db);

  const staticUrls = ['/', '/restou/', '/romain-wattiaux/'];
  const membreUrls = membres.map((m) => `/membres/${m.slug}/`);

  const urls = [...staticUrls, ...membreUrls].map((path) => xmlUrl(`${base}${path}`));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
