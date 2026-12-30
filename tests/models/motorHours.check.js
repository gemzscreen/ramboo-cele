// Stage 3 checks for js/models/motorHours.js.
import { motorHours } from '../../js/models/motorHours.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kW, 90 and 93%, 60 thousand, P12, 10 years, 10%: 1.07527 kW; 9.76472 thousand; 756.766 h
  const h = motorHours({ P: 30, a: 90, b: 93, X: 60, c: 12, n: 10, i: 10 });
  near(h.s, 1.0752688172043037, 's', 1e-05); near(h.A, 9.76472369295069, 'A', 1e-05); near(h.h, 756.7660862036767, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 90), a: u(80, 90), b: u(91, 97), X: u(20, 200), c: u(8, 16), n: u(5, 15), i: u(4, 15) }; let r; try { r = motorHours(v); } catch { continue; }
    let w = 0; for (let k = 1; k <= Math.floor(v.n); k++) w += r.A / (1 + v.i / 100) ** k; const m = Math.floor(v.n); near(w, (r.A * (1 - (1 + v.i / 100) ** -m)) / (v.i / 100), 'present worth');
  }
  for (const bad of [{ P: 30, a: 95, b: 93, X: 60, c: 12, n: 10, i: 10 }]) { let threw = false; try { motorHours(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
