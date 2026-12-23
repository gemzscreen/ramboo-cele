// Stage 3 checks for js/models/floatingLog.js.
import { floatingLog } from '../../js/models/floatingLog.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8 m, 0.5 m, 0.7: 0.64/5.6 = 0.1142857; 0.075; 0.8/1.29614814
  const h = floatingLog({ D: 0.8, h: 0.5, s: 0.7 });
  near(h.BM, 114.285714, 'BM', 0.0001); near(h.GM, 39.285714, 'GM', 0.0001); near(h.hmax, 617.213, 'hmax', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.3, 1.5), h: u(0.2, 1), s: u(0.4, 0.9) }; let r; try { r = floatingLog(v); } catch { continue; }
    const at = floatingLog({ ...v, h: r.hmax / 1000 }); if (Math.abs(at.GM) > 1e-6 * at.BM) failures.push('the limit is not where the metacenter meets the center of gravity'); near((Math.PI * v.D ** 4) / 64 / ((Math.PI * v.D ** 2 * v.s * v.h) / 4), r.BM / 1000, 'I over V');
  }
  for (const bad of [{ D: 0.8, h: 0.5, s: 1.1 }]) { let threw = false; try { floatingLog(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
