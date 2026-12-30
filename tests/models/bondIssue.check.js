// Stage 3 checks for js/models/bondIssue.js.
import { bondIssue } from '../../js/models/bondIssue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 million, 8%, 5%, 10 years: 8 + 7.95046
  const h = bondIssue({ F: 100, r: 8, i: 5, n: 10 });
  near(h.I, 8, 'I', 1e-05); near(h.D, 7.950457496545662, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(20, 300), r: u(5, 12), i: u(2, 8), n: 1 + Math.floor(u(5, 20)) }; let r; try { r = bondIssue(v); } catch { continue; }
    let S = 0; for (let k = 0; k < v.n; k++) S = S * (1 + v.i / 100) + r.D; near(S, v.F, 'the fund redeems the bonds');
  }
  for (const bad of [{ F: 100, r: 8, i: 0, n: 10 }]) { let threw = false; try { bondIssue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
