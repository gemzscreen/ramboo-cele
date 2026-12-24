// Stage 3 checks for js/models/plasticGirder.js.
import { plasticGirder } from '../../js/models/plasticGirder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200x20, 400x10, 250 MPa, 8 m: I = 406.4e6; S = 1847.2727; My = 461.81818; Z = 2080; Mp = 520; w = 130
  const h = plasticGirder({ b: 200, tf: 20, h: 400, tw: 10, Fy: 250, L: 8 });
  near(h.My, 461.8181818, 'My', 1e-05); near(h.Mp, 520, 'Mp', 1e-05); near(h.w, 130, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(120, 350), tf: u(8, 30), h: u(200, 800), tw: u(6, 15), Fy: u(230, 350), L: u(4, 14) }; let r; try { r = plasticGirder(v); } catch { continue; }
    const N = 400; let z = 0; let q = 0; for (let i = 0; i < N; i++) { const y = ((i + 0.5) * v.h) / 2 / N; const f = v.h / 2 + ((i + 0.5) * v.tf) / N; z += (v.tw * y * v.h) / N + (2 * v.b * f * v.tf) / N; q += (v.tw * y * y * v.h) / N + (2 * v.b * f * f * v.tf) / N; } near(z / 1000, r.Z, 'plastic modulus by strips'); near(q / 1e6, r.I, 'inertia by strips', 1e-4); near((r.w * v.L * v.L) / 8, 2 * r.Mp, 'three hinges');
  }
  for (const bad of [{ b: 200, tf: 20, h: 400, tw: 210, Fy: 250, L: 8 }]) { let threw = false; try { plasticGirder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
