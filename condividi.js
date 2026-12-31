(() => {
  const cleanPage = new URL(location.pathname, location.origin);

  function pageUrl(page, params = {}, anchor = '') {
    const url = new URL(page, cleanPage);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    url.hash = anchor;
    return url;
  }

  function serviceUrl(category, anchor) {
    return pageUrl('consigli-verde.html', { categoria: category }, anchor);
  }

  function plantUrl(id, category) {
    if (!/^\d{1,12}$/.test(String(id))) return null;
    const params = category ? { categoria: category, plant: id } : { plant: id };
    return pageUrl('consigli-verde.html', params, 'plant-detail');
  }

  function setTarget(button, target, title) {
    button.dataset.share = String(target);
    button.dataset.shareTitle = title;
    button.setAttribute('aria-label', `Condividi ${title}`);
  }

  function button(target, title) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'share-link';
    trigger.textContent = 'Condividi';
    trigger.setAttribute('aria-haspopup', 'dialog');
    setTarget(trigger, target, title);
    return trigger;
  }

  function previewUrl(destination) {
    const origin = location.hostname.endsWith('.github.io') ? 'https://almagiardini.pages.dev' : location.origin;
    const url = new URL('/anteprima/', origin);
    const anchor = destination.hash.slice(1);
    const category = destination.searchParams.get('categoria');
    const key = category?.toLowerCase().replaceAll(' ', '-');
    const plant = destination.searchParams.get('plant');
    const news = destination.searchParams.get('notizia');
    const pathname = destination.pathname.replace(/\.html$/, '');

    if (news && anchor === 'notizia-condivisa') {
      url.pathname += 'notizia';
      url.searchParams.set('url', news);
    } else if (plant && /^\d{1,12}$/.test(plant)) {
      url.pathname += 'pianta/' + plant;
      if (key) url.searchParams.set('servizio', key);
    } else if (key && pathname.endsWith('/consigli-verde')) {
      url.pathname += 'servizio/' + key;
      if (anchor) url.searchParams.set('sezione', anchor);
    } else if (pathname.endsWith('/potature-siepi')) {
      url.pathname += anchor === 'ricerca-piante' ? 'ricerca-potature-siepi' : 'potature-siepi';
    } else {
      url.pathname += anchor || 'sito';
    }
    return url;
  }

  let dialog;
  let opener;
  function buildDialog() {
    const modal = document.createElement('dialog');
    modal.className = 'alma-share';
    modal.setAttribute('aria-labelledby', 'alma-share-heading');
    modal.innerHTML = `
      <button class="alma-share-close" type="button" aria-label="Chiudi condivisione" autofocus>×</button>
      <h2 id="alma-share-heading">Condividi</h2>
      <p class="alma-share-title"></p>
      <label for="alma-share-url">Link da condividere</label>
      <input id="alma-share-url" type="text" inputmode="url" readonly>
      <div class="alma-share-actions">
        <button type="button" data-share-copy>Copia link</button>
        <button type="button" data-share-native hidden>Condividi dal telefono</button>
        <a data-share-whatsapp target="_blank" rel="noopener">WhatsApp ↗</a>
        <a data-share-facebook target="_blank" rel="noopener">Facebook ↗</a>
        <a data-share-email>E-mail ↗</a>
      </div>
      <p class="alma-share-feedback" role="status"></p>`;
    const field = modal.querySelector('input');
    const feedback = modal.querySelector('.alma-share-feedback');
    const native = modal.querySelector('[data-share-native]');
    native.hidden = typeof navigator.share !== 'function';

    modal.querySelector('.alma-share-close').addEventListener('click', () => modal.close());
    modal.addEventListener('close', () => opener?.focus());
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const bounds = modal.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
    });
    modal.querySelector('[data-share-copy]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        feedback.textContent = 'Link copiato.';
      } catch {
        field.focus();
        field.select();
        feedback.textContent = 'Il link è selezionato. Puoi copiarlo da qui.';
      }
    });
    native.addEventListener('click', async () => {
      try {
        await navigator.share({ title: modal.querySelector('.alma-share-title').textContent, url: field.value });
      } catch (error) {
        if (error.name !== 'AbortError') feedback.textContent = 'Puoi copiare il link qui sopra.';
      }
    });
    document.body.append(modal);
    return modal;
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-share]');
    if (!trigger) return;
    const destination = new URL(trigger.dataset.share, cleanPage);
    if (destination.origin !== location.origin) return;
    const url = previewUrl(destination);
    const title = trigger.dataset.shareTitle || 'ALMAGIARDINI';
    opener = trigger;
    dialog ??= buildDialog();
    dialog.querySelector('.alma-share-title').textContent = title;
    dialog.querySelector('input').value = url.href;
    dialog.querySelector('.alma-share-feedback').textContent = '';
    dialog.querySelector('[data-share-whatsapp]').href = `https://wa.me/?text=${encodeURIComponent(title + '\n' + url.href)}`;
    dialog.querySelector('[data-share-facebook]').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url.href)}`;
    dialog.querySelector('[data-share-email]').href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url.href)}`;
    if (!dialog.open) dialog.showModal();
  });

  window.AlmaShare = { button, setTarget, pageUrl, serviceUrl, plantUrl };
})();
