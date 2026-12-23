// Stage 3 checks for js/models/turbinePower.js.
import { turbinePower } from '../../js/models/turbinePower.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m, 800 mm, 400 m, 0.02, 1.2 m3/s, 85%: V 2.38732415; hf 10(0.29048437) = 2.9048437; 9.81(1.2)(57.0951563)(0.85) = 571.3084; 1.2 sqrt(20/2.9048437) = 3.1487
  const h = turbinePower({ H: 60, D: 800, L: 400, f: 0.02, Q: 1.2, eff: 85 });
  near(h.hf, 2.9048437, 'hf', 2e-05); near(h.P, 571.3084, 'P', 2e-05); near(h.Qm, 3.1487, 'Qm', 2e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(30, 100), D: u(500, 1200), L: u(200, 900), f: u(0.012, 0.03), Q: u(0.4, 2), eff: u(75, 92) }; let r; try { r = turbinePower(v); } catch { continue; }
    // No other discharge brings more power.
    const c = r.hf / v.Q ** 2; const w = (q) => q * (v.H - c * q * q); near(Math.max(w(0.9 * r.Qm), w(1.1 * r.Qm), w(r.Qm)), w(r.Qm), 'the most power'); near(c * r.Qm ** 2, v.H / 3, 'a third of the head is lost');
  }
  for (const bad of [{ H: 5, D: 200, L: 900, f: 0.03, Q: 2, eff: 85 }]) { let threw = false; try { turbinePower(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
