import { icon } from '../lib/icons.js';

// public/Update.json is the one file a release touches: it carries the version
// and the asset URL, so nothing here has to change when a build ships.
const MANIFEST = '/Update.json';

const IDLE_META = 'Windows 10 / 11 · x64';

export function createDownload() {
  const el = document.createElement('div');
  el.className = 'dl';
  el.dataset.state = 'idle';
  el.innerHTML = `
    <button class="dl__btn" type="button" data-start>
      <span class="dl__body">
        <span class="dl__icon" data-icon>${icon('arrowDown', 16)}</span>
        <span class="dl__text">
          <span class="dl__label" data-label>Download Sagacious</span>
          <span class="dl__meta" data-meta>${IDLE_META}</span>
        </span>
      </span>
    </button>
    <p class="dl__status" data-status role="status" aria-live="polite"></p>`;

  const button = el.querySelector('[data-start]');
  const iconEl = el.querySelector('[data-icon]');
  const label = el.querySelector('[data-label]');
  const meta = el.querySelector('[data-meta]');
  const status = el.querySelector('[data-status]');

  let resetTimer = 0;

  function setIdle() {
    el.dataset.state = 'idle';
    label.textContent = 'Download Sagacious';
    meta.textContent = IDLE_META;
    iconEl.innerHTML = icon('arrowDown', 16);
    status.textContent = '';
  }

  function announce(text) {
    status.textContent = text;
  }

  async function start() {
    if (el.dataset.state === 'busy') return;
    window.clearTimeout(resetTimer);

    el.dataset.state = 'busy';
    label.textContent = 'Starting download';
    meta.textContent = 'Contacting the release host';
    iconEl.innerHTML = icon('arrowDown', 16);

    try {
      const response = await fetch(MANIFEST, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { download_url: url } = await response.json();
      if (!url) throw new Error('manifest has no download_url');

      // The asset host answers with Content-Disposition: attachment, so the
      // browser saves the file and this page stays where it is.
      window.location.href = url;

      el.dataset.state = 'done';
      label.textContent = 'Download started';
      meta.textContent = 'Saving to your downloads';
      iconEl.innerHTML = icon('check', 16);
      announce('Download started. Your browser is saving Sagacious.exe.');

      resetTimer = window.setTimeout(() => {
        if (el.dataset.state === 'done') setIdle();
      }, 6000);
    } catch (error) {
      el.dataset.state = 'error';
      label.textContent = 'Download failed — try again';
      meta.textContent = 'The release manifest could not be read';
      iconEl.innerHTML = icon('reset', 16);
      announce('The release manifest could not be read. Try again in a moment.');
    }
  }

  button.addEventListener('click', start);

  return {
    el,
    destroy() {
      window.clearTimeout(resetTimer);
      button.removeEventListener('click', start);
    },
  };
}
