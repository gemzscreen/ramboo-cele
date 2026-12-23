// Stage 3 checks for js/models/groundSway.js.
import { groundSway } from '../../js/models/groundSway.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: equal periods, 5%: D = 1/(2 x 0.05) = 10, sway 200 mm; T 1 s: 0.2(39.4784176)/9.81 = 80.49%
  const h = groundSway({ T: 1, Tg: 1, z: 5, t: 0 });
  near(h.D, 10, 'D', 0.0001); near(h.most, 200, 'most', 0.0001); near(h.force, 80.486, 'force', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(0.2, 2), Tg: u(0.3, 2.5), z: u(2, 30), t: u(0, 10) }; let r; try { r = groundSway(v); } catch { continue; }
    // The equation of motion u'' + 2 zeta wn u' + wn^2 u = -ug'', by small differences.
    const h = 1e-4; const at = (d) => groundSway({ ...v, t: v.t + 1 + d }); const [a, b, c] = [at(-h), at(0), at(h)]; const wn = (2 * Math.PI) / v.T; const lhs = (a.u - 2 * b.u + c.u) / h ** 2 + (((v.z / 100) * wn) * (c.u - a.u)) / h + wn ** 2 * b.u; const rhs = -(a.ug - 2 * b.ug + c.ug) / h ** 2;
    if (Math.abs(lhs - rhs) > 1e-4 * (wn ** 2 * r.most + 20 * ((2 * Math.PI) / v.Tg) ** 2)) failures.push(`motion: ${lhs} vs ${rhs}`);
  }
  for (const bad of [{ T: 1, Tg: 0, z: 5, t: 0 }]) { let threw = false; try { groundSway(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
