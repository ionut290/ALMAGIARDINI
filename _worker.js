const BOTANY = 'https://almagiardini-botanica.ionut29019.workers.dev';
const HOME = '/';
const covers = '/assets/anteprime/';
const cards = {
  sito: ['ALMAGIARDINI — Il verde, curato bene', 'Cura del verde, potature e progettazione di giardini a Bologna.', 'giardino'],
  servizi: ['I servizi di ALMAGIARDINI', 'Potature, manutenzione, progettazione e cura degli spazi verdi.', 'manutenzione-giardini'],
  lavori: ['I lavori di ALMAGIARDINI', 'Guarda le foto prima e dopo gli interventi di cura del verde.', 'aiuola-via-mengoli'],
  azienda: ['Chi siamo · ALMAGIARDINI', 'Come ci prendiamo cura di giardini e spazi verdi a Bologna.', 'interventi-richiesta'],
  'come-lavoriamo': ['Come lavoriamo · ALMAGIARDINI', 'Dal primo contatto al sopralluogo e al lavoro finito.', 'progettazione-verde'],
  contatti: ['Contatti ALMAGIARDINI', 'Contatta ALMAGIARDINI per un sopralluogo o un preventivo.', 'giardino'],
  'potature-siepi': ['Potature e siepi', 'Cerca una pianta e scopri le caratteristiche botaniche delle specie da giardino.', 'potatura-siepi', '/potature-siepi'],
  'ricerca-potature-siepi': ['Ricerca botanica · Potature e siepi', 'Cerca ligustro, fotinia, alloro e altre piante da siepe.', 'potatura-siepi', '/potature-siepi#ricerca-piante'],
  'rubrica-verde': ['Il verde da vicino', 'Consigli di giardinaggio, salute delle piante, notizie e video.', 'prato-aiuole'],
  'rubrica-vasi-inverno': ['Come proteggere i vasi dal gelo', 'Riparare i vasi esposti e controllare il terriccio dei sempreverdi durante l’inverno.', 'vasi-inverno'],
  'rubrica-video-bombo': ['Un bombo tra i fiori', 'Guarda il video di un bombo che si sposta da un fiore all’altro.', 'bombo-fiori'],
  'rubrica-oidio-rose': ['Patina bianca sulle rose? Potrebbe essere oidio', 'I sintomi del mal bianco da osservare su foglie, germogli e boccioli.', 'prato-aiuole'],
  'rubrica-foglie-aiuole': ['Le foglie cadute tornano utili alle aiuole', 'Come riutilizzare le foglie cadute per coprire il terreno attorno alle piante.', 'pulizia-stagionale'],
  'rubrica-video-lattuga': ['Come spunta una piantina di lattuga', 'In questo video accelerato la lattuga emerge dal terreno.', 'lattuga'],
  'rubrica-video-fiore': ['Un fiore si apre in pochi secondi', 'Guarda come si distendono i petali in una ripresa accelerata.', 'fiore-timelapse'],
  'rubrica-video-geranio': ['Il geranio, dal bocciolo al fiore', 'Una sequenza di fotografie mostra l’apertura del fiore di geranio.', 'geranio'],
  'rubrica-video-germogli': ['Come crescono i germogli verso la luce', 'Osserva come i germogli di fagiolo mungo cambiano direzione mentre crescono.', 'germogli-luce'],
  'lavoro-aiuola-via-mengoli': ['Aiuola e giardino · Via Mengoli', 'Le foto prima e dopo il riordino dell’aiuola e del giardino.', 'aiuola-via-mengoli'],
  'lavoro-acero-negundo': ['Acero negundo · Prima e dopo la potatura', 'Le immagini della potatura di un acero negundo eseguita da ALMAGIARDINI.', 'acero-negundo'],
  'lavoro-ligustro-ca-de-fabbri': ['Ligustro · Ca’ de Fabbri', 'Potatura e riordino del ligustro. Guarda le foto del lavoro.', 'ligustro-ca-de-fabbri'],
  'lavoro-disboscamento': ['Disboscamento e recupero area', 'Le immagini dell’area prima e dopo lo sfalcio e la pulizia.', 'disboscamento'],
  'lavoro-liquidambar-magnolia': ['Liquidambar, magnolia e alberature', 'Guarda le immagini degli interventi di cura degli alberi.', 'liquidambar-magnolia']
};

const services = {
  "potatura-e-siepi": {
    "name": "Potatura e siepi",
    "image": "potatura-siepi",
    "description": "Una guida chiara per mantenere alberi, arbusti e siepi ordinati, vigorosi e proporzionati allo spazio.",
    "sections": {
      "guida": [
        "Una potatura fatta con criterio",
        "La potatura serve a guidare la crescita, rimuovere parti compromesse e mantenere la forma della pianta. Il periodo e il tipo di taglio dipendono dalla specie, dalla fioritura e dalle condizioni dell’esemplare: prima di intervenire è importante capire che risultato si vuole ottenere."
      ],
      "curiosita": [
        "Lo sapevi? · Potatura e siepi",
        "Molte siepi restano più folte alla base se anche la parte inferiore riceve luce. Una forma leggermente inclinata verso l’alto può aiutare a evitare che la base si spogli."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Potatura e siepi",
        "Cerca ligustro, lauroceraso, fotinia o un’altra specie per consultare i dati botanici."
      ],
      "domanda-1": [
        "Quando si pota una siepe?",
        "Dipende dalla specie, dalla fioritura e dal risultato desiderato. Prima di fissare il periodo è utile identificare la pianta."
      ],
      "domanda-2": [
        "Si può abbassare molto una siepe in una volta sola?",
        "Non sempre. Alcune specie tollerano tagli energici, altre possono soffrirne: valutiamo pianta, dimensioni e condizioni."
      ],
      "domanda-3": [
        "Cosa succede ai rami tagliati?",
        "Raccolta e gestione dei residui si concordano in base al lavoro."
      ]
    }
  },
  "manutenzione-giardini": {
    "name": "Manutenzione giardini",
    "image": "manutenzione-giardini",
    "description": "Una guida alla cura periodica del giardino: prato, siepi, bordure e passaggi, con interventi organizzati secondo la stagione.",
    "sections": {
      "guida": [
        "La cura regolare mantiene il giardino in equilibrio",
        "La manutenzione funziona quando si adatta al giardino e al periodo dell’anno. Un controllo regolare aiuta a individuare per tempo crescita disordinata, zone secche, ristagni o piante che hanno bisogno di una rifinitura."
      ],
      "curiosita": [
        "Lo sapevi? · Manutenzione giardini",
        "Il prato non cresce in modo uniforme tutto l’anno: temperatura, pioggia, esposizione e tipo di erba cambiano il ritmo. La cura migliore segue queste condizioni."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Manutenzione giardini",
        "Cerca una pianta del tuo giardino, per esempio alloro, rosa o ortensia."
      ],
      "domanda-1": [
        "Ogni quanto va mantenuto il giardino?",
        "La frequenza dipende da superficie, stagione, crescita e risultato desiderato. Possiamo concordarla dopo aver valutato lo spazio."
      ],
      "domanda-2": [
        "La manutenzione può comprendere anche le siepi?",
        "Sì, la rifinitura di siepi e bordure può rientrare nelle attività concordate."
      ],
      "domanda-3": [
        "Posso chiedere un intervento occasionale?",
        "Sì, valutiamo sia interventi periodici sia lavori singoli."
      ]
    }
  },
  "progettazione-del-verde": {
    "name": "Progettazione del verde",
    "image": "progettazione-verde",
    "description": "Idee pratiche per organizzare giardini e spazi esterni considerando luce, terreno, uso e manutenzione futura.",
    "sections": {
      "guida": [
        "Un progetto parte da come vivi lo spazio",
        "Prima di scegliere piante e materiali, osserviamo come viene usato il giardino e quali condizioni offre. Un progetto funzionale tiene conto delle ore di sole, dell’acqua disponibile, del terreno, dei percorsi e dello spazio che le piante occuperanno crescendo."
      ],
      "curiosita": [
        "Lo sapevi? · Progettazione del verde",
        "Lo stesso giardino può avere microclimi diversi: un muro al sole, una zona sotto gli alberi e un angolo riparato offrono condizioni differenti."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Progettazione del verde",
        "Cerca una specie e confronta luce, terreno, dimensioni e altre caratteristiche disponibili."
      ],
      "domanda-1": [
        "Da dove si comincia?",
        "Si parte da misure, esposizione, terreno, accessi e da come vuoi utilizzare lo spazio."
      ],
      "domanda-2": [
        "Posso mantenere le piante già presenti?",
        "Sì. Valutiamo salute, posizione e compatibilità con il progetto."
      ],
      "domanda-3": [
        "Anche un piccolo cortile si può organizzare bene?",
        "Sì. Percorsi chiari e scelte coerenti possono rendere funzionale anche uno spazio compatto."
      ]
    }
  },
  "prato-e-aiuole": {
    "name": "Prato e aiuole",
    "image": "prato-aiuole",
    "description": "Indicazioni per realizzare o riordinare superfici verdi e aiuole, scegliendo soluzioni adatte all’esposizione e all’uso.",
    "sections": {
      "guida": [
        "Prato e aiuole: prima il terreno, poi le piante",
        "Una superficie verde ordinata comincia dalla preparazione del terreno e dalla scelta di specie adatte alle condizioni del luogo. Sole, ombra, drenaggio e frequenza d’uso incidono sulla riuscita e sulla cura necessaria."
      ],
      "curiosita": [
        "Lo sapevi? · Prato e aiuole",
        "Una bordura definita separa prato e aiuola e rende più semplice rifinire i margini durante la manutenzione."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Prato e aiuole",
        "Cerca rosa, lavanda o un’altra specie per consultare le caratteristiche disponibili."
      ],
      "domanda-1": [
        "Quando è meglio seminare il prato?",
        "Dipende dal miscuglio, dal clima e dal terreno. Scegli una finestra con temperature adatte e possibilità di mantenere il suolo umido."
      ],
      "domanda-2": [
        "Come posso limitare le infestanti?",
        "Preparazione del terreno, piante adatte e pacciamatura possono aiutare; la soluzione varia secondo l’area."
      ],
      "domanda-3": [
        "Prato e aiuole richiedono molta acqua?",
        "Il fabbisogno dipende da specie, terreno, esposizione e fase di crescita."
      ]
    }
  },
  "pulizia-stagionale": {
    "name": "Pulizia stagionale",
    "image": "pulizia-stagionale",
    "description": "Il riordino del verde nei cambi di stagione: foglie, rami e residui vegetali, con attenzione alle aree di passaggio.",
    "sections": {
      "guida": [
        "Preparare il giardino al cambio di stagione",
        "Un riordino stagionale aiuta a mantenere fruibili vialetti e aree verdi e permette di osservare le condizioni di piante e siepi. Le attività cambiano in base al periodo, al meteo e alla vegetazione presente."
      ],
      "curiosita": [
        "Lo sapevi? · Pulizia stagionale",
        "Le foglie secche non sono sempre uno scarto: in alcune aiuole possono proteggere il terreno. Vanno tolte da scarichi, camminamenti e prato quando si accumulano."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Pulizia stagionale",
        "Cerca una pianta presente nel tuo spazio per consultare le sue esigenze botaniche."
      ],
      "domanda-1": [
        "Cosa comprende la pulizia stagionale?",
        "Può includere raccolta di foglie e ramaglie, riordino di aiuole e liberazione dei passaggi, secondo gli accordi."
      ],
      "domanda-2": [
        "Intervenite dopo vento o temporali?",
        "Possiamo valutare lavori puntuali; per rami grandi o situazioni complesse servono informazioni e una valutazione adeguata."
      ],
      "domanda-3": [
        "La potatura è inclusa?",
        "È un’attività distinta: se serve, la concordiamo in base alle piante presenti."
      ]
    }
  },
  "interventi-su-richiesta": {
    "name": "Interventi su richiesta",
    "image": "interventi-richiesta",
    "description": "Raccontaci il lavoro che hai in mente: valutiamo insieme lo spazio, le esigenze e i passaggi necessari.",
    "sections": {
      "guida": [
        "Ogni giardino può avere una necessità diversa",
        "Ci sono lavori che non rientrano in una manutenzione ordinaria: una pianta da sistemare, un’area da liberare o una parte del giardino da riordinare. Una descrizione chiara e qualche foto aiutano a capire meglio l’intervento."
      ],
      "curiosita": [
        "Lo sapevi? · Interventi su richiesta",
        "Una foto da lontano mostra accessi e contesto; un dettaglio ravvicinato aiuta a capire la condizione della pianta o dell’area."
      ],
      "ricerca-piante": [
        "Ricerca botanica · Interventi su richiesta",
        "Se il lavoro riguarda una pianta specifica, cerca qui il nome comune o botanico."
      ],
      "domanda-1": [
        "Posso chiedere un lavoro non presente nell’elenco?",
        "Sì. Raccontaci cosa serve e valutiamo insieme la richiesta."
      ],
      "domanda-2": [
        "Posso mandare le foto su WhatsApp?",
        "Sì, aiutano a capire meglio dimensioni, accesso e stato dell’area. Usa il pulsante per il preventivo."
      ],
      "domanda-3": [
        "Il preventivo è immediato?",
        "Dipende dal lavoro. A volte bastano le informazioni inviate, in altri casi può servire un sopralluogo."
      ]
    }
  }
};

const newsSources = {
  fitosanitario: ['https://agricoltura.regione.emilia-romagna.it/fitosanitario/notizie/', 'Servizio fitosanitario dell’Emilia-Romagna', 'potatura-siepi'],
  parchi: ['https://ambiente.regione.emilia-romagna.it/it/parchi-natura2000/notizie/', 'Parchi e foreste dell’Emilia-Romagna', 'prato-aiuole'],
  ispra: ['https://www.isprambiente.gov.it/it/news/', 'ISPRA', 'interventi-richiesta']
};

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function excerpt(value) {
  const text = String(value).trim();
  if (text.length <= 190) return text;
  return text.slice(0, 187).replace(/\s+\S*$/, '') + '…';
}

function serviceKey(key) {
  return Object.hasOwn(services, key) ? services[key] : null;
}

function asset(origin, path) {
  return new URL(path, origin).href;
}

function cover(origin, name) {
  return asset(origin, covers + name + '.jpg');
}

function plantData(id) {
  return fetch(`${BOTANY}/plants/${id}`, {
    signal: AbortSignal.timeout(3500),
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 21600, '400-599': 0 } }
  }).then(response => response.ok ? response.json() : null)
    .then(payload => payload?.data ?? null)
    .catch(() => null);
}

function botanyPhoto(value) {
  try {
    const url = new URL(value);
    const validHost = (
      (url.hostname === 's3.us-central-1.wasabisys.com' && url.pathname.startsWith('/perenual/species_image/')) ||
      (url.hostname === 'perenual.com' && url.pathname.startsWith('/storage/'))
    );
    return url.protocol === 'https:' && validHost && !url.username && !url.password && !url.port ? url : null;
  } catch {
    return null;
  }
}

async function plantPhoto(request, env, id) {
  const plant = await plantData(id);
  const photo = botanyPhoto(plant?.image);
  if (photo) {
    try {
      const response = await fetch(photo, { redirect: 'error', signal: AbortSignal.timeout(3500) });
      const type = response.headers.get('Content-Type');
      if (response.ok && /^(image\/jpeg|image\/png)(?:;|$)/i.test(type ?? '')) {
        return new Response(request.method === 'HEAD' ? null : response.body, {
          headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=21600' }
        });
      }
    } catch { /* The local cover is also used for plants without a photo. */ }
  }
  return env.ASSETS.fetch(new Request(cover(new URL(request.url).origin, 'prato-aiuole'), {
    method: request.method
  }));
}

async function newsArticleImage(articleUrl) {
  try {
    const response = await fetch(articleUrl.href, {
      headers: { Accept: 'text/html,application/xhtml+xml' },
      signal: AbortSignal.timeout(4500),
      cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 21600, '400-599': 0 } }
    });
    if (!response.ok || !/html/i.test(response.headers.get('Content-Type') ?? '')) return null;
    const html = await response.text();
    const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
    for (const tag of tags) {
      const attributes = Object.fromEntries(
        [...tag.matchAll(/([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
          .map(([, name, doubleQuoted, singleQuoted, bare]) => [
            name.toLowerCase(),
            doubleQuoted ?? singleQuoted ?? bare ?? ''
          ])
      );
      const property = (attributes.property || attributes.name || '').toLowerCase();
      if (property !== 'og:image' && property !== 'twitter:image') continue;
      const value = (attributes.content || '')
        .replace(/&amp;/gi, '&')
        .replace(/&#0*38;/gi, '&')
        .replace(/&quot;/gi, '"')
        .trim();
      if (!value) continue;
      const image = new URL(value, articleUrl);
      if (image.protocol === 'https:' && !image.username && !image.password && !image.port) return image.href;
    }
  } catch { /* Keep the article preview available if its source cannot be reached. */ }
  return null;
}

async function newsPreview(url, env) {
  const original = url.searchParams.get('url');
  if (!original || original.length > 700) return null;
  let articleUrl;
  try {
    articleUrl = new URL(original);
  } catch {
    return null;
  }
  const key = Object.keys(newsSources).find(name => {
    const [base] = newsSources[name];
    return articleUrl.href.startsWith(base) && articleUrl.pathname.length > new URL(base).pathname.length;
  });
  if (!key || articleUrl.username || articleUrl.password) return null;

  const [, source, photo] = newsSources[key];
  let title = 'Notizia da ' + source;
  let description = 'Leggi la notizia originale nella rubrica Il verde da vicino.';
  let article = null;
  try {
    const response = await env.ASSETS.fetch(asset(url.origin, '/assets/rubrica/notizie.json'));
    const snapshot = response.ok ? await response.json() : {};
    article = [...(snapshot.sources?.[key] ?? []), ...(snapshot.archive?.[key] ?? [])]
      .find(item => item.url === articleUrl.href);
    if (article?.title) {
      title = article.title;
      description = 'Notizia da ' + source + ' nella rubrica ALMAGIARDINI.';
    }
  } catch { /* Keep the source name if an older headline is unavailable. */ }
  const destination = new URL(HOME, url.origin);
  destination.searchParams.set('notizia', articleUrl.href);
  destination.hash = 'notizia-condivisa';
  let imageUrl = null;
  if (typeof article?.image === 'string') {
    try {
      const image = new URL(article.image, url.origin);
      if (image.protocol === 'https:' && !image.username && !image.password && !image.port) imageUrl = image.href;
    } catch { /* Use the image published by the original article. */ }
  }
  imageUrl ??= await newsArticleImage(articleUrl);
  return { title, description, photo, imageUrl, destination, params: { url: articleUrl.href } };
}

async function resolvePreview(url, env, type, id) {
  if (type === 'notizia' && !id) return newsPreview(url, env);
  if (type === 'servizio' && id) {
    const service = serviceKey(id);
    if (!service) return null;
    const requested = url.searchParams.get('sezione');
    const section = Object.hasOwn(service.sections, requested) ? requested : '';
    const [title, description] = section ? service.sections[section] : [service.name, service.description];
    const destination = new URL('/consigli-verde', url.origin);
    destination.searchParams.set('categoria', service.name);
    destination.hash = section;
    return { title, description, photo: service.image, destination, params: section ? { sezione: section } : {} };
  }
  if (type === 'pianta' && /^\d{1,12}$/.test(id ?? '')) {
    const key = url.searchParams.get('servizio');
    const service = serviceKey(key);
    const plant = await plantData(id);
    const scientific = Array.isArray(plant?.scientificName) ? plant.scientificName.join(', ') : '';
    const title = plant?.name || scientific || 'Scheda botanica ALMAGIARDINI';
    const destination = new URL('/consigli-verde', url.origin);
    if (service) destination.searchParams.set('categoria', service.name);
    destination.searchParams.set('plant', id);
    destination.hash = 'plant-detail';
    return {
      title,
      description: scientific ? `${scientific} · Scheda botanica, caratteristiche e indicazioni di cura.` : 'Caratteristiche botaniche e indicazioni di cura.',
      photo: service?.image || 'prato-aiuole',
      imageUrl: botanyPhoto(plant?.image) ? asset(url.origin, '/anteprima/foto-pianta/' + id) : null,
      destination,
      params: service ? { servizio: key } : {}
    };
  }
  if (id || !Object.hasOwn(cards, type)) return null;
  const [title, description, photo, target] = cards[type];
  const destination = new URL(target || HOME, url.origin);
  if (!target && type !== 'sito') destination.hash = type;
  return { title, description, photo, destination, params: {} };
}

function render(request, url, item) {
  const canonical = new URL(url.pathname, url.origin);
  for (const [key, value] of Object.entries(item.params)) canonical.searchParams.set(key, value);
  const title = escapeHtml(item.title);
  const description = escapeHtml(excerpt(item.description));
  const image = escapeHtml(item.imageUrl || cover(url.origin, item.photo));
  const imageMetadata = item.imageUrl ? '' : `
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">`;
  const html = `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${escapeHtml(canonical.href)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="it_IT">
  <meta property="og:site_name" content="ALMAGIARDINI">
  <meta property="og:url" content="${escapeHtml(canonical.href)}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${title}">${imageMetadata}
  <meta name="twitter:card" content="summary_large_image">
  <style>body{margin:0;background:#f6f5ee;color:#183b2c;font:16px/1.5 system-ui,sans-serif}main{max-width:560px;margin:6vh auto;padding:16px}img{width:100%;height:auto;border-radius:16px}a{display:inline-block;background:#183b2c;color:#fff;padding:12px 18px;border-radius:99px;text-decoration:none;font-weight:700}</style>
</head>
<body>
  <main>
    <img src="${image}" alt="">
    <h1>${title}</h1>
    <p>${description}</p>
    <a id="open-content" href="${escapeHtml(item.destination.href)}">Apri su ALMAGIARDINI</a>
  </main>
  <script>location.replace(document.getElementById('open-content').href);</script>
</body>
</html>`;
  return new Response(request.method === 'HEAD' ? null : html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=900',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = /^\/anteprima\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?\/?$/.exec(url.pathname);
    if (!match) {
      if (url.pathname.startsWith('/anteprima/')) return new Response('Contenuto non trovato.', { status: 404 });
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const [, type, id] = match;
    if (type === 'foto-pianta' && /^\d{1,12}$/.test(id ?? '')) return plantPhoto(request, env, id);
    const preview = await resolvePreview(url, env, type, id);
    if (!preview) return new Response('Contenuto non trovato.', { status: 404 });
    return render(request, url, preview);
  }
};
