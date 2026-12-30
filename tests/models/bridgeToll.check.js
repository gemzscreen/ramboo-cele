// Stage 3 checks for js/models/bridgeToll.js.
import { bridgeToll } from '../../js/models/bridgeToll.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800, 10, 20 years, 8%, 8000: 81.4818; 91.4818/2.92 = 31.3294
  const h = bridgeToll({ C: 800, U: 10, n: 20, i: 8, V: 8000 });
  near(h.A, 81.48176705852046, 'A', 1e-05); near(h.T, 31.329372280315226, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(100, 3000), U: u(1, 50), n: 5 + Math.floor(26 * rng()), i: u(4, 14), V: u(1000, 30000) }; let r; try { r = bridgeToll(v); } catch { continue; }
    let b = v.C; for (let j = 0; j < v.n; j++) b = b * (1 + v.i / 100) - ((r.T * 365 * v.V) / 1e6 - v.U); near(b + 1, 1, 'debt at the end', 1e-6 * v.C);
  }
  for (const bad of [{ C: 800, U: 10, n: 20, i: 0, V: 8000 }]) { let threw = false; try { bridgeToll(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
