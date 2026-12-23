// Stage 3 checks for js/models/webOfBeam.js.
import { webOfBeam } from '../../js/models/webOfBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 450 x 10, k 30, N 100: 0.6(248)(4500) = 669.6 kN; 2.48(175) = 434; 2.48(250) = 620
  const h = webOfBeam({ d: 450, tw: 10, k: 30, N: 100 });
  near(h.V, 669.6, 'V', 1e-05); near(h.end, 434, 'end', 1e-05); near(h.inner, 620, 'inner', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(300, 600), tw: u(9, 16), k: u(20, 45), N: u(75, 250) }; let r; try { r = webOfBeam(v); } catch { continue; }
    near(r.inner - r.end, 0.248 * v.tw * 2.5 * v.k, 'spread on the second side'); near(r.V / r.end, (0.6 * v.d) / (2.5 * v.k + v.N), 'ratio');
  }
  for (const bad of [{ d: 900, tw: 8, k: 30, N: 100 }]) { let threw = false; try { webOfBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
