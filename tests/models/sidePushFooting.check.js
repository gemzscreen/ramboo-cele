// Stage 3 checks for js/models/sidePushFooting.js.
import { sidePushFooting } from '../../js/models/sidePushFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 388 kN: 194/120; 97 + 90; 120 - 97
  const h = sidePushFooting({ P: 300, H: 120, B: 2, D: 1, u: 0.5 });
  near(h.S, 1.6166666667, 'S', 1e-05); near(h.q, 187, 'q', 1e-05); near(h.T, 23, 'T', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 900), H: u(20, 120), B: u(1.8, 3.5), D: u(0.5, 1.5), u: u(0.3, 0.6) }; let r; try { r = sidePushFooting(v); } catch { continue; }
    used++;
    near(((r.q * v.B ** 2) / r.N - 1) * (v.B / 6), r.x, 'eccentricity from the pressure');
    near((v.u * r.N) / (v.H - r.T), 2, 'safety with the tie');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 100, H: 200, B: 1.5, D: 2, u: 0.5 }]) { let threw = false; try { sidePushFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
