// Stage 3 checks for js/models/threeCores.js.
import { threeCores } from '../../js/models/threeCores.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm, 0.95, 180, 190, 170 kN, 24 MPa: A 7853.98163; 21.772396; 90.718317; third 61.2 - 44.754370 = 16.44563, so 18: 148.812280
  const h = threeCores({ d: 100, k: 0.95, P1: 180, P2: 190, P3: 170, fc: 24 });
  near(h.f1, 21.772396, 'f1', 1e-05); near(h.pct, 90.718317, 'pct', 1e-05); near(h.P3min, 148.81228, 'P3min', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(90, 110), k: u(0.87, 1), P1: u(110, 300), P2: u(110, 300), P3: u(110, 300), fc: u(21, 35) }; let r; try { r = threeCores(v); } catch { continue; }
    const q = threeCores({ ...v, P3: r.P3min }); if (q.pct < 85 - 1e-6 || q.f3 < 0.75 * v.fc - 1e-9) failures.push('limits'); const z = threeCores({ ...v, P3: r.P3min * 0.99 }); if (z.pct >= 85 && (1000 * v.k * r.P3min * 0.99) / r.A >= 0.75 * v.fc) failures.push('not the least');
  }
  for (const bad of [{ d: 100, k: 0.95, P1: 180, P2: 190, P3: 170, fc: 0 }]) { let threw = false; try { threeCores(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
