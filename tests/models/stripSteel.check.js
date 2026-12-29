// Stage 3 checks for js/models/stripSteel.js.
import { stripSteel } from '../../js/models/stripSteel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: d 100, b 1000, fc 21, a = 8.4 → C = 0.85·21·8.4·1000 = 149,940 N, As = 357, φMn = 0.9·149.94·(0.1 − 0.0042) = 12.928 kN.m
  near(stripSteel({ Mu: 12.9278268, b: 1000, d: 100, fc: 21 }).need, 357, 'steel');
  for (let i = 0; i < runs; i++) { const v = { b: u(200, 1000), d: u(60, 700), fc: u(21, 42) }; const m = stripSteel({ ...v, Mu: 1 }); const Mu = m.top * u(0.05, 0.99); const r = stripSteel({ ...v, Mu }); const a = (r.need * 420) / (0.85 * v.fc * v.b); near((0.9 * r.need * 420 * (v.d - a / 2)) / 1e6, Mu, 'moment back'); near((0.003 * (v.d - (m.most * 420) / (0.85 * v.fc * v.b) / m.beta)) / ((m.most * 420) / (0.85 * v.fc * v.b) / m.beta), 0.005, 'strain at the limit'); if (stripSteel({ ...v, Mu: m.top * 1.01 }).need !== null) failures.push('steel past the limit'); }
  let threw = false; try { stripSteel({ Mu: 0, b: 1, d: 1, fc: 21 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
