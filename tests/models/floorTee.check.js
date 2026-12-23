// Stage 3 checks for js/models/floorTee.js.
import { floorTee } from '../../js/models/floorTee.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: slab 100, web 300, 2.5 m apart, 6 m, d 450, 4-25, 21 MPa: 800, 1250, 750; 1800; 1963.49541(420) = 824668.07; /32130 = 25.6666; 0.9(824668)(437.1667)
  const h = floorTee({ hf: 100, bw: 300, sw: 2.5, ln: 6, d: 450, n: 4, db: 25, fc: 21 });
  near(h.bf, 1800, 'bf', 1e-05); near(h.a, 25.666607, 'a', 1e-05); near(h.Md, 324.46564, 'Md', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { hf: u(90, 150), bw: u(250, 400), sw: u(1, 3.5), ln: u(4, 9), d: u(400, 650), n: 4, db: u(20, 32), fc: u(20, 28) }; let r; try { r = floorTee(v); } catch { continue; }
    const C = 0.85 * v.fc * r.bf * r.a; near(C, r.As * 420, 'balance'); near((0.9 * C * (v.d - r.a / 2)) / 1e6, r.Md, 'moment of the slab'); if (r.bf > v.bw + 1000 * v.sw + 1e-6) failures.push('flanges overlap');
  }
  for (const bad of [{ hf: 100, bw: 300, sw: 2.5, ln: 6, d: 450, n: 4, db: 25, fc: 50 }]) { let threw = false; try { floorTee(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
