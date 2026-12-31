const track = document.querySelector('#rubrica-slide');

if (track) {
  const carousel = track.closest('.green-journal');
  const controls = carousel.querySelector('.journal-controls');
  const previous = controls.querySelector('[data-previous]');
  const next = controls.querySelector('[data-next]');
  const count = controls.querySelector('.journal-count');
  const latest = track.querySelector('[data-latest-news]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const regionalHost = 'https://agricoltura.regione.emilia-romagna.it';
  const dateFormat = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeZone: 'UTC' });

  function activeIndex() {
    return Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }

  function updateControls() {
    const index = activeIndex();
    previous.disabled = index === 0;
    next.disabled = index === track.children.length - 1;
    const label = `${index + 1} di ${track.children.length}`;
    if (count.textContent !== label) {
      count.textContent = label;
      for (const video of track.querySelectorAll('video')) {
        if (!track.children[index].contains(video)) video.pause();
      }
    }
  }

  function move(direction) {
    const index = activeIndex() + direction;
    if (index >= 0 && index < track.children.length) {
      track.scrollTo({ left: index * track.clientWidth, behavior: motion.matches ? 'instant' : 'smooth' });
    }
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      for (const video of track.querySelectorAll('video')) video.pause();
    }
  });
  visibility.observe(track);

  for (const wrapper of track.querySelectorAll('.journal-video')) {
    const video = wrapper.querySelector('video');
    const play = wrapper.querySelector('[data-play-video]');
    const source = video.querySelector('source');
    const url = source.src;
    video.controls = false;
    source.remove();
    play.hidden = false;
    play.addEventListener('click', async () => {
      play.disabled = true;
      play.textContent = 'Caricamento…';
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Video non disponibile');
        video.src = URL.createObjectURL(await response.blob());
        video.controls = true;
        play.hidden = true;
        if (track.children[activeIndex()].contains(video)) {
          video.play().catch(() => { /* The native play control remains available. */ });
        }
      } catch {
        play.textContent = 'Riprova a caricare';
      } finally {
        play.disabled = false;
      }
    });
  }

  controls.hidden = false;
  updateControls();

  async function loadRegionalNews() {
    try {
      const response = await fetch('assets/rubrica/notizie.json');
      if (!response.ok) return;
      const { articles } = await response.json();
      const items = [];
      for (const article of articles?.slice(0, 2) ?? []) {
        if (typeof article?.title !== 'string' || typeof article?.url !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(article.date)) continue;
        const url = new URL(article.url, regionalHost);
        const date = new Date(`${article.date}T00:00:00Z`);
        if (url.origin !== regionalHost || !url.pathname.startsWith('/fitosanitario/notizie/') ||
            !Number.isFinite(date.getTime())) continue;
        const row = document.createElement('li');
        const time = document.createElement('time');
        time.dateTime = article.date;
        time.textContent = dateFormat.format(date);
        const link = document.createElement('a');
        link.href = url.href;
        link.textContent = article.title;
        row.append(time, link);
        items.push(row);
      }
      if (items.length) latest.replaceChildren(...items);
    } catch {
      // Keep the published fallback if the news snapshot is temporarily unavailable.
    }
  }

  loadRegionalNews();
}
