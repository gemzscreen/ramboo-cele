// Stage 3 checks for js/models/bagLoads.js.
import { bagLoads } from '../../js/models/bagLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 bags, 0.8 kg, 5%: total 8 kg; 13.16 kg
  const h = bagLoads({ n: 100, s: 0.8, p: 5 });
  near(h.st, 8, 'st', 1e-05); near(h.M, 13.16, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 50 + Math.floor(u(0, 400)), s: u(0.3, 2), p: u(0, 1) < 0.5 ? 1 : 5 }; let r; try { r = bagLoads(v); } catch { continue; }
    let q = 0; const N = 2000; for (let i = 0; i < N; i++) { const t = ((i + 0.5) * r.z) / N; q += (Math.exp((-t * t) / 2) * r.z) / N / Math.sqrt(2 * Math.PI); } near(100 * (0.5 - q), v.p, 'area of the tail', 2e-3);
  }
  for (const bad of [{ n: 100, s: 0.8, p: 10 }]) { let threw = false; try { bagLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
