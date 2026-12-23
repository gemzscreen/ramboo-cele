// Stage 3 checks for js/models/gateQueue.js.
import { gateQueue } from '../../js/models/gateQueue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 and 400 an hour: rho 0.75; Wq = 0.75(3600)/100 = 27 s; Lq = 2.25.
  const h = gateQueue({ lam: 300, mu: 400 }); near(h.Wq, 27, 'Wq'); near(h.Lq, 2.25, 'Lq');
  for (let i = 0; i < runs; i++) { const v = { mu: u(200, 900) }; v.lam = v.mu * u(0.2, 0.9); const r = gateQueue(v); let L = 0; let Lq = 0; let p = 1 - r.rho; for (let n = 0; n < 400; n++) { L += n * p; Lq += Math.max(0, n - 1) * p; p *= r.rho; } near(r.L, L, 'sum of states'); near((r.Wq * v.lam) / 3600, Lq, 'Little for the line'); near(r.W - r.Wq, r.service, 'service time'); }
  for (const bad of [{ lam: 400, mu: 400 }]) { let threw = false; try { gateQueue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
