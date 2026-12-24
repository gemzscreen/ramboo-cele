// Home: where the user stands and the shortest way back to work. The figures
// come from js/engine/kpi.js; this file only draws them.
import { computeKpis } from '../engine/kpi.js';
import { mountLiveTeaser } from './liveFigures.js';
import { icon } from './icons.js';
import { outstandingMistakes, poolFor, SUBJECTS } from '../engine/exam.js';

const NAMES = {
  PSAD: 'Structural analysis and design',
  MSTE: 'Mathematics, surveying and transportation',
  HGE: 'Hydraulics and geotechnical engineering',
};
const WEIGHTS = { PSAD: 35, MSTE: 35, HGE: 30 }; // percent of the board rating, as in content/taxonomy.json
export const EXAM_KEY = 'ramboo-cele.exam-date';
const DAY = 86400000;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Different days with a finished set in the last seven, today included.
export function daysPractised(history, now) {
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  const first = start.getTime() - 6 * DAY;
  return new Set(history.filter((h) => h.at >= first && h.at <= now).map((h) => new Date(h.at).toDateString())).size;
}

// Whole days from today to a date such as 2027-04-10; null when it is not a date.
export function daysUntil(date, now) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date || '');
  if (!m) return null;
  const today = new Date(now);
  return Math.round((Date.UTC(m[1], m[2] - 1, m[3]) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / DAY);
}

export function mountHome(root, { storage = null, templates, terms, lectures, liveCount, release, store, win, practice, missedTerms, go, onLecture }) {
  const topicNames = new Map(templates.map((t) => [t.topic_id, t.topic]));

  let examDate = (() => { try { return storage?.getItem(EXAM_KEY) || ''; } catch { return ''; } })();
  function setExamDate(date) {
    examDate = date;
    try { if (date) storage?.setItem(EXAM_KEY, date); else storage?.removeItem(EXAM_KEY); } catch { /* not saved: lasts for this visit */ }
    render();
    root.querySelector('#exam-date').focus({ preventScroll: true });
  }

  function render() {
    const history = store.getHistory();
    const k = computeKpis(history, topicNames);
    const mistakes = store.getMistakes();
    const toFix = Object.fromEntries(SUBJECTS.map((s) => [s, outstandingMistakes(s, templates, mistakes)]));
    const allToFix = SUBJECTS.reduce((n, s) => n + toFix[s], 0);
    const { running, unfinished } = practice().status();
    const open = running || unfinished;
    const next = k.recommendations[0];
    const left = daysUntil(examDate, win.Date.now());

    root.innerHTML = `
      ${open ? `<div class="card home-open" data-role="home-open">
        <p><strong>${running ? `Your ${open.subject} set is still running.` : `You have an unfinished ${open.subject} mock set.`}</strong> ${open.answered} of ${open.total} items answered.</p>
        <button type="button" class="btn btn-primary" data-role="home-continue">${running ? 'Back to the set' : 'Resume'}</button>
      </div>` : ''}
      <div class="card home-hero">
        <div class="home-brief">
          <div class="home-exam">
            <p class="home-days">${left === null ? 'When is your exam?' : left > 1 ? `<strong>${left}</strong> days to your exam` : left === 1 ? '<strong>1</strong> day to your exam' : left === 0 ? 'Your exam is today. Good luck, Engineer.' : 'That exam date has passed. Set your next one.'}</p>
            <label for="exam-date">Exam date <input type="date" id="exam-date" value="${left === null ? '' : examDate}"></label>
          </div>
          ${history.length ? `<dl class="stat-row">
            <div class="stat"><dt>Average score</dt><dd>${k.overall.percent}%</dd></div>
            <div class="stat"><dt>Sets done</dt><dd>${k.overall.sets}</dd></div>
            <div class="stat"><dt>Items to fix</dt><dd>${allToFix}</dd></div>
            <div class="stat"><dt>Days this week</dt><dd>${daysPractised(history, win.Date.now())} / 7</dd></div>
          </dl>
          <p class="home-next"><strong>Next:</strong> ${next ? `${esc(next.text)}${topicNames.has(next.topicId) ? ` <button type="button" class="link-btn" data-lecture-of="${next.topicId}">Read the lecture</button> ·` : ''}` : allToFix ? `Clear the ${plural(allToFix, 'item')} on your mistakes list.` : 'Try a longer set, or a mock set at full board length.'} <a href="#view-progress" data-go>See your progress</a></p>`
          : '<p class="home-next"><strong>Start with a quick drill.</strong> Pick a subject below. Your scores and what to study next will show here after your first set.</p>'}
      <h2 class="home-drill">Quick drill</h2>
      <div class="home-subjects">${SUBJECTS.map((s) => {
        const b = k.bySubject[s];
        return `<div class="home-subject">
          <h3>${s}</h3>
          <p>${NAMES[s]}</p>
          <p class="home-weight"><span style="width:${WEIGHTS[s]}%"></span>${WEIGHTS[s]}% of the rating</p>
          <p class="home-score">${b.sets ? `<strong>${b.percent}%</strong> in ${plural(b.sets, 'set')}${toFix[s] ? `, ${toFix[s]} to fix` : ''}` : `${poolFor(s, templates).length} problem types`}</p>
          <button type="button" class="btn btn-primary" data-start="${s}"${open && running ? ' disabled' : ''}>Start ${s}</button>
        </div>`; }).join('')}
      </div>
        </div>
        <section class="home-beam" aria-labelledby="home-beam-title">
          <div class="home-beam-head">${icon('live')}<h2 id="home-beam-title">Try a live figure</h2><p>Floor beam with one load</p></div>
          <div class="live-figure paper" data-role="home-beam"></div>
          <div data-role="home-beam-look"></div>
          <p class="home-beam-foot"><strong>Drag the load</strong> and see what happens. <a href="#view-live" data-go>Open all ${liveCount} live figures</a></p>
        </section>
      </div>
      <h2 class="home-heading">Study</h2>
      <div class="home-grid home-links">
        <a class="card" href="#part-problems" data-go>${icon('test')}<strong>Exams and mock sets</strong><span>Choose the size, topics and mode</span></a>
        <a class="card" href="#part-lectures" data-go>${icon('explore')}<strong>Lectures</strong><span>${lectures.length} topics with formulas and examples</span></a>
        <a class="card" href="#view-live" data-go>${icon('live')}<strong>Live figures</strong><span>${liveCount} figures to drag and change</span></a>
        <a class="card" href="#part-terms" data-go>${icon('terms')}<strong>Terms</strong><span>${missedTerms() ? `${plural(missedTerms(), 'missed term')} to review` : `${terms.length} definitions`}</span></a>
      </div>
      <p class="home-release">New in v${release.version}: ${release.title}. <a href="#version-history" data-go>Version history</a></p>`;

    mountLiveTeaser(root.querySelector('[data-role="home-beam"]'), root.querySelector('[data-role="home-beam-look"]'), 'beam');
    root.querySelector('#exam-date').addEventListener('change', (e) => setExamDate(e.target.value));
    for (const b of root.querySelectorAll('[data-start]')) b.addEventListener('click', () => { go('#part-problems'); practice().startQuick(b.dataset.start); });
    root.querySelector('[data-role="home-continue"]')?.addEventListener('click', () => { go('#part-problems'); practice().resume(); });
    root.querySelector('[data-lecture-of]')?.addEventListener('click', (e) => onLecture(e.target.dataset.lectureOf));
    for (const a of root.querySelectorAll('[data-go]')) a.addEventListener('click', (e) => { e.preventDefault(); go(a.getAttribute('href')); });
  }

  render();
  return { refresh: render };
}
