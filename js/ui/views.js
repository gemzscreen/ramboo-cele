// Tabs: one view on screen at a time. Each tab is a plain link to its view's
// id, so the address bar, Back button and a reload all keep the place, and
// with scripts off the page is simply one long document. A view may be split
// into parts (data-part), shown one at a time from links inside the view. A
// link may also name a section inside a view, such as #version-history.
const MOVED = { 'view-practice': 'part-problems', 'view-terms': 'part-terms', 'live-figures': 'view-live' }; // addresses before v1.32.0

export function mountViews(doc, { onShow = () => {}, onSection = () => {} } = {}) {
  const win = doc.defaultView;
  const views = [...doc.querySelectorAll('[data-view]')];
  const links = [...doc.querySelectorAll('[data-view-link]')];
  const names = views.map((v) => v.dataset.view);
  let current = null;
  const mark = (a, on) => { if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); };

  function show(name, part = null) {
    if (!names.includes(name)) name = names[0];
    current = name;
    for (const v of views) v.hidden = v.dataset.view !== name;
    for (const a of links) mark(a, a.dataset.viewLink === name);
    const view = views[names.indexOf(name)];
    const parts = [...view.querySelectorAll('[data-part]')];
    if (parts.length) {
      const chosen = part || parts.find((p) => !p.hidden) || parts[0];
      for (const p of parts) p.hidden = p !== chosen;
      for (const a of view.querySelectorAll('.subtabs a')) mark(a, a.getAttribute('href') === `#${chosen.id}`);
      onShow(name, chosen.id);
    } else onShow(name, null);
  }

  // Shows the view and the part that hold an element.
  const reveal = (target) => show(target.closest('[data-view]').dataset.view, target.closest('[data-part]'));
  const find = (hash) => { const id = hash.slice(1); return id ? doc.getElementById(MOVED[id] || id) : null; };

  // Shows what the address names. A section is scrolled to here, because the
  // browser cannot scroll to it while its view is hidden.
  function follow() {
    const target = find(win.location.hash);
    if (!target || !target.closest('[data-view]')) { show(null); return; }
    reveal(target);
    onSection(target.id);
    if (!target.matches('[data-view]')) (target.matches('[data-part]') ? target.closest('[data-view]') : target).scrollIntoView?.();
  }
  function go(hash) {
    const target = find(hash);
    if (win.location.hash === hash) follow();
    else win.location.hash = hash;
    if (target) { reveal(target); onSection(target.id); }
  }

  // Show on click (before the browser follows the link, so the target exists
  // to scroll to); the hash listener covers Back, Forward and typed addresses.
  for (const a of links) a.addEventListener('click', () => show(a.dataset.viewLink));
  for (const a of doc.querySelectorAll('.subtabs a')) a.addEventListener('click', () => reveal(find(a.getAttribute('href'))));
  win.addEventListener('hashchange', follow);
  follow();
  return { show, go, get current() { return current; }, names };
}
