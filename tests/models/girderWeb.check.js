// Stage 3 checks for js/models/girderWeb.js.
import { girderWeb } from '../../js/models/girderWeb.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1500 x 10, flanges 25: s = 150, Aw = 15 500; one = 0.54(1.51)(200 000)(15 500)/(22 500 000) = 112.344; five: 561.72; a = h: ten: 1123.44; V 1123.44: a = h
  const h = girderWeb({ h: 1500, tw: 10, tf: 25, a: 1500, Fy: 248, V: 1123.44 });
  near(h.F0, 561.72, 'F0', 1e-05); near(h.Fa, 1123.44, 'Fa', 1e-05); near(h.am, 1500, 'am', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1400, 1800), tw: 8, tf: 20, a: u(1500, 3000), Fy: 345, V: u(420, 500) }; let r; try { r = girderWeb(v); } catch { continue; }
    near(girderWeb({ ...v, a: r.am }).Fa, v.V, 'distance for the shear'); near(0.9 * 0.6 * v.Fy * r.Aw * r.Ca * 1e-3, r.Fa, 'from Cv');
  }
  for (const bad of [{ h: 1500, tw: 10, tf: 25, a: 1500, Fy: 248, V: 400 }]) { let threw = false; try { girderWeb(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
