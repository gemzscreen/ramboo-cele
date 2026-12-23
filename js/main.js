import { APP_VERSION } from './version.js';
import { LIVE_FIGURES } from './live/figures.js';
import { mountLiveFigures } from './ui/liveFigures.js';
import { mountSampleProblem } from './ui/sampleProblem.js';
import { mountPractice } from './ui/practice.js';
import { mountProgress } from './ui/progress.js';
import { mountHome } from './ui/home.js';
import { mountReleases } from './ui/releases.js';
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
  const openLecture = (topic) => { handles.views.go('#view-explore'); handles.lectures?.show(topic); };
  const practise = (subject, topic) => { handles.practice?.chooseTopic(subject, topic); handles.views.go('#view-practice'); };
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
  if (releases) mountReleases(releases, RELEASES);

  const home = doc.getElementById('home');
  if (home) {
    handles.home = mountHome(home, {
      templates: TEMPLATES, terms: TERMS, lectures: LECTURES, liveCount: LIVE_FIGURES.length, release: RELEASES[0], store, win,
      practice: () => handles.practice, missedTerms: () => handles.terms.store.missed().size,
      go: (hash) => handles.views.go(hash), onLecture: openLecture,
    });
  }
  // Last, so that an address such as #version-history finds its section filled.
  handles.views = mountViews(doc, { onShow: (name) => { if (name === 'home') handles.home?.refresh(); } });

  const live = doc.getElementById('live');
  if (live) handles.live = mountLiveFigures(live, { onPractise: practise });

  const sample = doc.getElementById('sample-problem');
  if (sample) mountSampleProblem(sample, TEMPLATES);

  doc.documentElement.dataset.ready = 'true';
  return handles;
}

// Keeps a copy of the app for use without a connection (sw.js). The app works
// the same when the browser does not allow it.
function keepOffline(win) {
  if (!('serviceWorker' in win.navigator)) return;
  win.navigator.serviceWorker.register('sw.js').catch(() => {});
}

if (typeof document !== 'undefined') {
  boot(document);
  keepOffline(window);
}
