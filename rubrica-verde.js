const track = document.querySelector('#rubrica-slide');

if (track) {
  const carousel = track.closest('.green-journal');
  const controls = carousel.querySelector('.journal-controls');
  const previous = controls.querySelector('[data-previous]');
  const next = controls.querySelector('[data-next]');
  const rotation = controls.querySelector('[data-rotation]');
  const count = controls.querySelector('.journal-count');
  const newsSlide = track.querySelector('[data-news-slide]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const videos = [...track.querySelectorAll('video')];
  const dateFormat = new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium', timeZone: 'UTC' });
  const sources = [
    {
      key: 'parchi',
      label: 'Parchi e foreste · Emilia-Romagna',
      base: 'https://ambiente.regione.emilia-romagna.it/it/parchi-natura2000/notizie/',
      photo: 'assets/servizi/prato-aiuole.webp'
    },
    {
      key: 'fitosanitario',
      label: 'Servizio fitosanitario · Emilia-Romagna',
      base: 'https://agricoltura.regione.emilia-romagna.it/fitosanitario/notizie/',
      photo: 'assets/servizi/potatura-siepi.webp'
    },
    {
      key: 'ispra',
      label: 'Biodiversità e ambiente · ISPRA',
      base: 'https://www.isprambiente.gov.it/it/news/',
      photo: 'assets/servizi/interventi-richiesta.webp'
    }
  ];
  let automatic = !motion.matches;
  let visible = false;
  let hovering = false;
  let loadingVideos = 0;
  let timer;

  function activeIndex() {
    return Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }

  function goTo(index, wrap = false) {
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: motion.matches || wrap ? 'instant' : 'smooth'
    });
  }

  function scheduleRotation() {
    clearTimeout(timer);
    if (!automatic || !visible || document.hidden || hovering || loadingVideos ||
        videos.some(video => !video.paused && !video.ended)) return;
    timer = setTimeout(() => {
      const index = (activeIndex() + 1) % track.children.length;
      goTo(index, index === 0);
      scheduleRotation();
    }, 15_000);
  }

  function setRotation(enabled) {
    automatic = enabled;
    rotation.textContent = enabled ? 'Pausa' : 'Riprendi';
    rotation.setAttribute('aria-label', enabled ? 'Metti in pausa lo scorrimento automatico' : 'Riprendi lo scorrimento automatico');
    count.setAttribute('aria-live', enabled ? 'off' : 'polite');
    scheduleRotation();
  }

  function updateControls() {
    const index = activeIndex();
    previous.disabled = index === 0;
    next.disabled = index === track.children.length - 1;
    const label = `${index + 1} di ${track.children.length}`;
    if (count.textContent !== label) {
      count.textContent = label;
      for (const video of videos) {
        if (!track.children[index].contains(video)) video.pause();
      }
      scheduleRotation();
    }
  }

  function move(direction) {
    const index = activeIndex() + direction;
    if (index >= 0 && index < track.children.length) {
      goTo(index);
      scheduleRotation();
    }
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rotation.addEventListener('click', () => setRotation(!automatic));
  track.addEventListener('scroll', updateControls, { passive: true });
  track.addEventListener('pointerdown', scheduleRotation, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  carousel.addEventListener('focusin', event => {
    if (event.target !== rotation && event.target.matches(':focus-visible')) setRotation(false);
  });
  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      hovering = true;
      scheduleRotation();
    }
  });
  carousel.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') {
      hovering = false;
      scheduleRotation();
    }
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  motion.addEventListener('change', () => { if (motion.matches) setRotation(false); });

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.35;
    if (!visible) {
      for (const video of videos) video.pause();
    }
    scheduleRotation();
  }, { threshold: 0.35 });
  visibility.observe(track);

  for (const video of videos) {
    const play = video.closest('.journal-video').querySelector('[data-play-video]');
    const source = video.querySelector('source');
    const url = source.src;
    video.controls = false;
    source.remove();
    play.hidden = false;
    for (const event of ['play', 'pause', 'ended']) video.addEventListener(event, scheduleRotation);
    play.addEventListener('click', async () => {
      loadingVideos++;
      scheduleRotation();
      play.disabled = true;
      play.textContent = 'Caricamento…';
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Video non disponibile');
        video.src = URL.createObjectURL(await response.blob());
        video.controls = true;
        play.hidden = true;
        if (visible && track.children[activeIndex()].contains(video)) {
          video.play().catch(() => { /* The native play control remains available. */ });
        }
      } catch {
        play.textContent = 'Riprova a caricare';
      } finally {
        loadingVideos--;
        play.disabled = false;
        scheduleRotation();
      }
    });
  }

  controls.hidden = false;
  setRotation(automatic);
  updateControls();

  function newsRow(article, base) {
    if (typeof article?.title !== 'string' || typeof article?.url !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(article.date)) return null;
    let url;
    try {
      url = new URL(article.url);
    } catch {
      return null;
    }
    const date = new Date(`${article.date}T00:00:00Z`);
    if (!url.href.startsWith(base) || !Number.isFinite(date.getTime())) return null;

    const row = document.createElement('li');
    const time = document.createElement('time');
    time.dateTime = article.date;
    time.textContent = dateFormat.format(date);
    const link = document.createElement('a');
    link.href = url.href;
    link.textContent = article.title;
    row.append(time, link);
    return row;
  }

  async function loadNews() {
    try {
      const response = await fetch('assets/rubrica/notizie.json');
      if (!response.ok) return;
      const snapshot = await response.json();
      const saved = snapshot.sources ?? { fitosanitario: snapshot.articles };
      const firstPages = [];
      const morePages = [];
      for (const source of sources) {
        const items = (saved[source.key] ?? []).slice(0, 4)
          .map(article => newsRow(article, source.base)).filter(Boolean);
        if (items.length) firstPages.push({ source, rows: items.slice(0, 2) });
        if (items.length > 2) morePages.push({ source, rows: items.slice(2) });
      }
      const stories = [...track.children].slice(2);
      [...firstPages, ...morePages].forEach(({ source, rows }, index) => {
        const slide = index === 0 ? newsSlide : newsSlide.cloneNode(true);
        slide.querySelector('.journal-media').src = source.photo;
        slide.querySelector('.journal-topic').textContent = source.label;
        slide.querySelector('h3').textContent = 'Notizie dal verde';
        slide.querySelector('.journal-headlines').replaceChildren(...rows);
        if (index > 0) {
          const story = stories[index - 1];
          if (story) story.after(slide);
          else track.append(slide);
        }
      });
      updateControls();
    } catch {
      // Keep the published fallback if the news snapshot is temporarily unavailable.
    }
  }

  loadNews();
}
