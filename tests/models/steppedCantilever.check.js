// Stage 3 checks for js/models/steppedCantilever.js.
import { steppedCantilever } from '../../js/models/steppedCantilever.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 1 m heavy, 10 kN, 100 and 50: 20; 3333.333(19/20000 + 8/10000) = 5.8333333; 5000(5/20000 + 4/10000) = 3.25
  const h = steppedCantilever({ L: 3, a: 1, P: 10, I1: 100, I2: 50 });
  near(h.M, 20, 'M', 1e-05); near(h.y, 5.8333333, 'y', 1e-05); near(h.s, 3.25, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 5), a: u(0.5, 1.9), P: u(5, 60), I1: u(100, 300), I2: u(30, 100) }; let r; try { r = steppedCantilever(v); } catch { continue; }
    let y = 0; let s = 0; const N = 2000; for (const [p, q, I] of [[0, v.a, v.I1], [v.a, v.L, v.I2]]) { const h = (q - p) / N; for (let i = 0; i < N; i += 1) { const x = p + (i + 0.5) * h; const c = (v.P * (v.L - x) * h) / (200 * I); s += 1000 * c; y += 1000 * c * (v.L - x); } } if (Math.abs(y / r.y - 1) > 1e-5 || Math.abs(s / r.s - 1) > 1e-5) failures.push('sum over the beam');
  }
  for (const bad of [{ L: 3, a: 3, P: 10, I1: 100, I2: 50 }]) { let threw = false; try { steppedCantilever(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
