// Stage 3 checks for js/models/airInFill.js.
import { airInFill } from '../../js/models/airInFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 19.8, 10%, 2.70: 18; 100 - 67.957866 - 18.348624 = 13.693510; 100(0.545 - 0.37037037) = 17.462963
  const h = airInFill({ y: 19.8, w: 10, G: 2.7 });
  near(h.yd, 18, 'yd', 1e-05); near(h.air, 13.69351, 'air', 1e-05); near(h.wz, 17.462963, 'wz', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y: u(16, 19), w: u(6, 14), G: u(2.6, 2.75) }; let r; try { r = airInFill(v); } catch { continue; }
    const Ws = r.yd; near(Ws + (Ws * v.w) / 100, v.y, 'weights'); near(((Ws * r.wz) / 100 / 9.81) * 100, r.Vw + r.air, 'voids full of water');
  }
  for (const bad of [{ y: 23, w: 14, G: 2.6 }]) { let threw = false; try { airInFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
