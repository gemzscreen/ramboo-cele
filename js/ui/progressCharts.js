// The drawings of the Progress page. The numbers come from js/engine/kpi.js and js/engine/progress.js.
import { SUBJECTS } from '../engine/exam.js';
import { PASSING, MIN_ITEMS_FOR_ADVICE } from '../engine/kpi.js';
import { TREND_SHARE } from '../engine/trend.js';
import { levelOf, weightedAverage, scoreTrend, studyDays, pointsToGain, WEIGHTS } from '../engine/progress.js';

const WORDS = { pass: 'On target', near: 'Getting there', weak: 'Weak' };
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const shortDay = (ms) => new Date(ms).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });

// ---------- Where you stand ----------
export function standing(k) {
  const all = weightedAverage(k.bySubject); const now = all ?? k.overall.percent;
  const tried = SUBJECTS.filter((s) => k.bySubject[s].sets);
  // The subject whose gap to the mark costs the most, by its weight on the board.
  const cost = (s) => WEIGHTS[s] * (PASSING - k.bySubject[s].percent); const worst = [...tried].sort((a, b) => cost(b) - cost(a))[0];
  const lead = now >= PASSING ? `You are at ${now}%, over the ${PASSING}% mark.` : `You are at ${now}%. The mark to reach is ${PASSING}%, so ${plural(PASSING - now, 'point')} to go.`;
  const why = tried.length < 3 ? ` ${SUBJECTS.filter((s) => !tried.includes(s)).join(' and ')} not tried yet, so this is not the whole picture.` : cost(worst) > 0 ? ` ${worst} costs you the most.` : ' Every subject is over it.';
  const row = (name, note, percent, sets) => `<li class="bar-row${sets ? ` is-${levelOf(percent)}` : ''}"><span class="bar-name"><strong>${name}</strong><small>${note}</small></span>
      <span class="bar-track"><span class="bar-fill" style="width:${sets ? percent : 0}%"></span><i class="bar-mark" style="left:${PASSING}%"></i></span>
      <span class="bar-value"><strong>${sets ? `${percent}%` : 'none'}</strong><small>${sets ? WORDS[levelOf(percent)] : 'No sets yet'}</small></span></li>`;
  return `<section class="chart" aria-labelledby="chart-standing"><h2 id="chart-standing">Where you stand</h2>
    <p class="chart-lead">${lead}${why}</p>
    <ul class="bars">${row('Overall', all === null ? 'all items so far' : 'by board weight', now, k.overall.sets)}${SUBJECTS.map((s) => row(s, `${WEIGHTS[s]}% of the rating`, k.bySubject[s].percent, k.bySubject[s].sets)).join('')}</ul>
    <p class="chart-note"><i class="key-mark"></i> The line is the ${PASSING}% mark that this app aims for.</p></section>`;
}

// ---------- Scores over time ----------
const T = { x: 52, y: 16, w: 560, h: 190 };
const at = (points, i) => (points.length === 1 ? T.x + T.w / 2 : T.x + (i * T.w) / (points.length - 1));
const up = (p) => T.y + T.h * (1 - p / 100);
export const setSays = (p) => `Set ${p.number}, ${shortDay(p.at)}, ${p.subject}: ${p.correct} of ${p.total} correct, ${p.percent}%.`;
export function trend(history) {
  const points = scoreTrend(history); const last = points.at(-1); const then = points[Math.max(0, points.length - 6)];
  const move = last.running - then.running;
  const lead = points.length < 3 ? 'Finish a few more sets to see where your scores are going.' : Math.abs(move) < 3 ? `Your score is steady at about ${last.running}% over the last sets.` : move > 0 ? `You are improving: from ${then.running}% to ${last.running}% over your last ${plural(Math.min(5, points.length - 1), 'set')}.` : `Your score dropped from ${then.running}% to ${last.running}% over your last ${plural(Math.min(5, points.length - 1), 'set')}. Slow down and go back to the lectures.`;
  const line = points.map((p, i) => `${at(points, i).toFixed(1)},${up(p.running).toFixed(1)}`).join(' ');
  return `<section class="chart" aria-labelledby="chart-trend"><h2 id="chart-trend">Your scores, set by set</h2>
    <p class="chart-lead">${lead}</p>
    <div class="trend" data-role="trend"><svg class="fig" viewBox="0 0 640 250" role="img" aria-label="Scores of the last ${plural(points.length, 'set')}. ${lead}" xmlns="http://www.w3.org/2000/svg">
      <rect class="trend-zone" x="${T.x}" y="${up(100)}" width="${T.w}" height="${up(PASSING) - up(100)}"/>
      ${[0, 25, 50, 75, 100].map((p) => `<line class="${p === PASSING ? 'trend-mark' : 'trend-grid'}" x1="${T.x}" x2="${T.x + T.w}" y1="${up(p)}" y2="${up(p)}"/><text class="fig-text fig-dim-text" x="${T.x - 8}" y="${up(p) + 5}" text-anchor="end">${p}</text>`).join('')}
      ${points.length > 1 ? `<polyline class="trend-line" points="${line}"/>` : ''}
      ${points.map((p, i) => `<circle class="trend-dot is-${levelOf(p.percent)}" data-set="${i}" cx="${at(points, i).toFixed(1)}" cy="${up(p.percent).toFixed(1)}" r="7"/>`).join('')}
      <text class="fig-text fig-dim-text" x="${T.x}" y="240">${shortDay(points[0].at)}</text>${points.length > 1 ? `<text class="fig-text fig-dim-text" x="${T.x + T.w}" y="240" text-anchor="end">${shortDay(last.at)}</text>` : ''}
    </svg></div>
    <p class="chart-readout" data-role="trend-now">${setSays(last)}</p>
    <p class="chart-note"><i class="key-dot"></i> One set. <i class="key-line"></i> Running score of five sets. <i class="key-zone"></i> ${PASSING}% and over. Tap a dot to read it.</p></section>`;
}
// The set nearest to a point of the drawing, 0 to 1 across.
export function nearestSet(history, across) {
  const points = scoreTrend(history); const x = across * 640;
  return points.reduce((best, _, i) => (Math.abs(at(points, i) - x) < Math.abs(at(points, best) - x) ? i : best), 0);
}

// ---------- Where the next points are ----------
export function gains(k, esc, known) {
  const list = pointsToGain(k.byTopic, TREND_SHARE).slice(0, 6); const top = Math.max(...list.map((t) => t.gain), 0.001);
  const total = list.reduce((n, t) => n + t.gain, 0);
  return `<section class="chart" aria-labelledby="chart-gains"><h2 id="chart-gains">Where your next points are</h2>
    ${list.length ? `<p class="chart-lead">Lift ${list.length === 1 ? 'this topic' : `these ${list.length} topics`} to ${PASSING}% and your rating goes up by about ${total.toFixed(1)} points.</p>
    <ul class="bars gains">${list.map((t) => `<li class="bar-row is-${levelOf(t.percent)}"><span class="bar-name"><strong>${esc(t.name)}</strong><small>${t.subject}, ${t.correct} of ${t.total} correct (${t.percent}%). About ${Math.max(1, Math.round(t.share))}% of past ${t.subject} boards</small></span>
      <span class="bar-track"><span class="bar-fill" style="width:${((100 * t.gain) / top).toFixed(1)}%"></span></span>
      <span class="bar-value"><strong>+${t.gain.toFixed(1)}</strong><small>points</small></span>
      ${known.has(t.id) ? `<span class="bar-do"><button type="button" class="link-btn" data-topic="${t.id}" aria-label="Lecture on ${esc(t.name)}">Lecture</button><button type="button" class="link-btn" data-practise="${t.id}" aria-label="Practise ${esc(t.name)}">Practise</button></span>` : ''}</li>`).join('')}</ul>
    <p class="chart-note">Longest bar first: a topic that is often on the board and still weak gives the most.</p>`
    : `<p class="chart-lead">${k.byTopic.some((t) => t.total >= MIN_ITEMS_FOR_ADVICE) ? `Every topic you have tried is at ${PASSING}% or over. Try new topics to find the next weak one.` : `A topic is judged after ${MIN_ITEMS_FOR_ADVICE} answered items. Do one more set.`}</p>`}</section>`;
}

// ---------- Pace ----------
export function paces(k) {
  const tried = SUBJECTS.filter((s) => k.bySubject[s].sets); const min = (sec) => sec / 60;
  const end = Math.max(...SUBJECTS.flatMap((s) => [k.bySubject[s].secondsPerItem, k.bySubject[s].boardSecondsPerItem])) * 1.1;
  const slow = tried.filter((s) => k.bySubject[s].secondsPerItem > k.bySubject[s].boardSecondsPerItem);
  return `<section class="chart" aria-labelledby="chart-pace"><h2 id="chart-pace">Your speed</h2>
    <p class="chart-lead">${slow.length ? `You are slower than the board allows in ${slow.join(' and ')}. At this speed you would not finish the paper.` : `You are fast enough for the board in ${tried.join(tried.length > 2 ? ', ' : ' and ')}.`}</p>
    <ul class="bars">${tried.map((s) => { const b = k.bySubject[s]; const late = b.secondsPerItem > b.boardSecondsPerItem; const gap = Math.abs(min(b.secondsPerItem) - min(b.boardSecondsPerItem)).toFixed(1); return `<li class="bar-row is-${late ? 'weak' : 'pass'}"><span class="bar-name"><strong>${s}</strong><small>board allows ${min(b.boardSecondsPerItem).toFixed(1)} min</small></span>
      <span class="bar-track"><span class="bar-fill" style="width:${((100 * b.secondsPerItem) / end).toFixed(1)}%"></span><i class="bar-mark" style="left:${((100 * b.boardSecondsPerItem) / end).toFixed(1)}%"></i></span>
      <span class="bar-value"><strong>${min(b.secondsPerItem).toFixed(1)} min</strong><small>${gap === '0.0' ? 'just on time' : late ? `${gap} too slow` : `${gap} to spare`}</small></span></li>`; }).join('')}</ul>
    <p class="chart-note"><i class="key-mark"></i> The line is the time that the board gives for one item.</p></section>`;
}

// ---------- Days ----------
export function days(history, now) {
  const { days: list, streak } = studyDays(history, now); const most = Math.max(...list.map((d) => d.items), 1); const worked = list.filter((d) => d.items).length;
  const step = (n) => (n === 0 ? 0 : Math.max(1, Math.ceil((4 * n) / most)));
  return `<section class="chart" aria-labelledby="chart-days"><h2 id="chart-days">Your last four weeks</h2>
    <p class="chart-lead">${worked ? `You studied on ${plural(worked, 'day')} of 28.` : 'No study in the last four weeks.'} ${streak > 1 ? `${streak} days in a row now. Keep it going.` : streak === 1 ? 'One day so far. Come back tomorrow to start a streak.' : 'A short drill today starts a new streak.'}</p>
    <ol class="days">${list.map((d) => `<li class="day-${step(d.items)}" title="${shortDay(d.at)}: ${plural(d.items, 'item')}"><span>${new Date(d.at).getDate()}</span><span class="visually-hidden">${shortDay(d.at)}: ${plural(d.items, 'item')}</span></li>`).join('')}</ol>
    <p class="chart-note">A stronger color means more items answered. The busiest day had ${plural(list.some((d) => d.items) ? most : 0, 'item')}.</p></section>`;
}
