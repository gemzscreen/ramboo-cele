// Stage 3 checks for js/models/blowEnergy.js.
import { blowEnergy } from '../../js/models/blowEnergy.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.5 kg, 300 mm, 3 layers, 25 blows, 940 cm3: 75(7.3575)/940 = 0.587035 MJ; 25(2115)/940 = 56.25; 4.5(450)(5)/(2.5(300)(3)) = 4.5
  const h = blowEnergy({ m: 2.5, H: 300, n: 3, N: 25, V: 940, V2: 2115, m2: 4.5, H2: 450, n2: 5 });
  near(h.E, 587.0345744680851, 'E', 1e-05); near(h.N2, 56.25, 'N2', 1e-05); near(h.ratio, 4.5, 'ratio', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(2, 3), H: u(290, 320), n: 3, N: u(20, 30), V: u(900, 1100), V2: u(2000, 2400), m2: u(4, 5), H2: u(440, 470), n2: 5 }; let r; try { r = blowEnergy(v); } catch { continue; }
    near(blowEnergy({ ...v, N: r.N2, V: v.V2 }).E, r.E, 'same energy in the larger mold'); near(blowEnergy({ ...v, m: v.m2, H: v.H2, n: v.n2 }).E / r.E, r.ratio, 'ratio of the energies');
  }
  for (const bad of [{ m: 0, H: 300, n: 3, N: 25, V: 940, V2: 2115, m2: 4.5, H2: 450, n2: 5 }]) { let threw = false; try { blowEnergy(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
