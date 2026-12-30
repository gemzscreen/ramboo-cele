// Stage 3 checks for js/models/voidLayers.js.
import { voidLayers } from '../../js/models/voidLayers.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2, 3, 4 m, e 0.6, S 40, w 40: moist 9.81(2.94)/1.6 = 18.0259; full 9.81(3.3)/1.6 = 20.2331; e 1.08: 9.81(3.78)/2.08 = 17.8278; 36.0518 + 60.6994 + 35.6556 = 132.407; less 49.05 = 83.3568
  const h = voidLayers({ H: 2, K: 3, C: 4, e: 0.6, S: 40, w: 40 });
  near(h.y, 17.82778846153846, 'y', 1e-05); near(h.t, 132.40670192307692, 't', 1e-05); near(h.E, 83.35670192307691, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1, 4), K: u(1, 5), C: u(2, 8), e: u(0.45, 0.9), S: u(10, 90), w: u(25, 70) }; let r; try { r = voidLayers(v); } catch { continue; }
    near(v.H * r.a + v.K * (r.b - 9.81) + (v.C / 2) * (r.y - 9.81), r.E, 'submerged unit weights'); near(r.b - 9.81, (9.81 * 1.7) / (1 + v.e), 'submerged sand');
  }
  for (const bad of [{ H: 2, K: 3, C: 4, e: 0.6, S: 140, w: 40 }]) { let threw = false; try { voidLayers(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
