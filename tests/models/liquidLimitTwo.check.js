// Stage 3 checks for js/models/liquidLimitTwo.js.
import { liquidLimitTwo } from '../../js/models/liquidLimitTwo.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 54% at 17 and 43% at 34, PL 24: If = 11/0.30103 = 36.5412090; LL = 54 - 36.541209(0.16749109) = 47.8796732; PI 23.8796732; It 0.65349981
  const h = liquidLimitTwo({ N1: 17, w1: 54, N2: 34, w2: 43, PL: 24 });
  near(h.If, 36.541209, 'If', 1e-05); near(h.PI, 23.8796732, 'PI', 1e-05); near(h.It, 0.65349981, 'It', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N1: u(12, 24), w1: u(45, 65), N2: u(26, 42), w2: u(33, 50), PL: u(15, 30) }; let r; try { r = liquidLimitTwo(v); } catch { continue; }
    // Straight line through the two trials, read at 25 blows.
    const t = Math.log(25 / v.N1) / Math.log(v.N2 / v.N1); near(v.w1 + t * (v.w2 - v.w1), r.LL, 'line at 25 blows'); near(r.LL - r.If * r.It, v.PL, 'toughness');
  }
  for (const bad of [{ N1: 34, w1: 54, N2: 17, w2: 43, PL: 24 }]) { let threw = false; try { liquidLimitTwo(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
