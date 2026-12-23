// Stage 3 checks for js/models/weirDrawdown.js.
import { weirDrawdown } from '../../js/models/weirDrawdown.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 0.6 to 0.3 m, 5000 m²: 5.52(0.46475800) = 2.56546417; (1.83247441)^0.4 = 1.27413418; 1811.594(1.82574186 - 1.29099445)/60 = 16.1457551
  const h = weirDrawdown({ L: 3, H1: 0.6, H2: 0.3, A: 5000 });
  near(h.Q1, 2.56546417, 'Q1', 1e-05); near(h.Hv, 1.27413418, 'Hv', 1e-05); near(h.t, 16.1457551, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 6), H1: u(0.5, 0.9), H2: u(0.1, 0.4), A: u(2000, 20000) }; let r; try { r = weirDrawdown(v); } catch { continue; }
    // Small drops of the water level.
    const N = 2000; let t = 0; const dh = (v.H1 - v.H2) / N; for (let j = 0; j < N; j++) { const h = v.H2 + (j + 0.5) * dh; t += (v.A * dh) / (1.84 * v.L * h ** 1.5); } near(t / 60, r.t, 'time by steps', 1e-5); near(1.4 * r.Hv ** 2.5, r.Q1, 'same flow');
  }
  for (const bad of [{ L: 3, H1: 0.3, H2: 0.6, A: 5000 }]) { let threw = false; try { weirDrawdown(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
