import { APP_VERSION } from './version.js';
import { LIVE_FIGURES } from './live/figures.js';
import { mountLiveFigures } from './ui/liveFigures.js';
import { mountSampleProblem } from './ui/sampleProblem.js';
import { mountPractice } from './ui/practice.js';
import { mountProgress } from './ui/progress.js';
import { mountHome } from './ui/home.js';
import { mountReleases } from './ui/releases.js';
import { icon } from './ui/icons.js';
import { mountGreeting } from './ui/greeting.js';
import { mountLectures } from './ui/lectures.js';
import { mountTerms } from './ui/terms.js';
import { mountViews } from './ui/views.js';
import { mountTheme } from './ui/theme.js';
import { TEMPLATES } from './engine/bank.js';
import { TERMS } from '../content/terms/index.js';
import { LECTURES } from '../content/lectures/index.js';
import { RELEASES } from '../content/releases.js';
import { createStore, browserStorage } from './engine/storage.js';
import { whenProblems } from './engine/problems.js';

// Wires the shell to a document. Takes the document as an argument so the
// harness (tests/stage2-dom.js) can boot the app against jsdom.
export function boot(doc) {
  const version = doc.getElementById('app-version');
  if (version) version.textContent = `v${APP_VERSION}`;
  const aboutVersion = doc.getElementById('about-version');
  if (aboutVersion) aboutVersion.textContent = `v${APP_VERSION}`;

  const year = doc.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const handles = {};
  const win = doc.defaultView;
  const storage = browserStorage(win);
  const store = createStore(storage); // one store, shared by every screen
  // Links between the tabs: a topic's lecture, and a drill on a topic.
  const openLecture = (topic) => { handles.views.go('#part-lectures'); handles.lectures?.show(topic); };
  const practise = (subject, topic) => { handles.practice?.chooseTopic(subject, topic); handles.views.go('#part-problems'); };
  handles.theme = mountTheme(doc, storage);
  const greeting = doc.getElementById('greeting');
  if (greeting) handles.greeting = mountGreeting(greeting, win);
  const practice = doc.getElementById('practice');
  if (practice) {
    handles.practice = mountPractice(practice, { templates: TEMPLATES, store, win, onSaved: () => handles.progress?.refresh(), onLecture: openLecture });
  }
  const progress = doc.getElementById('progress');
  if (progress) {
    handles.progress = mountProgress(progress, { templates: TEMPLATES, store, win, onChange: () => { handles.practice?.refresh(); handles.terms?.refresh(); }, onLecture: openLecture, onPractise: practise });
  }

  const terms = doc.getElementById('terms');
  if (terms) handles.terms = mountTerms(terms, { terms: TERMS, storage });

  const lectures = doc.getElementById('lectures');
  if (lectures) {
    handles.lectures = mountLectures(lectures, {
      lectures: LECTURES, templates: TEMPLATES, terms: TERMS,
      onPractise: practise,
    });
  }

  const releases = doc.getElementById('releases');
  if (releases) handles.releases = mountReleases(releases, RELEASES);
  for (const a of doc.querySelectorAll('[data-view-link]')) a.insertAdjacentHTML('afterbegin', icon(a.dataset.viewLink));

  const home = doc.getElementById('home');
  if (home) {
    handles.home = mountHome(home, {
      templates: TEMPLATES, terms: TERMS, lectures: LECTURES, liveCount: LIVE_FIGURES.length, release: RELEASES[0], store, win, storage,
      practice: () => handles.practice, missedTerms: () => handles.terms.store.missed().size,
      go: (hash) => handles.views.go(hash), onLecture: openLecture,
    });
  }
  // Drawn when first opened, to keep the start quick.
  const later = (name, id, mount) => {
    let made = null; const root = doc.getElementById(id);
    Object.defineProperty(handles, name, { get: () => { if (!made && root) made = mount(root); return made; } });
  };
  later('live', 'live', (root) => mountLiveFigures(root, { onPractise: practise, storage }));
  later('sample', 'sample-problem', (root) => mountSampleProblem(root, TEMPLATES));

  // Last, so that an address such as #version-history finds its section filled.
  let shown = null;
  const open = (name) => handles[name];
  handles.views = mountViews(doc, { onShow: (name, part) => {
    if (shown === 'live' && name !== 'live') handles.live.stop();
    shown = name;
    if (name === 'home') handles.home?.refresh();
    if (name === 'live') open('live');
    if (part === 'part-types') whenProblems(() => open('sample'));
  }, onSection: (id) => { if (id === 'version-history') handles.releases?.open(true); } });

  // An unfinished mock can be shown only when its problems are here.
  handles.problemsReady = () => { if (store.getRunning()) { handles.practice?.refresh(); if (shown === 'home') handles.home?.refresh(); } };

  doc.documentElement.dataset.ready = 'true';
  return handles;
}

// Keeps a copy of the app on the device for quick starts and offline use
// (sw.js). The app works the same when the browser does not allow it. When a
// newer version has been stored, the version mark becomes a button that opens
// it; an unfinished mock is saved, so a reload does not lose it.
export function keepOffline(win) {
  const worker = win.navigator.serviceWorker;
  if (!worker) return;
  worker.addEventListener('message', ({ data }) => {
    const button = win.document.getElementById('app-update');
    if (!data || !data.version || data.version === APP_VERSION || !button) return;
    button.textContent = `Open v${data.version}`;
    button.title = `Version ${data.version} is ready. This reloads the page.`;
    button.hidden = false;
    win.document.getElementById('app-version').hidden = true;
    button.addEventListener('click', () => win.location.reload(), { once: true });
  });
  worker.register('sw.js').catch(() => {});
}
