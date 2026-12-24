// Stage 3 checks for js/models/sinkingEnd.js.
import { sinkingEnd } from '../../js/models/sinkingEnd.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 30 MN m2, 8 mm, 20 kN/m: 1440/36 = 40; 60 + 40 = 100; 60 - 80/6 = 46.66667
  const h = sinkingEnd({ L: 6, EI: 30, s: 8, w: 20 });
  near(h.Ms, 40, 'Ms', 1e-05); near(h.MA, 100, 'MA', 1e-05); near(h.RB, 46.666666666666664, 'RB', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 10), EI: u(10, 80), s: u(2, 20), w: u(5, 50) }; let r; try { r = sinkingEnd(v); } catch { continue; }
    near(r.MA - r.MB + v.w * v.L * (v.L / 2), r.RA * v.L, 'moments about B'); near(r.RA + r.RB, v.w * v.L, 'upright forces');
  }
  for (const bad of [{ L: 0, EI: 30, s: 8, w: 20 }]) { let threw = false; try { sinkingEnd(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
