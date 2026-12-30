// Stage 3 checks for js/models/drumStrip.js.
import { drumStrip } from '../../js/models/drumStrip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5 mm, 40 mm, 1200 mm, 400 MPa: 300 000/1201.5 = 249.688; 249.688(15) = 3745.3 N mm; 748.5
  const h = drumStrip({ t: 1.5, b: 40, D: 1200, Y: 400 });
  near(h.s, 249.68789013732834, 's', 1e-05); near(h.M, 3.745318352059925, 'M', 1e-05); near(h.d, 748.5, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(0.4, 4), b: u(10, 100), D: u(300, 3000), Y: u(250, 900) }; let r; try { r = drumStrip(v); } catch { continue; }
    near((200000 * (v.b * v.t ** 3)) / 12 / ((v.D + v.t) / 2) / 1000, r.M, 'EI over the radius'); near(drumStrip({ ...v, D: r.d }).s, v.Y, 'stress on the least drum');
  }
  for (const bad of [{ t: 0, b: 40, D: 1200, Y: 400 }]) { let threw = false; try { drumStrip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
