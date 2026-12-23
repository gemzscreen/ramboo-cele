// Stage 3 checks for js/models/twoChannels.js.
import { twoChannels } from '../../js/models/twoChannels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4000 mm2, 40, 1.5, 16 mm: 100; 2(1.5 + 1.024) = 5.048; 2(98.107084 - 16) = 164.21417
  const h = twoChannels({ A: 4000, Ix: 40, Iy: 1.5, x: 16 });
  near(h.r, 100, 'r', 1e-05); near(h.I0, 5.048, 'I0', 1e-05); near(h.s, 164.214169, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2000, 7000), Ix: u(15, 90), Iy: u(0.5, 4), x: u(12, 20) }; let r; try { r = twoChannels(v); } catch { continue; }
    const arm = r.s / 2 + v.x; near(v.Iy + (v.A * arm * arm) / 1e6, v.Ix, 'both axes equal');
  }
  for (const bad of [{ A: 4000, Ix: 1, Iy: 1.5, x: 16 }]) { let threw = false; try { twoChannels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
