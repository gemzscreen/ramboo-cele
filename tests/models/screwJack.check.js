// Stage 3 checks for js/models/screwJack.js.
import { screwJack } from '../../js/models/screwJack.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 kN, 10 mm, 500 mm, 25%: 500 000/(1000 pi x 0.25) = 636.6198 N
  const h = screwJack({ W: 50, p: 10, a: 500, n: 25 });
  near(h.F, 636.6197723675814, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(10, 100), p: u(5, 12), a: u(300, 800), n: u(15, 40) }; let r; try { r = screwJack(v); } catch { continue; }
    near((r.F * 2 * Math.PI * v.a * v.n) / 100, 1000 * v.W * v.p, 'work of one turn');
  }
  for (const bad of [{ W: 50, p: 10, a: 0, n: 25 }]) { let threw = false; try { screwJack(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
