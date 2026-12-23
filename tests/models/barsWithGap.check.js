// Stage 3 checks for js/models/barsWithGap.js.
import { barsWithGap } from '../../js/models/barsWithGap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 mm of 1500 mm², 400 mm of 2400 mm², 0.3 mm, 50 degrees: 0.3/0.01622 = 18.4956843; (0.811 - 0.3)/0.00438095238 = 116.641304; 48.6005435 MPa
  const h = barsWithGap({ Ls: 600, As: 1500, La: 400, Aa: 2400, gap: 0.3, dT: 50 });
  near(h.close, 18.4956843, 'close', 1e-05); near(h.F, 116.641304, 'F', 1e-05); near(h.alum, 48.6005435, 'alum', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ls: u(300, 900), As: u(800, 3000), La: u(300, 900), Aa: u(800, 3000), gap: u(0.1, 0.4), dT: u(30, 80) }; let r; try { r = barsWithGap(v); } catch { continue; }
    const ds = 11.7e-6 * v.Ls * v.dT - (r.steel * v.Ls) / 200000; const da = 23e-6 * v.La * v.dT - (r.alum * v.La) / 70000; near(ds + da, v.gap, 'both bars together fill the gap'); near(barsWithGap({ ...v, dT: r.close * (1 + 1e-12) }).F, 0, 'no force when the gap closes', 1e-6);
  }
  for (const bad of [{ Ls: 600, As: 1500, La: 400, Aa: 2400, gap: 2, dT: 20 }]) { let threw = false; try { barsWithGap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
