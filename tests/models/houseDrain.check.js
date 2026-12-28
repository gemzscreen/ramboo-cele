// Stage 3 checks for js/models/houseDrain.js.
import { houseDrain } from '../../js/models/houseDrain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand, 100 mm at 2%, full: A 0.007853982, R 0.025, R^(2/3) 0.0854988; (0.007853982)(0.0854988)(0.1414214)/0.012 = 7.913780 L/s; half full carries 3.956890 at 1.007614 m/s, drag 9810(0.025)(0.02) = 4.905
  const h = houseDrain({ S: 2, Q: 3.956890, D: 100 }); near(h.Qf, 7.913780, 'Qf', 1e-5); near(h.y, 0.5, 'half', 1e-5); near(h.V, 1.007614, 'V', 1e-5); near(h.tau, 4.905, 'tau', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { S: u(0.5, 4), Q: u(0.5, 10), D: u(75, 200) }; const r = houseDrain(v); if (r.full) { near(r.y, 1, 'full'); continue; } const d = v.D / 1000; const th = 2 * Math.acos(1 - 2 * r.y); const A = (d * d * (th - Math.sin(th))) / 8; near(A * r.V * 1000, v.Q, 'continuity'); near(((A / ((d * th) / 2)) ** (2 / 3) * Math.sqrt(v.S / 100)) / 0.012, r.V, 'Manning');
  }
  for (const bad of [{ S: 0, Q: 2, D: 100 }]) { let threw = false; try { houseDrain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
