// Stage 3 checks for js/models/shakenWall.js.
import { shakenWall } from '../../js/models/shakenWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees, 0.2 of gravity: psi = 11.30993 degrees, Ke = [cos 18.69007/(cos 11.30993 (1 + 0.404226))]^2 = 0.4733; 4 m, 18 kN/m3: 48 and 68.15 kN; wall 2.4 m of 24 kN/m3: 230.4 kN
  const h = shakenWall({ H: 4, B: 2.4, g: 18, gc: 24, f: 30, kh: 0.2, m: 0.55 });
  near(h.Ka, 0.3333333333333333, 'Ka', 1e-05); near(h.Ke, 0.4732645692183029, 'Ke', 1e-05); near(h.Pa, 48, 'Pa', 1e-05); near(h.Pe, 68.15009796743561, 'Pe', 1e-05); near(h.W, 230.4, 'W', 1e-05); near(h.F, 1.109339852235135, 'F', 1e-05); near(h.T, 1.3518466758816488, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 8), B: u(1, 5), g: u(16, 20), gc: 24, f: u(28, 40), kh: u(0.02, 0.4), m: 0.55 }; let r; try { r = shakenWall(v); } catch { continue; }
    const p = (v.f * Math.PI) / 180; const a = (r.a * Math.PI) / 180; near((Math.tan(a - p) + v.kh) / Math.tan(a), r.Ke, 'steepest push of all sliding wedges'); if (r.z <= v.H / 3 || r.z >= 0.6 * v.H) failures.push('height of the push');
  }
  for (const bad of [{ H: 4, B: 2.4, g: 18, gc: 24, f: 30, kh: 0.6, m: 0.55 }]) { let threw = false; try { shakenWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
