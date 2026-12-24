// Stage 3 checks for js/models/stripFill.js.
import { stripWall } from '../../js/models/stripWall.js';
import { stripFill } from '../../js/models/stripFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees: Ka = 1/3, k = 0.5773503; 4 m, strips 4 m, 1 m up and along, 18 kN/m3: lowest 3.5 m deep: T = 21 kN; 100 x 2 x 240 = 48 kN: 2.285714; top le = 4 - 3.5k = 1.979274, T = 3, 2(0.1)(1.979274)(9)tan 20 = 1.296718
  const h = stripFill({ H: 4, L: 4, sv: 1, sh: 1, g: 18, q: 30, a: 20, w: 100, t: 2, fy: 240 });
  near(h.n, 4, 'n', 1e-05); near(h.T, 21, 'T', 1e-05); near(h.Fb, 2.2857142857142856, 'Fb', 1e-05); near(h.Fp, 0.4322381055046192, 'Fp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 8), L: u(2.5, 8), sv: u(0.4, 1), sh: 0.6, g: 18, q: u(28, 40), a: 22, w: 100, t: 1.5, fy: 240 }; let r; try { r = stripFill(v); } catch { continue; }
    const o = r.rows[0]; if (o.le > 0) { const s = stripWall({ ...v, z: o.z }); near(s.T, o.T, 'top strip'); near(s.Fp, o.Fp, 'its safety'); } near(r.rows.reduce((a, x) => a + x.T, 0), (r.Ka * v.g * v.H ** 2 * v.sh) / 2, 'all strips carry the whole push');
  }
  for (const bad of [{ H: 4, L: 0, sv: 1, sh: 1, g: 18, q: 30, a: 20, w: 100, t: 2, fy: 240 }]) { let threw = false; try { stripFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
