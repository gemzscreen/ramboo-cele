// Specific energy, critical depth and alternate depth.
import { specificEnergy } from '../../js/models/specificEnergy.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what) => { if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b)) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: q = 4, y = 2: V = 2, E = 2 + 4/19.62 = 2.203874; yc = (16/9.81)^(1/3) = 1.177096.
  const h = specificEnergy({ q: 4, y: 2 });
  near(h.E, 2.20387360, 'E'); if (Math.abs(h.yc - 1.1771) > 1e-3) failures.push(`yc ${h.yc}`);
  const E = (q, y) => y + (q * q) / (19.62 * y * y);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(0.5, 8), y: u(0.2, 5) };
    const r = specificEnergy(v);
    near(r.E, E(v.q, v.y), 'E'); near(E(v.q, r.alternate), r.E, 'alternate depth'); near(E(v.q, r.yc), r.Emin, 'least energy');
    if ((v.y > r.yc) !== (r.Fr < 1) || (v.y - r.yc) * (r.alternate - r.yc) > 1e-9) failures.push('depths must lie on both sides of the critical depth');
  }
  return failures;
}
