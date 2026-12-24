// Stage 3 checks for js/models/sandMolds.js.
import { sandMolds } from '../../js/models/sandMolds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2830 cm3, 4.10 and 4.95 kg, 2.66, 17.2 kN/m3, 7%: 0.8360488; 0.5207677; 16.07477; 0.6233371; 67.4672
  const h = sandMolds({ V: 2830, ml: 4.1, md: 4.95, G: 2.66, g: 17.2, w: 7 });
  near(h.ex, 0.8360487804878052, 'ex', 1e-05); near(h.e, 0.6233268604651165, 'e', 1e-05); near(h.D, 67.47055802352168, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: 2830, ml: u(3.8, 4.4), md: u(4.7, 5.3), G: u(2.62, 2.7), g: u(16, 19), w: u(3, 12) }; let r; try { r = sandMolds(v); } catch { continue; }
    const a = v.ml / v.V; const b = v.md / v.V; const c = r.gd / 9810; near(r.D, (100 * b * (c - a)) / (c * (b - a)), 'by densities');
  }
  for (const bad of [{ V: 2830, ml: 5, md: 4.95, G: 2.66, g: 17.2, w: 7 }]) { let threw = false; try { sandMolds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
