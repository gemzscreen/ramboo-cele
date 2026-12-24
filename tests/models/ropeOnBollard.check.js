// Stage 3 checks for js/models/ropeOnBollard.js.
import { ropeOnBollard } from '../../js/models/ropeOnBollard.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 turns, 0.2, 200 N, 12 kN: e^2.513274 = 12.34533; 2.469066 kN; 972.03 N; ln 60/1.256637 = 3.258180
  const h = ropeOnBollard({ n: 2, mu: 0.2, H: 200, W: 12 });
  near(h.k, 12.345283939187368, 'k', 1e-05); near(h.hold, 2.4690567878374736, 'hold', 1e-05); near(h.least, 972.0311058953176, 'least', 1e-05); near(h.need, 3.2581758789953477, 'need', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(0.2, 4), mu: u(0.1, 0.4), H: u(50, 500), W: u(2, 30) }; let r; try { r = ropeOnBollard(v); } catch { continue; }
    let T = v.H; const m = 4000; for (let i = 0; i < m; i++) T *= 1 + (2 * Math.PI * v.mu * v.n) / m + ((2 * Math.PI * v.mu * v.n) / m) ** 2 / 2; near(T / 1000, r.hold, 'small steps around the post', 1e-4); near(ropeOnBollard({ ...v, n: r.need }).hold, v.W, 'turns needed');
  }
  for (const bad of [{ n: 0, mu: 0.2, H: 200, W: 12 }]) { let threw = false; try { ropeOnBollard(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
