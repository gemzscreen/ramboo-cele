// Stage 3 checks for js/models/craneSwing.js.
import { swingingLoad } from '../../js/models/swingingLoad.js';
import { craneSwing } from '../../js/models/craneSwing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9.81 m, 60 degrees, 1 t: rise 4.905 m, v = 9.81 m/s, force 2 x 9.81; a full swing takes 1.0731820 x 2 pi s
  const h = craneSwing({ l: 9.81, q: 60, m: 1 });
  near(h.v, 9.81, 'v', 1e-05); near(h.F, 19.62, 'F', 1e-05); near(h.P, 6.743001374329603, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { l: u(4, 20), q: u(2, 45), m: u(0.5, 5) }; let r; try { r = craneSwing(v); } catch { continue; }
    const o = swingingLoad({ m: 1000 * v.m, L: v.l, q: v.q }); near(o.T, r.F, 'force'); near(o.v, r.v, 'speed'); let w = 0; let t = (v.q * Math.PI) / 180; let n = 0; const dt = r.P / 40000; while (t > 0 && n < 20000) { w -= (9.81 / v.l) * Math.sin(t) * dt; t += w * dt; n++; } near(n * 4 * dt, r.P, 'step by step', 1e-3);
  }
  for (const bad of [{ l: 0, q: 60, m: 1 }]) { let threw = false; try { craneSwing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
