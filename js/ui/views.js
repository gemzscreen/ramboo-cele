// Tabs: one view on screen at a time. Each tab is a plain link to its view's
// id, so the address bar, Back button and a reload all keep the place, and
// with scripts off the page is simply one long document. A link may also name
// a section inside a view, such as #version-history.
export function mountViews(doc, { onShow = () => {} } = {}) {
  const win = doc.defaultView;
  const views = [...doc.querySelectorAll('[data-view]')];
  const links = [...doc.querySelectorAll('[data-view-link]')];
  const names = views.map((v) => v.dataset.view);
  let current = null;

  function show(name) {
    if (!names.includes(name)) name = names[0];
    current = name;
    for (const v of views) v.hidden = v.dataset.view !== name;
    for (const a of links) {
      if (a.dataset.viewLink === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    onShow(name);
  }

  // Shows the view that the address names. A section is scrolled to here,
  // because the browser cannot scroll to it while its view is hidden.
  function follow() {
    const id = win.location.hash.slice(1);
    const target = id && doc.getElementById(id);
    const view = target && target.closest('[data-view]');
    show(view ? view.dataset.view : null);
    if (view && view !== target && target.scrollIntoView) target.scrollIntoView();
  }
  function go(hash) {
    if (win.location.hash === hash) follow();
    else win.location.hash = hash;
    const target = doc.getElementById(hash.slice(1));
    if (target) show(target.closest('[data-view]').dataset.view);
  }

  // Show on click (before the browser follows the link, so the target exists
  // to scroll to); the hash listener covers Back, Forward and typed addresses.
  for (const a of links) a.addEventListener('click', () => show(a.dataset.viewLink));
  win.addEventListener('hashchange', follow);
  follow();
  return { show, go, get current() { return current; }, names };
}
