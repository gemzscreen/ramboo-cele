// Stage 3 checks for js/models/reducingBend.js.
import { reducingBend } from '../../js/models/reducingBend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 to 200 mm, 150 L/s, 180 kPa: V 2.12206591 and 4.77464829; p2 = 180 - 9.14705 = 170.852951; Fx = 12.7234502 + 0.3183099 = 13.0417601; Fy = 5.3675038 + 0.7161972 = 6.083701; R 14.3908
  const h = reducingBend({ D1: 300, D2: 200, Q: 150, p1: 180 });
  near(h.p2, 170.852951, 'p2', 1e-05); near(h.Fx, 13.0417601, 'Fx', 1e-05); near(h.R, 14.3908, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D1: u(250, 500), D2: u(120, 240), Q: u(50, 250), p1: u(100, 400) }; let r; try { r = reducingBend(v); } catch { continue; }
    near(v.p1 / 9.81 + r.V1 ** 2 / 19.62, r.p2 / 9.81 + r.V2 ** 2 / 19.62, 'energy'); near(r.A1 * r.V1, r.A2 * r.V2, 'continuity'); const s = reducingBend({ ...v, D2: v.D1 * (1 - 1e-9) }); near(s.R, Math.SQRT2 * r.Fx, 'constant bore', 1e-5);
  }
  for (const bad of [{ D1: 300, D2: 310, Q: 150, p1: 180 }]) { let threw = false; try { reducingBend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
