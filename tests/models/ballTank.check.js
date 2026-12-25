// Stage 3 checks for js/models/ballTank.js.
import { ballTank } from '../../js/models/ballTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600/(2 pi)
  const h = ballTank({ D: 3, h: 1, q: 36 });
  near(h.v, 95.49296585513721, 'v', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 8), h: u(0.3, 1.9), q: u(1, 100) }; let r; try { r = ballTank(v); } catch { continue; }
    used++;
    { const V = (h) => (Math.PI * h * h * (3 * (v.D / 2) - h)) / 3; const d = 1e-4; near((1000 * v.q) / 60 / ((V(v.h + d) - V(v.h - d)) / (2 * d)), r.v, 'slope of the volume of a cap', 1e-6); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 2, h: 3, q: 10 }]) { let threw = false; try { ballTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
