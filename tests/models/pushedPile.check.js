// Stage 3 checks for js/models/pushedPile.js.
import { shortPile } from '../../js/models/shortPile.js';
import { pushedPile } from '../../js/models/pushedPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees, 0.5 m, 3 m, 1.5 m, 16: 72 kN; push 18: f^2 = 0.5; 18(1.5 + 0.4714045); safety 4
  const h = pushedPile({ D: 0.5, L: 3, e: 1.5, g: 16, q: 30, P: 18 });
  near(h.H, 72, 'H', 1e-05); near(h.FS, 4, 'FS', 1e-05); near(h.f, 0.7071067811865476, 'f', 1e-05); near(h.M, 35.485281374238575, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.3, 1), L: u(2, 5), e: u(0.5, 4), g: u(15, 19), q: u(28, 40), P: u(1, 5) }; let r; try { r = pushedPile(v); } catch { continue; }
    near(shortPile(v).H, r.H, 'other solver'); near(pushedPile({ ...v, P: r.H }).M, shortPile(v).M, 'moment at failure'); near(pushedPile({ ...v, L: r.Ln }).FS, 3, 'depth for 3');
  }
  for (const bad of [{ D: 0, L: 3, e: 1.5, g: 16, q: 30, P: 18 }]) { let threw = false; try { pushedPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
