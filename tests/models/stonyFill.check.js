// Stage 3 checks for js/models/stonyFill.js.
import { stonyFill } from '../../js/models/stonyFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20% stones, 18 kN/m3 and 12%, 2.65 and 1%: 100/(0.769334 + 4.444444) = 19.17995; 9.8%; 18.4: 95.93350%
  const h = stonyFill({ p: 20, gf: 18, wf: 12, G: 2.65, ws: 1, gd: 18.4 });
  near(h.g, 19.179946879150066, 'g', 1e-05); near(h.w, 9.8, 'w', 1e-05); near(h.R, 95.93352951358837, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(10, 40), gf: u(16, 20), wf: u(8, 16), G: u(2.55, 2.75), ws: u(0.5, 2), gd: u(16, 20) }; let r; try { r = stonyFill(v); } catch { continue; }
    near(v.p / (9.81 * v.G) + (100 - v.p) / v.gf, 100 / r.g, 'volumes'); if (r.g <= v.gf) failures.push('stones make it heavier');
  }
  for (const bad of [{ p: 0, gf: 18, wf: 12, G: 2.65, ws: 1, gd: 18.4 }]) { let threw = false; try { stonyFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
