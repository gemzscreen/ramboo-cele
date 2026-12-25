// Stage 3 checks for js/models/floodPanel.js.
import { floodPanel } from '../../js/models/floodPanel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4.905; 0.5(9.81 + 0.981)/4.905; (14.715 - 0.981)/4.905
  const h = floodPanel({ H: 1, B: 2, G: 0.981, u: 0.5 });
  near(h.F, 4.905, 'F', 1e-05); near(h.S, 1.1, 'S', 1e-05); near(h.b, 2.8, 'b', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { H: u(0.4, 2), B: u(0.5, 5), G: u(0.1, 1.5), u: u(0.2, 0.8) }; let r; try { r = floodPanel(v); } catch { continue; }
    used++;
    near(floodPanel({ ...v, B: r.b }).S, 1.5, 'safety with the new base');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ H: 0, B: 2, G: 0.6, u: 0.5 }]) { let threw = false; try { floodPanel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
