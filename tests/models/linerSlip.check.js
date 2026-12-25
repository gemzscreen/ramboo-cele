// Stage 3 checks for js/models/linerSlip.js.
import { linerSlip } from '../../js/models/linerSlip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5: 26.565 deg; 0.5/0.3639702; 2.8
  const h = linerSlip({ s: 50, t: 25, b: 20, F: 1.4 });
  near(h.a, 26.56505117707799, 'a', 1e-05); near(h.S, 1.3737387, 'S', 1e-05); near(h.x, 2.8, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { s: u(10, 100), t: u(3, 60), b: u(3, 40), F: u(1, 2) }; let r; try { r = linerSlip(v); } catch { continue; }
    used++;
    near(linerSlip({ ...v, b: (Math.atan(1 / r.x) * 180) / Math.PI }).S, v.F, 'safety on the flatter side');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ s: 0, t: 10, b: 10, F: 1.5 }]) { let threw = false; try { linerSlip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
