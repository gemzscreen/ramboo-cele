// Stage 3 checks for js/models/halfRoundCulvert.js.
import { halfRoundCulvert } from '../../js/models/halfRoundCulvert.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2, 10 and 3 m: 98.1(2)(4) = 784.8; 98.1(20 - 6.283185) = 1345.620; 1033.720
  const h = halfRoundCulvert({ R: 2, L: 10, H: 3 });
  near(h.Fh, 784.8, 'Fh', 1e-05); near(h.Fv, 1345.6195213656824, 'Fv', 1e-05); near(h.F, 1033.7233740561844, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(1, 4), L: u(4, 30), H: u(1, 10) }; let r; try { r = halfRoundCulvert(v); } catch { continue; }
    let X = 0; let Y = 0; const n = 2000; for (let i = 0; i < n; i++) { const t = ((i + 0.5) * Math.PI) / 2 / n; const p = (9.81 * (v.H + v.R * (1 - Math.sin(t))) * v.R * v.L * Math.PI) / 2 / n; X += p * Math.cos(t); Y += p * Math.sin(t); } near(X, r.Fh, 'level by strips', 1e-5); near(2 * Y, r.Fv, 'upright by strips', 1e-5);
  }
  for (const bad of [{ R: 2, L: 10, H: 0 }]) { let threw = false; try { halfRoundCulvert(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
