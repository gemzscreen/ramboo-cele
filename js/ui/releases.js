// Version history on the About page, from content/releases.js. It stays folded behind one button, with the older
// versions behind a second one, so that the page stays short.
export const longDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
const NEWEST = 5;

export function mountReleases(root, releases) {
  const one = (r) => `
    <details class="solution-fold release">
      <summary>v${r.version.replace(' to ', ' to v')} · ${r.title}</summary>
      <div class="release-body"><p class="release-date">${longDate(r.date)}</p><ul>${r.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>
    </details>`;
  const older = releases.length - NEWEST;
  root.innerHTML = `
    <button type="button" class="release-open" aria-expanded="false" aria-controls="release-list" data-role="releases-open">
      <span><strong>Now on v${releases[0].version}: ${releases[0].title}</strong><small>${longDate(releases[0].date)}</small></span>
      <span class="release-more" data-role="releases-word"></span>
    </button>
    <div id="release-list" hidden>
      ${releases.slice(0, NEWEST).map(one).join('')}
      ${older > 0 ? `<button type="button" class="btn release-older" data-role="releases-older">Show ${older} older versions</button><div data-role="releases-rest" hidden>${releases.slice(NEWEST).map(one).join('')}</div>` : ''}
    </div>`;
  const button = root.querySelector('[data-role="releases-open"]'); const list = root.querySelector('#release-list');
  const open = (on) => { list.hidden = !on; button.setAttribute('aria-expanded', String(on)); root.querySelector('[data-role="releases-word"]').textContent = on ? 'Hide' : `See all ${releases.length} versions`; };
  button.addEventListener('click', () => open(list.hidden));
  root.querySelector('[data-role="releases-older"]')?.addEventListener('click', (e) => {
    const rest = root.querySelector('[data-role="releases-rest"]'); rest.hidden = false; e.target.remove();
    rest.querySelector('summary').focus();
  });
  open(false);
  return { open };
}
