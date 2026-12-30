// Stage 3 checks for js/models/earlyBonus.js.
import { earlyBonus } from '../../js/models/earlyBonus.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 22, 8: gains 28, 20, 12, 4: 4 days, 64
  const h = earlyBonus({ B: 50, c: 22, g: 8 });
  near(h.n, 4, 'n', 1e-05); near(h.G, 64, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(40, 120), c: u(5, 39), g: u(3, 20) }; let r; try { r = earlyBonus(v); } catch { continue; }
    let m = 0; let s = 0; for (let i = 0; i < 200; i++) { s += v.B - v.c - i * v.g; m = Math.max(m, s); } near(m, r.G, 'day by day');
  }
  for (const bad of [{ B: 50, c: 52, g: 8 }]) { let threw = false; try { earlyBonus(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
