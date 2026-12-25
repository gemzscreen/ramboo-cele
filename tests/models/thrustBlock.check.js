// Stage 3 checks for js/models/thrustBlock.js.
import { thrustBlock } from '../../js/models/thrustBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 sin 30 = 1, so T = F = 1200 pi(0.0225) = 27 pi; /120; 1.5(27 pi)/11.75
  const h = thrustBlock({ D: 300, p: 1200, t: 60, q: 120, f: 0.5 });
  near(h.T, 84.82300164692441, 'T', 1e-05); near(h.A, 0.7068583470577035, 'A', 1e-05); near(h.V, 10.828468295352051, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(150, 900), p: u(300, 2000), t: u(5, 120), q: u(50, 250), f: u(0.2, 0.6) }; let r; try { r = thrustBlock(v); } catch { continue; }
    used++;
    { const a = (v.t * Math.PI) / 180; near(Math.hypot(r.F * (1 - Math.cos(a)), r.F * Math.sin(a)), r.T, 'two components'); }
    near(r.V * 23.5 * v.f, 1.5 * v.q * r.A, 'sliding');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 300, p: 1200, t: 200, q: 120, f: 0.5 }]) { let threw = false; try { thrustBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
