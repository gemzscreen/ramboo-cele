// Stage 3 checks for js/models/pumpPower.js.
import { pumpPower } from '../../js/models/pumpPower.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Q = 50, H = 25, 70% and 90%, 10 h, 12 pesos: water 9.81(0.05)(25) = 12.2625; electric 12.2625/0.63 = 19.464286; cost 19.464286(300)(12) = 70071.4286.
  const h = pumpPower({ Q: 50, z: 20, hf: 5, ep: 70, em: 90, t: 10, rate: 12 });
  near(h.water, 12.2625, 'water'); near(h.elec, 19.464286, 'elec'); near(h.cost, 70071.4286, 'cost');
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(10, 150), z: u(5, 50), hf: u(1, 12), ep: u(50, 90), em: u(80, 97), t: u(4, 24), rate: u(8, 15) }; const r = pumpPower(v);
    // Energy of the volume raised in a month, J to kW.h.
    const litres = v.Q * 3600 * v.t * 30; const kwh = (litres * 9.81 * (v.z + v.hf)) / 3.6e6; near(r.cost * v.ep * v.em, kwh * v.rate * 1e4, 'cost from the volume raised');
  }
  for (const bad of [{ Q: 50, z: 20, hf: 5, ep: 170, em: 90, t: 10, rate: 12 }]) { let threw = false; try { pumpPower(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
