// POST /hit counts a page view by country and city (taken from Cloudflare's
// request.cf); GET /stats returns the totals. IP addresses are never stored.
const SITE = 'https://tracira.github.io';
const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python/i;

// Coordinates are rounded to 0.1 degree, about city level
const coord = (value) => (value === undefined ? null : Math.round(Number(value) * 10) / 10);

export default {
  async fetch(request, env) {
    const { pathname, searchParams } = new URL(request.url);

    if (pathname === '/hit' && request.method === 'POST') {
      const fromSite = request.headers.get('Origin') === SITE;
      const bot = BOTS.test(request.headers.get('User-Agent') || '');
      if (fromSite && !bot) {
        const cf = request.cf || {};
        const firstVisit = searchParams.get('new') === '1' ? 1 : 0;
        await env.DB.prepare(
          `INSERT INTO places (country, city, lat, lon, views, visitors)
           VALUES (?1, ?2, ?3, ?4, 1, ?5)
           ON CONFLICT (country, city) DO UPDATE SET views = views + 1, visitors = visitors + ?5`
        ).bind(cf.country || 'XX', cf.city || '', coord(cf.latitude), coord(cf.longitude), firstVisit).run();
      }
      return new Response(null, { status: 204 });
    }

    if (pathname === '/stats' && request.method === 'GET') {
      const { results } = await env.DB.prepare(
        'SELECT country, city, lat, lon, views, visitors FROM places ORDER BY visitors DESC, views DESC'
      ).all();
      return Response.json(
        { places: results },
        { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=60' } }
      );
    }

    return new Response('Not found', { status: 404 });
  },
};
