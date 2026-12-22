// Entry point of review.html, the draft review page. Kept apart from main.js
// so the app itself does not load it.
import { APP_VERSION } from './version.js';
import { TEMPLATES } from './engine/bank.js';
import { browserStorage } from './engine/storage.js';
import { createReviewStore } from './engine/review.js';
import { mountReview } from './ui/review.js';

export function bootReview(doc) {
  const win = doc.defaultView;
  doc.getElementById('app-version').textContent = `v${APP_VERSION}`;
  const store = createReviewStore(browserStorage(win), TEMPLATES, APP_VERSION);
  const review = mountReview(doc.getElementById('review'), { store, win });
  doc.documentElement.dataset.ready = 'true';
  return { review, store };
}

if (typeof document !== 'undefined') bootReview(document);
