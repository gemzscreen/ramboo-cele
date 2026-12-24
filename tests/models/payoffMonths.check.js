// Stage 3 checks for js/models/payoffMonths.js.
import { payoffMonths } from '../../js/models/payoffMonths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240 at 8 a month, 12%: ln(1/0.7)/ln 1.01 = 35.8455, so 36
  const h = payoffMonths({ P: 240, A: 8, j: 12 });
  near(h.x, 35.84553611352234, 'x', 1e-05); near(h.n, 36, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(50, 900), A: u(8, 40), j: u(6, 24) }; let r; try { r = payoffMonths(v); } catch { continue; }
    if (r.n < 600) { let b = v.P; for (let k = 1; k < r.n; k++) b = b * (1 + r.i) - v.A; const last = b * (1 + r.i); if (!(last > -1e-6 && last <= v.A * (1 + 1e-6))) failures.push('balance before the last payment'); }
  }
  for (const bad of [{ P: 2400, A: 8, j: 12 }]) { let threw = false; try { payoffMonths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
