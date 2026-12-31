const allowedOrigins = new Set([
  'https://ionut290.github.io',
  'https://almagiardini.pages.dev',
]);
const defaultOrigin = 'https://almagiardini.pages.dev';
const corsHeaders = origin => {
  const headers = {
    'access-control-allow-methods': 'GET, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'vary': 'Origin',
  };
  if (allowedOrigins.has(origin)) headers['access-control-allow-origin'] = origin;
  return headers;
};
const json = (body, status = 200, origin = defaultOrigin) => new Response(JSON.stringify(body), {
  status,
  headers: {
    ...corsHeaders(origin),
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'public, max-age=3600',
  },
});

export default {
  async fetch(request, env) {
    const requestOrigin = request.headers.get('Origin');
    const origin = requestOrigin || defaultOrigin;
    if (requestOrigin && !allowedOrigins.has(requestOrigin)) return json({ error: 'Origine non autorizzata' }, 403, defaultOrigin);
    const reply = (body, status = 200) => json(body, status, origin);
    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders(origin) });
    const url = new URL(request.url);
    if (request.method !== 'GET') return reply({ error: 'Metodo non supportato' }, 405);
    if (!env.PERENUAL_API_KEY) return reply({ error: 'Chiave API non configurata.' }, 503);
    const detailMatch = url.pathname.match(/^\/plants\/(\d+)$/);
    try {
      if (detailMatch) {
        const api = new URL(`https://perenual.com/api/v2/species/details/${detailMatch[1]}`);
        api.searchParams.set('key', env.PERENUAL_API_KEY);
        const response = await fetch(api, { headers: { accept: 'application/json' } });
        const p = await response.json();
        if (!response.ok) return reply({ error: 'Dettagli della pianta non disponibili.' }, 502);
        return reply({ data: {
          id: p.id, name: p.common_name || p.scientific_name?.[0] || 'Pianta',
          scientificName: p.scientific_name || [], otherName: p.other_name || [], family: p.family,
          origin: p.origin, type: p.type, description: p.description, cycle: p.cycle,
          dimensions: p.dimensions, watering: p.watering, wateringBenchmark: p.watering_general_benchmark,
          sunlight: p.sunlight, soil: p.soil, pruningMonths: p.pruning_month, pruningCount: p.pruning_count,
          growthRate: p.growth_rate, maintenance: p.maintenance, careLevel: p.care_level,
          propagation: p.propagation, floweringSeason: p.flowering_season, flowering: p.flowers,
          hardiness: p.hardiness, droughtTolerant: p.drought_tolerant, saltTolerant: p.salt_tolerant,
          invasive: p.invasive, pestSusceptibility: p.pest_susceptibility,
          image: p.default_image?.small_url || '',
        } });
      }
      if (url.pathname !== '/plants') return reply({ error: 'Endpoint non trovato' }, 404);
      const q = (url.searchParams.get('q') || '').trim().slice(0, 80);
      if (q.length < 2) return reply({ error: 'Scrivi almeno due caratteri.' }, 400);
      const api = new URL('https://perenual.com/api/v2/species-list');
      api.searchParams.set('key', env.PERENUAL_API_KEY); api.searchParams.set('q', q); api.searchParams.set('page', '1');
      const response = await fetch(api, { headers: { accept: 'application/json' } });
      const data = await response.json();
      if (!response.ok) return reply({ error: 'Il catalogo piante non è raggiungibile al momento.' }, 502);
      return reply({ data: (data.data || []).slice(0, 8).map(p => ({
        id: p.id, name: p.common_name || p.scientific_name?.[0] || 'Pianta',
        scientificName: p.scientific_name?.[0] || '', sunlight: p.sunlight || [], watering: p.watering || '',
      })) });
    } catch { return reply({ error: 'Errore temporaneo nella ricerca.' }, 502); }
  },
};
