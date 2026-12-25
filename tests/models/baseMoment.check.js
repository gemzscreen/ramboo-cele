// Stage 3 checks for js/models/baseMoment.js.
import { baseMoment } from '../../js/models/baseMoment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: e = 500; 202 500 - 105 000 = 97 500, root 312.2499; Y = 137.7501; 551.0004 - 300
  const h = baseMoment({ P: 300, M: 150, N: 500, B: 400, p: 10 });
  near(h.e, 500, 'e', 1e-05); near(h.Y, 137.7501, 'Y', 1e-05); near(h.T, 251.0004, 'T', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 600), M: u(50, 200), N: u(400, 700), B: u(300, 600), p: u(8, 25) }; let r; try { r = baseMoment(v); } catch { continue; }
    used++;
    near(v.P * (r.e - v.N / 2 + r.Y / 2), r.T * (r.s - r.Y / 2), 'moments about the strip');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 1000, M: 500, N: 300, B: 200, p: 5 }]) { let threw = false; try { baseMoment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
