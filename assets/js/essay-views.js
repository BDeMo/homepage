(() => {
  'use strict';

  // Local previews and copies of the site must never affect the public counts.
  if (location.origin !== 'https://bdemo.github.io' ||
      !location.pathname.startsWith('/homepage/blog/')) return;

  const counters = document.querySelectorAll('[data-essay-number]');
  const article = document.currentScript.hasAttribute('data-record-view');
  const endpoint = 'https://abacus.jasoncameron.dev/';
  const format = new Intl.NumberFormat('en-US');
  let opened = false;

  async function update(counter, record) {
    const id = counter.dataset.essayNumber;
    if (!/^[1-9]\d*$/.test(id) || counter.hasAttribute('aria-busy')) return;
    const label = counter.querySelector('[data-view-count]');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    counter.setAttribute('aria-busy', 'true');
    try {
      const action = record ? 'hit' : 'get';
      const response = await fetch(endpoint + action + '/bdemo.github.io/homepage-essay-' + id, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: controller.signal
      });
      const data = await response.json();
      // An essay has no key until its first view. Other failures are not zeros.
      const unseen = !record && response.status === 404 && data.error === 'Key not found';
      const views = unseen ? 0 : data.value;
      if ((!response.ok && !unseen) || !Number.isSafeInteger(views) || views < 0) {
        throw new Error('Invalid view count');
      }
      label.textContent = format.format(views) + (views === 1 ? ' view' : ' views');
    } catch {
      // Never retry a hit. It may already have been processed.
      if (!label.textContent) label.textContent = 'Views unavailable';
    } finally {
      clearTimeout(timeout);
      counter.removeAttribute('aria-busy');
      counter.hidden = false;
    }
  }

  function refresh() {
    if (document.visibilityState !== 'visible') return;
    const record = article && !opened;
    opened = true;
    counters.forEach(counter => update(counter, record));
  }

  // Opening a background tab waits for its first display. Returning only reads.
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  refresh();
})();
