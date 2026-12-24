// Stage 3 checks for js/models/crateTip.js.
import { crateTip } from '../../js/models/crateTip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 kN, 0.9 x 1.8 m, 0.3, 0.6 m: 1.2 kN, 1.5 m, 0.27 m
  const h = crateTip({ W: 4, b: 0.9, h: 1.8, f: 0.3, y: 0.6 });
  near(h.F, 1.2, 'F', 1e-05); near(h.top, 1.5, 'top', 1e-05); near(h.x, 0.27, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(1, 20), b: u(0.5, 1.5), h: u(1, 3), f: u(0.15, 0.6), y: u(0.2, 1.2) }; let r; try { r = crateTip(v); } catch { continue; }
    near(r.F * v.y + v.W * r.x, (v.W * v.b) / 2, 'moments about the front edge'); near(r.F * r.top, (v.W * v.b) / 2, 'about to tip');
  }
  for (const bad of [{ W: 4, b: 0.9, h: 1.8, f: 0.3, y: 1.6 }]) { let threw = false; try { crateTip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
