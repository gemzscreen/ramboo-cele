// Stage 3 checks for js/models/blockShear.js.
import { blockShear } from '../../js/models/blockShear.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 mm, 3 bolts at 75, ends 40, side 50, holes 24, 280 kN: Agv 1900, Anv 1300, Ant 380; min(312, 282.72) + 152 = 434.72; 326.04; 8.58790
  const h = blockShear({ t: 10, n: 3, s: 75, e: 40, g: 50, dh: 24, Pu: 280 });
  near(h.Anv, 1300, 'Anv', 1e-05); near(h.Rd, 326.04, 'Rd', 1e-05); near(h.tmin, 8.587904, 'tmin', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(6, 20), n: 2 + Math.floor(u(0, 4)), s: u(60, 100), e: u(30, 60), g: u(30, 70), dh: u(18, 28), Pu: u(100, 600) }; let r; try { r = blockShear(v); } catch { continue; }
    // Same plate at the least thickness carries exactly the pull.
    near(blockShear({ ...v, t: r.tmin }).Rd, v.Pu, 'least thickness'); const strips = v.t * (v.e - v.dh / 2 + (v.n - 1) * (v.s - v.dh)); near(strips, r.Anv, 'net length piece by piece');
  }
  for (const bad of [{ t: 10, n: 3, s: 75, e: 40, g: 10, dh: 24, Pu: 280 }]) { let threw = false; try { blockShear(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
