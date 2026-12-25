// Stage 3 checks for js/models/dropWeight.js.
import { dropWeight } from '../../js/models/dropWeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 144/15 = 9.6; 8(15)(9.81)(9.6)/16 = 706.32; 6/16
  const h = dropWeight({ W: 15, z: 6, n: 0.5, s: 4, N: 8, G: 6 });
  near(h.h, 9.6, 'h', 1e-05); near(h.E, 706.32, 'E', 1e-05); near(h.S, 375, 'S', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { W: u(5, 25), z: u(3, 10), n: u(0.3, 0.8), s: u(2, 8), N: u(3, 20), G: u(1, 12) }; let r; try { r = dropWeight(v); } catch { continue; }
    used++;
    near(v.n * Math.sqrt(v.W * r.h), v.z, 'depth');
    near((r.E * v.s * v.s) / (v.N * 9.81), (v.z / v.n) ** 2, 'energy');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ W: 0, z: 6, n: 0.5, s: 4, N: 8, G: 6 }]) { let threw = false; try { dropWeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
