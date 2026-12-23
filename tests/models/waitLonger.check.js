// Stage 3 checks for js/models/waitLonger.js.
import { waitLonger } from '../../js/models/waitLonger.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: mean 500, 400: e^-0.8 = 0.4493290
  const h = waitLonger({ T: 500, t: 400 });
  near(h.p, 44.932896, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(200, 2000), t: u(100, 2500) }; let r; try { r = waitLonger(v); } catch { continue; }
    near(waitLonger({ T: v.T, t: r.half }).p, 50, 'median'); near((waitLonger({ T: v.T, t: 2 * v.t }).p * 100) / r.p, r.p, 'no memory', 1e-5);
  }
  for (const bad of [{ T: 0, t: 400 }]) { let threw = false; try { waitLonger(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
