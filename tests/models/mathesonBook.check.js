// Stage 3 checks for js/models/mathesonBook.js.
import { mathesonBook } from '../../js/models/mathesonBook.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 000 to 50 000 in 8 years: k = 1 - 0.1^(1/8) = 0.250105791; after 3 years 500000(0.1)^0.375 = 210848.2517.
  const h = mathesonBook({ C: 500000, S: 50000, n: 8, m: 3 }); near(h.k, 0.250105791, 'k'); near(h.book, 210848.2517, 'book');
  for (let i = 0; i < runs; i++) { const n = 4 + Math.floor(8 * rng()); const v = { C: u(100000, 900000), n, m: 1 + Math.floor((n - 1) * rng()) }; v.S = v.C * u(0.05, 0.3); const r = mathesonBook(v); let b = v.C; for (let k = 1; k <= n; k++) { b -= r.k * b; if (k === v.m) near(r.book, b, 'book year by year'); } near(b, v.S, 'ends at salvage'); }
  for (const bad of [{ C: 500000, S: 600000, n: 8, m: 3 }]) { let threw = false; try { mathesonBook(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
