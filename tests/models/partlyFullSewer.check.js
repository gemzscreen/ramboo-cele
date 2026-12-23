// Stage 3 checks for js/models/partlyFullSewer.js.
import { partlyFullSewer } from '../../js/models/partlyFullSewer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m, half full, 0.013, 0.004: 0.392699082; R 0.25; half of the full flow
  const h = partlyFullSewer({ D: 1, y: 0.5, n: 0.013, S: 0.004 });
  near(h.A, 0.392699082, 'A', 1e-05); near(h.Q, 0.7581815319228684, 'Q', 1e-05); near(h.share, 50, 'share', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.3, 2), y: u(0.1, 0.29), n: u(0.011, 0.016), S: u(0.0005, 0.02) }; let r; try { r = partlyFullSewer(v); } catch { continue; }
    let A = 0; const N = 4000; for (let i = 0; i < N; i += 1) { const t = ((i + 0.5) * r.a) / 2 / N; A += (v.D / 2) ** 2 * 2 * Math.sin(t) ** 2 * (r.a / 2 / N); } if (Math.abs(A / r.A - 1) > 1e-5) failures.push('area by strips');
  }
  for (const bad of [{ D: 1, y: 1.5, n: 0.013, S: 0.004 }]) { let threw = false; try { partlyFullSewer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
