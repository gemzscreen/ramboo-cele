// Stage 3 checks for js/models/twoCables.js.
import { twoCables } from '../../js/models/twoCables.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 kN, 30 and 45 deg, 12 kN: 7.320508; 8.965755; 13.38426
  const h = twoCables({ W: 10, a: 30, b: 45, c: 12 });
  near(h.T1, 7.320508075688773, 'T1', 1e-05); near(h.T2, 8.965754721680536, 'T2', 1e-05); near(h.Wm, 13.384260859804927, 'Wm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(1, 50), a: u(15, 75), b: u(15, 75), c: u(5, 50) }; let r; try { r = twoCables(v); } catch { continue; }
    const f = Math.PI / 180; near(r.T1 * Math.cos(v.a * f), r.T2 * Math.cos(v.b * f), 'level'); near(r.T1 * Math.sin(v.a * f) + r.T2 * Math.sin(v.b * f), v.W, 'upright');
  }
  for (const bad of [{ W: 10, a: 95, b: 45, c: 12 }]) { let threw = false; try { twoCables(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
