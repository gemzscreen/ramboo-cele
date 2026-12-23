// Stage 3 checks for js/models/flowNet.js.
import { flowNet } from '../../js/models/flowNet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: k 4e-5, 5 m, 4 and 10, 0.8 m, 19.62: q = 3.456(5)(0.4) = 6.912; drop 0.5, i = 0.625; critical 1; FS 1.6
  const h = flowNet({ k: 4, H: 5, Nf: 4, Nd: 10, l: 0.8, gsat: 19.62 });
  near(h.q, 6.912, 'q', 1e-05); near(h.i, 0.625, 'i', 1e-05); near(h.FS, 1.6, 'FS', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k: u(1, 9), H: u(2, 9), Nf: u(3, 6), Nd: u(8, 15), l: u(0.5, 2), gsat: u(18, 21) }; let r; try { r = flowNet(v); } catch { continue; }
    // One flow channel at a time through one square, where width equals length.
    near(v.Nf * (v.k * 1e-5) * 86400 * (r.drop / v.l) * v.l, r.q, 'by squares'); near(v.gsat - 9.81 * (1 + r.FS * r.i), 0, 'no effective weight at the critical gradient', 1e-6);
  }
  for (const bad of [{ k: 4, H: 5, Nf: 4, Nd: 0, l: 0.8, gsat: 19.62 }]) { let threw = false; try { flowNet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
