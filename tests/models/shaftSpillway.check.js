// Stage 3 checks for js/models/shaftSpillway.js.
import { shaftSpillway } from '../../js/models/shaftSpillway.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 pi; head 20.38736 m gives 20 m/s: 0.5(pi)(20) = 10 pi; so x = 1
  const h = shaftSpillway({ D: 5, h: 1, C: 2, d: 2, z: 19.387359836901123, k: 0.5 });
  near(h.Q, 31.41592653589793, 'Q', 1e-05); near(h.T, 31.41592653589793, 'T', 1e-05); near(h.x, 1, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(3, 15), h: u(0.2, 2), C: u(1.6, 2.2), d: u(0.8, 4), z: u(3, 30), k: u(0.5, 1) }; let r; try { r = shaftSpillway(v); } catch { continue; }
    used++;
    near(shaftSpillway({ ...v, h: r.x }).Q, r.T, 'rim flow at the new level');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 0, h: 0.6, C: 1.9, d: 1.6, z: 8, k: 0.8 }]) { let threw = false; try { shaftSpillway(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
