// Stage 3 checks for js/models/springPost.js.
import { springPost } from '../../js/models/springPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 100 kN/m, 160 kN, 30 mm: 400 kN; 4800/240 = 20 mm; 2 kN
  const h = springPost({ h: 4, k: 100, P: 160, d0: 30 });
  near(h.Pc, 400, 'Pc', 1e-05); near(h.d, 20, 'd', 1e-05); near(h.Fs, 2, 'Fs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(2, 7), k: u(40, 250), P: u(20, 400), d0: u(5, 60) }; let r; try { r = springPost(v); } catch { continue; }
    near(r.Fs * v.h, (v.P * (v.d0 + r.d)) / 1000, 'moments about the hinge');
  }
  for (const bad of [{ h: 4, k: 100, P: 400, d0: 30 }]) { let threw = false; try { springPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
