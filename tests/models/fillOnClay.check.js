// Stage 3 checks for js/models/fillOnClay.js.
import { fillOnClay } from '../../js/models/fillOnClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m of 17, 3 m of 18: s0 = 7.19(3) = 21.57; u = 29.43 + 54 = 83.43; 60%: 21.57 + 32.4 = 53.97
  const h = fillOnClay({ H: 6, gc: 17, hf: 3, gf: 18, U: 60 });
  near(h.s0, 21.57, 's0', 1e-05); near(h.u, 83.43, 'u', 1e-05); near(h.s, 53.97, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 12), gc: u(15, 20), hf: u(1, 5), gf: u(16, 21), U: u(10, 95) }; let r; try { r = fillOnClay(v); } catch { continue; }
    const total = v.hf * v.gf + (v.gc * v.H) / 2; near(total - r.u, r.s0, 'fill carried by the water at first'); near(total - (r.w + (1 - v.U / 100) * r.q), r.s, 'total less pore pressure');
  }
  for (const bad of [{ H: 6, gc: 9, hf: 3, gf: 18, U: 60 }]) { let threw = false; try { fillOnClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
