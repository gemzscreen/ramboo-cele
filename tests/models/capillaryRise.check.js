// Stage 3 checks for js/models/capillaryRise.js.
import { capillaryRise } from '../../js/models/capillaryRise.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: d = 2, s = 73, 20°, limit 3, drop 0.5: rise 4(0.073)(0.9396926)/(9810 × 0.002) = 0.01398523 m; dmin = 13.98523(2)/3 = 9.323489 mm; p = 4(0.073)/0.0005 = 584 Pa.
  const h = capillaryRise({ d: 2, s: 73, theta: 20, lim: 3, D: 0.5 });
  near(h.rise, 13.98523, 'rise', 1e-6); near(h.dmin, 9.323489, 'dmin', 1e-6); near(h.p, 584, 'p');
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.5, 4), s: u(60, 76), theta: u(1, 60), lim: u(1, 8), D: u(0.2, 3) }; const r = capillaryRise(v);
    // Balance of forces, in N: pull on the wetted line against weight; pressure on half the drop against its rim.
    const pull = (dia) => (Math.PI * dia * v.s * Math.cos((v.theta * Math.PI) / 180)) / 1e6; const weight = (dia, h2) => (9810 * Math.PI * dia * dia * h2) / 4e9;
    near(pull(v.d), weight(v.d, r.rise), 'tube'); near(pull(r.dmin), weight(r.dmin, v.lim), 'least tube'); near((r.p * Math.PI * v.D * v.D) / 4e6, (Math.PI * v.D * v.s) / 1e6, 'drop');
  }
  for (const bad of [{ d: 0, s: 73, theta: 20, lim: 3, D: 0.5 }, { d: 2, s: 73, theta: 95, lim: 3, D: 0.5 }]) { let threw = false; try { capillaryRise(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
