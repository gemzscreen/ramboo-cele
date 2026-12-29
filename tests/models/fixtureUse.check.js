// Stage 3 checks for js/models/fixtureUse.js.
import { fixtureUse } from '../../js/models/fixtureUse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 10 faucets, 30 s every 5 min: p = 0.1; P(0..4) = 0.348678 + 0.387420 + 0.193710 + 0.057396 = 0.987205 up to 3, 0.998365 up to 4: design 4
  const h = fixtureUse({ n: 10, d: 30, T: 5, t: 0 }); near(h.p, 0.1, 'p'); near(h.m, 4, 'm'); near(h.design, 0.8, 'design');
  for (let i = 0; i < Math.min(runs, 40); i++) {
    const v = { n: 1 + Math.floor(60 * rng()), d: u(5, 40), T: u(1, 15), t: 0 }; const r = fixtureUse(v); let sum = 0; let over = 0; const N = 3000; for (let k = 0; k < N; k++) { const c = r.count(k * 0.0917 * v.T); sum += c; if (c > r.m) over += 1; }
    near(sum / N, v.n * r.p, 'average', 0.12 + 0.12 * v.n * r.p); if (over / N > 0.03) failures.push(`above the design ${over / N} of the time at ${JSON.stringify(v)}`);
  }
  for (const bad of [{ n: 0, d: 30, T: 5, t: 0 }]) { let threw = false; try { fixtureUse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
