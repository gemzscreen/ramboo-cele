// Stage 3 checks for js/models/guyBlock.js.
import { guyBlock } from '../../js/models/guyBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 96/10; 43/(10 root 3); root of (30 root 3 + 10)/24
  const h = guyBlock({ T: 20, o: 30, a: 2, h: 1, u: 0.5 });
  near(h.U, 9.6, 'U', 1e-05); near(h.S, 2.482606158, 'S', 1e-05); near(h.b, 1.606776367, 'b', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { T: u(5, 30), o: u(15, 75), a: u(1.5, 3), h: u(0.6, 2), u: u(0.3, 0.8) }; let r; try { r = guyBlock(v); } catch { continue; }
    used++;
    near(guyBlock({ ...v, a: r.b, T: v.T }).S, 1.5, 'safety with the new side');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ T: 200, o: 40, a: 1, h: 1, u: 0.5 }]) { let threw = false; try { guyBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
