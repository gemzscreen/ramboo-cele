// Stage 3 checks for js/models/cantileverWall.js.
import { cantileverWall } from '../../js/models/cantileverWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H 5, B 3.2, toe 0.8, 18, 30 deg, 12 kPa, 0.5: Ka 1/3; 75 + 20 = 95; OM 125 + 50 = 175; stem 43.2(1.0), base 38.4(1.6), soil 2(81) = 162(2.2): 43.2 + 61.44 + 356.4 = 461.04; 2.6345143; 0.5(243.6)/95 = 1.2821053
  const h = cantileverWall({ H: 5, B: 3.2, a: 0.8, g: 18, phi: 30, q: 12, mu: 0.5 });
  near(h.Pa, 95, 'Pa', 1e-05); near(h.FSo, 2.6345143, 'FSo', 1e-05); near(h.FSs, 1.2821053, 'FSs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 7), B: u(2.5, 5), a: u(0.4, 1.2), g: u(16, 20), phi: u(26, 38), q: u(5, 20), mu: u(0.4, 0.6) }; let r; try { r = cantileverWall(v); } catch { continue; }
    // Push and its moment slice by slice.
    let P = 0; let M = 0; const N = 4000; for (let j = 0; j < N; j++) { const z = ((j + 0.5) * v.H) / N; const f = (r.Ka * (v.g * z + v.q) * v.H) / N; P += f; M += f * (v.H - z); } near(P, r.Pa, 'push'); near(M, r.OM, 'overturning', 1e-5);
    const s = Math.sin((v.phi * Math.PI) / 180); near((1 - s) / (1 + s), r.Ka, 'coefficient');
  }
  for (const bad of [{ H: 5, B: 1, a: 0.8, g: 18, phi: 30, q: 12, mu: 0.5 }]) { let threw = false; try { cantileverWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
