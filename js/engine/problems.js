// The problems arrive in two steps, so that the page can be used sooner. The
// app starts with the outline of each type (its name, topic and size), and the
// parts that make a problem follow in a second file (js/start.js). Work that
// needs a whole problem goes through whenProblems. In the tests, where all is
// loaded at once, it runs right away.
let coming = null;

// load() resolves when the problems are whole. onWait(true) is called when
// somebody has to wait, and onWait(false) when the wait is over.
export function problemsFollow(load, { onWait = () => {}, onFail = () => {} } = {}) {
  let waiting = false; let failed = false;
  const work = [];
  coming = { add(run) { work.push(run); if (failed) onFail(); else if (!waiting) { waiting = true; onWait(true); } } };
  return load().then(() => {
    coming = null;
    if (waiting) onWait(false);
    for (const run of work) run();
  }, () => { failed = true; if (waiting) onFail(); });
}

export const problemsHere = () => coming === null;
export function whenProblems(run) { if (coming) coming.add(run); else run(); }
