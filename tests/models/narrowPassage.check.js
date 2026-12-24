// Stage 3 checks for js/models/narrowPassage.js.
import { narrowPassage } from '../../js/models/narrowPassage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 m3/s, 8 m wide, 2 m deep: 1.5 m/s, E = 2.114679; yc = 1.409786; bm = 24/sqrt(9.81 yc^3) = 4.577688
  const h = narrowPassage({ Q: 24, B: 8, b: 6, y: 2 });
  near(h.E, 2.114678899082569, 'E', 1e-05); near(h.bm, 4.577696323314394, 'bm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(10, 40), B: u(8, 14), b: u(5, 7.9), y: u(1.8, 3) }; let r; try { r = narrowPassage(v); } catch { continue; }
    near(r.y2 + (v.Q / (v.b * r.y2)) ** 2 / 19.62, r.E, 'same energy in the passage'); if (r.y2 >= v.y || r.y2 < (2 * r.E) / 3 - 1e-9) failures.push('the water drops in the passage'); near(narrowPassage({ ...v, b: r.bm * (1 + 1e-10) }).y2, (2 * r.E) / 3, 'critical depth in the narrowest passage', 1e-3);
  }
  for (const bad of [{ Q: 24, B: 8, b: 4, y: 2 }]) { let threw = false; try { narrowPassage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
