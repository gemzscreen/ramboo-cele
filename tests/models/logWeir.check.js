// Stage 3 checks for js/models/logWeir.js.
import { logWeir } from '../../js/models/logWeir.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m, 4 m, 0.8: 19.62; 15.4095120; 24.6552191 - 15.4095120 = 9.24570716
  const h = logWeir({ D: 1, L: 4, s: 0.8 });
  near(h.FH, 19.62, 'FH', 1e-05); near(h.FV, 15.409512, 'FV', 1e-05); near(h.N, 9.24570716, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.5, 2), L: u(2, 10), s: u(0.55, 1) }; let r; try { r = logWeir(v); } catch { continue; }
    let X = 0; let Z = 0; const N = 2000; for (let j = 0; j < N; j++) { const q = (Math.PI * (j + 0.5)) / N; const p = 9.81 * (v.D / 2) * (1 - Math.cos(q)); const a = ((Math.PI * v.D) / 2 / N) * v.L; X += p * Math.sin(q) * a; Z -= p * Math.cos(q) * a; } near(X, r.FH, 'strips across', 1e-4); near(Z, r.FV, 'strips up', 1e-4);
  }
  for (const bad of [{ D: 0, L: 4, s: 0.8 }]) { let threw = false; try { logWeir(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
