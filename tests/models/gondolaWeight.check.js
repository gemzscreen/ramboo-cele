// Stage 3 checks for js/models/gondolaWeight.js.
import { gondolaWeight } from '../../js/models/gondolaWeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4(1000)(0.5)/4
  const h = gondolaWeight({ P: 9.81, o: 0.5, b: 4 });
  near(h.m, 500, 'm', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2, 15), o: u(0.2, 1.5), b: u(2, 8) }; let r; try { r = gondolaWeight(v); } catch { continue; }
    used++;
    near((r.m * 0.00981 * v.b) / (v.P * v.o), 4, 'safety against tipping');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 6, o: 0.6, b: 0 }]) { let threw = false; try { gondolaWeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
