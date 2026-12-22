import type { APIRoute } from 'astro';
import { getGames } from '../lib/games';

export const GET: APIRoute = async ({ site }) => {
  const urls = ['/', '/disclaimer/', '/privacy/', ...(await getGames()).map((g) => `/${g.id}/`)];
  const body = urls.map((u) => `<url><loc>${new URL(u, site)}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'content-type': 'application/xml' } },
  );
};
