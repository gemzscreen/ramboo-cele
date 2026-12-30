// Stage 3 checks for js/models/trainMoment.js.
import { trainMoment } from '../../js/models/trainMoment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 8 m, 5 m, 30 kN/m: 4.8; 8 - 2 = 6; 150(4.8)(0.875) = 630
  const h = trainMoment({ L: 20, a: 8, s: 5, w: 30 });
  near(h.y, 4.8, 'y', 1e-05); near(h.o, 6, 'o', 1e-05); near(h.M, 630, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 40), a: u(2, 9), s: u(1, 9), w: u(5, 60) }; let r; try { r = trainMoment(v); } catch { continue; }
    const at = (o) => { const R = (v.w * v.s * (v.L - o - v.s / 2)) / v.L; const c = Math.max(0, Math.min(v.s, v.a - o)); return R * v.a - v.w * c * (v.a - o - c / 2); }; near(at(r.o), r.M, 'moment from the reaction'); let m = 0; for (let i = 0; i <= 400; i++) m = Math.max(m, at(((v.L - v.s) * i) / 400)); if (m > r.M * (1 + 1e-9)) failures.push('another place gives more'); near(m, r.M, 'largest of many places', 1e-3);
  }
  for (const bad of [{ L: 20, a: 22, s: 5, w: 30 }]) { let threw = false; try { trainMoment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
