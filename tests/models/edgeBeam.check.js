// Stage 3 checks for js/models/edgeBeam.js.
import { edgeBeam } from '../../js/models/edgeBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 web, 100 slab, d = 500, 3 m, 6 m, 4 of 25 mm, 28 and 420 MPa: least of 600, 1500, 500: 800; As = 1963.495; a = 43.31240; 355.0269
  const h = edgeBeam({ bw: 300, hf: 100, d: 500, sw: 3, ln: 6, n: 4, db: 25, fc: 28, fy: 420 });
  near(h.be, 800, 'be', 1e-05); near(h.a, 43.31239871677105, 'a', 1e-05); near(h.Mu, 355.0273736591728, 'Mu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { bw: u(200, 400), hf: u(80, 150), d: u(350, 700), sw: u(1, 4), ln: u(4, 9), n: 4, db: u(16, 28), fc: u(21, 35), fy: 420 }; let r; try { r = edgeBeam(v); } catch { continue; }
    near((0.85 * v.fc * r.be * r.a) / 1000, (r.As * v.fy) / 1000, 'compression equals tension');
  }
  for (const bad of [{ bw: 300, hf: 20, d: 500, sw: 3, ln: 6, n: 4, db: 25, fc: 28, fy: 420 }]) { let threw = false; try { edgeBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
