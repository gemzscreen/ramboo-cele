// Stage 3 checks for js/models/woodColumn.js.
import { woodColumn } from '../../js/models/woodColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 by 200, 3 m, 10 GPa, 7.5: s 20; 7.5; ratio 1: 1.25 - sqrt(1.5625 - 1.25) = 0.69098301; 5.1823726; 155.471177
  const h = woodColumn({ b: 150, d: 200, L: 3, E: 10, Fc: 7.5 });
  near(h.Fe, 7.5, 'Fe', 1e-05); near(h.Cp, 0.690983006, 'Cp', 1e-05); near(h.P, 155.4711763, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 250), d: u(250, 350), L: u(2, 5), E: u(6, 14), Fc: u(4, 12) }; let r; try { r = woodColumn(v); } catch { continue; }
    const y = r.F; near((1 - y / v.Fc) * (1 - y / r.Fe), 0.2 * (y / v.Fc) * (y / r.Fe), 'crushing and buckling together'); if (!(r.F < v.Fc && r.F < r.Fe)) failures.push('above a limit');
  }
  for (const bad of [{ b: 150, d: 100, L: 3, E: 10, Fc: 7.5 }]) { let threw = false; try { woodColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
