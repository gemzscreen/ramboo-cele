// Where the app starts in a browser. In the files that visitors download, the
// bank that the screens see holds only the outline of each type
// (tools/offline-list.js); the rest is put in here once the page is up.
import { boot, keepOffline } from './main.js';
import { TEMPLATES } from './engine/bank.js';
import { problemsFollow } from './engine/problems.js';

const note = document.getElementById('problems-note');
const say = (text) => { note.textContent = text; note.hidden = !text; };

let app = null;
const loaded = problemsFollow(async () => {
  const { TEMPLATES: whole } = await import('./problems.js');
  const byId = new Map(whole.map((t) => [t.id, t]));
  for (const outline of TEMPLATES) Object.assign(outline, byId.get(outline.id));
}, {
  onWait: (on) => say(on ? 'Getting the problems ready…' : ''),
  onFail: () => say('The problems did not load. Check your connection, then reload the page.'),
});
app = boot(document);
loaded.then(() => app.problemsReady());
keepOffline(window);
