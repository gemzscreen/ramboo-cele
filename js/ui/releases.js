// Version history on the About page, from content/releases.js.
export const longDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });

export function mountReleases(root, releases) {
  root.innerHTML = releases.map((r, i) => `
    <details class="solution-fold release"${i === 0 ? ' open' : ''}>
      <summary>v${r.version.replace(' to ', ' to v')} · ${r.title}</summary>
      <div class="release-body"><p class="release-date">${longDate(r.date)}</p><ul>${r.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>
    </details>`).join('');
}
