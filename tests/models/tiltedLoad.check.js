// Stage 3 checks for js/models/tiltedLoad.js.
import { tiltedLoad } from '../../js/models/tiltedLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees, load 9: Nq = 18.4011, Ng = 17.4011 tan 42 = 15.6681; 0.81 and 0.49; 18(1)(18.4011)(0.81) + 9(2)(15.6681)(0.49)
  const h = tiltedLoad({ B: 2, D: 1, g: 18, q: 30, al: 9 });
  near(h.ig, 0.49, 'ig', 1e-05); near(h.qu, 406.4805306, 'qu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 3), D: u(0.8, 2), g: u(16, 20), q: u(28, 40), al: u(3, 15) }; let r; try { r = tiltedLoad(v); } catch { continue; }
    const up = tiltedLoad({ ...v, al: 1e-9 }); near(up.qu, r.A + r.C, 'upright load', 1e-6); if (r.qu >= up.qu) failures.push('a leaning load must be weaker'); near(r.P * 3 * Math.cos((v.al * Math.PI) / 180), r.qu * v.B, 'vertical part');
  }
  for (const bad of [{ B: 2, D: 1, g: 18, q: 30, al: 30 }]) { let threw = false; try { tiltedLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
