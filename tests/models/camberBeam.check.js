// Stage 3 checks for js/models/camberBeam.js.
import { camberBeam } from '../../js/models/camberBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 300 x 600 mm: I = 5.4 x 10^9; 25 GPa: EI = 135 000; 1000 kN x 150: wp = 12, own 4.32; k = 5 x 10^7/51.84 x 10^6
  const h = camberBeam({ L: 10, b: 300, h: 600, P: 1000, e: 150, E: 25 });
  near(h.up, 11.574074074074074, 'up', 1e-05); near(h.net, 7.407407407407407, 'net', 1e-05); near(h.w, 7.68, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 16), b: u(250, 400), h: u(500, 900), P: u(700, 2000), e: u(100, 220), E: u(22, 30) }; let r; try { r = camberBeam(v); } catch { continue; }
    near((5 * v.P * v.e * v.L * v.L) / (48 * r.EI), r.up, 'from the moment'); let s = 0; const n = 2000; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * v.L) / 2 / n; s += ((r.wp * x * (v.L - x)) / 2) * (x / 2) * (v.L / 2 / n) * 2; } near((1000 * s) / r.EI, r.up, 'virtual work', 1e-4);
  }
  for (const bad of [{ L: 10, b: 300, h: 600, P: 1000, e: 300, E: 25 }]) { let threw = false; try { camberBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
