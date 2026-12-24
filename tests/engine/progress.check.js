// The numbers behind the Progress charts, against sets counted by hand.
import { weightedAverage, scoreTrend, studyDays, pointsToGain, levelOf } from '../../js/engine/progress.js';
import { computeKpis } from '../../js/engine/kpi.js';

export function check() {
  const failures = [];
  const same = (got, want, what) => { if (JSON.stringify(got) !== JSON.stringify(want)) failures.push(`${what}: ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); };
  const now = new Date(2026, 11, 24, 10).getTime(); const day = (n, hour = 9) => new Date(2026, 11, 24 - n, hour).getTime();
  const set = (at, subject, correct, total) => ({ at, subject, correct, total, seconds: 60 * total, topics: { t: { name: 'T', correct, total } } });
  const history = [set(day(0), 'HGE', 6, 10), set(day(1), 'PSAD', 8, 10), set(day(1, 20), 'MSTE', 5, 10), set(day(3), 'PSAD', 2, 10), set(day(40), 'PSAD', 0, 5)];
  // PSAD 10/25, MSTE 5/10, HGE 6/10: 0.35 x 40 + 0.35 x 50 + 0.30 x 60 = 49.5, rounded to 50.
  const k = computeKpis(history); same(weightedAverage(k.bySubject), 50, 'weighted average');
  same(weightedAverage(computeKpis(history.slice(1)).bySubject), null, 'weighted average without HGE');
  // In order of time: 0/5, 2/10, 8/10, 5/10, 6/10. Running: 0, 2/15 = 13, 10/25 = 40, 15/35 = 43, 21/45 = 47.
  same(scoreTrend(history).map((x) => [x.number, x.percent, x.running]), [[1, 0, 0], [2, 20, 13], [3, 80, 40], [4, 50, 43], [5, 60, 47]], 'trend');
  same(scoreTrend(history, 2).map((x) => x.number), [4, 5], 'last two sets');
  const s = studyDays(history, now); same([s.days.length, s.streak], [28, 2], 'days and streak');
  same(s.days.slice(-4).map((d) => d.items), [10, 0, 20, 10], 'items on the last four days');
  same(studyDays(history.slice(1), now).streak, 1, 'streak when today is still open'); same(studyDays([], now).streak, 0, 'no streak');
  // 35% x 20% x (75 - 50)% of 100 points = 1.75 points; 30% x 10% x (75 - 0)% = 2.25. A topic over the mark or with too few items gives none.
  const topic = (id, subject, percent, total = 4) => ({ id, subject, percent, total });
  same(pointsToGain([topic('a', 'PSAD', 50), topic('b', 'HGE', 0), topic('c', 'HGE', 80), topic('d', 'HGE', 0, 2)], { a: 20, b: 10, c: 10, d: 10 }).map((t) => [t.id, Number(t.gain.toFixed(4))]), [['b', 2.25], ['a', 1.75]], 'points to gain');
  same([49, 50, 74, 75].map(levelOf), ['weak', 'near', 'near', 'pass'], 'levels');
  return failures;
}
