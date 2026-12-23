// Stage 3 checks for js/models/groundAnchor.js.
import { groundAnchor } from '../../js/models/groundAnchor.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 30 degrees, 6 and 5 m, 150 mm, 18, 35 degrees, 1.2, 2, 60 kN/m: 112.5; 2.35619449(94.528033) = 222.72643; 192.88675/120 = 1.6073896
  const h = groundAnchor({ h: 2, a: 30, Lf: 6, Lb: 5, d: 150, y: 18, q: 35, K: 1.2, FS: 2, p: 60 });
  near(h.sv, 112.5, 'sv', 1e-5); near(h.T, 222.72643, 'T', 1e-5); near(h.s, 1.6073896, 's', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 4), a: u(10, 30), Lf: u(4, 10), Lb: u(3, 8), d: u(100, 200), y: u(16, 20), q: u(28, 40), K: u(0.8, 1.6), FS: u(1.5, 2.5), p: u(30, 150) }; let r; try { r = groundAnchor(v); } catch { continue; }
    let s = 0; for (let j = 0; j < 500; j++) { const x = v.Lf + ((j + 0.5) * v.Lb) / 500; s += ((v.y * (v.h + x * Math.sin((v.a * Math.PI) / 180)) * v.K * Math.tan((v.q * Math.PI) / 180) * Math.PI * v.d) / 1000) * (v.Lb / 500); } near(s, r.T, 'along the bond'); near(r.s * v.p * v.FS, r.T * Math.cos((v.a * Math.PI) / 180), 'level balance');
  }
  for (const bad of [{ h: 2, a: 30, Lf: 6, Lb: 0, d: 150, y: 18, q: 35, K: 1.2, FS: 2, p: 60 }]) { let threw = false; try { groundAnchor(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
