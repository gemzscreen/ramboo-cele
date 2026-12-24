// Stage 3 checks for js/models/ditchRow.js.
import { ditchRow } from '../../js/models/ditchRow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 m, 10 mm/day, 1 m/day, 1 m: h^2 = 5; 400 L/day; 3 m of ground, 1 m dry: 2 sqrt(3/0.01) = 34.64102 m
  const h = ditchRow({ L: 40, N: 10, k: 1, H: 1, G: 3, t: 1 });
  near(h.h, 2.23606797749979, 'h', 1e-05); near(h.q, 400, 'q', 1e-05); near(h.Lm, 34.64101615137755, 'Lm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 80), N: u(2, 20), k: u(0.5, 6), H: u(0.4, 1.2), G: u(2.6, 4), t: 1 }; let r; try { r = ditchRow(v); } catch { continue; }
    let h = v.H; const n = 4000; const dx = v.L / 2 / n; for (let i = 0; i < n; i++) { const f = (y, x) => ((v.N / 1000) * (v.L / 2 - x)) / (v.k * y); const x = i * dx; h += f(h + (f(h, x) * dx) / 2, x + dx / 2) * dx; } near(h, r.h, 'step by step', 1e-4); near(ditchRow({ ...v, L: r.Lm }).h, v.G - v.t, 'dry soil');
  }
  for (const bad of [{ L: 40, N: 10, k: 0, H: 1, G: 3, t: 1 }]) { let threw = false; try { ditchRow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
