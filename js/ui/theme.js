// Theme button: one button that goes from Auto to Day to Night and back. Auto
// follows the OS; Day and Night set data-theme on <html> (css/tokens.css). The
// choice is kept on the device.
export const THEME_KEY = 'ramboo-cele.theme'; // same key in js/theme-init.js
export const THEMES = ['auto', 'day', 'night'];
const NAMES = { auto: 'Auto', day: 'Day', night: 'Night' };
const PAGE = { day: '#e6e9e4', night: '#0f1318' }; // --page, for the browser's own chrome
const ICONS = {
  auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  night: '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/>',
};

export function mountTheme(doc, storage) {
  const read = () => {
    try { const t = storage && storage.getItem(THEME_KEY); return THEMES.includes(t) ? t : 'auto'; } catch { return 'auto'; }
  };
  const button = doc.getElementById('theme-button');
  const metas = [...doc.querySelectorAll('meta[name="theme-color"]')];
  const defaults = metas.map((m) => m.getAttribute('content'));
  let current = 'auto';
  const after = (theme) => THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];

  function apply(theme) {
    current = theme;
    if (theme === 'auto') delete doc.documentElement.dataset.theme;
    else doc.documentElement.dataset.theme = theme;
    metas.forEach((m, i) => m.setAttribute('content', theme === 'auto' ? defaults[i] : PAGE[theme]));
    if (button) {
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[theme]}</svg><span>${NAMES[theme]}</span>`;
      button.setAttribute('aria-label', `Theme: ${NAMES[theme]}. Change to ${NAMES[after(theme)]}`);
      button.title = `Theme: ${NAMES[theme]}`;
    }
  }

  function set(theme) {
    if (!THEMES.includes(theme)) return;
    try { if (storage) storage.setItem(THEME_KEY, theme); } catch { /* not saved: lasts for this visit */ }
    apply(theme);
  }

  if (button) button.addEventListener('click', () => set(after(current)));
  apply(read());
  return { get: () => current, set };
}
