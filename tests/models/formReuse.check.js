// Stage 3 checks for js/models/formReuse.js.
import { formReuse } from '../../js/models/formReuse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 pesos, 6%, 8 uses, 1.2 h at 110: 150 + 63 + 132 = 345
  const h = formReuse({ P: 1200, p: 6, n: 8, h: 1.2, w: 110 });
  near(h.C, 345, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(700, 2000), p: u(3, 12), n: u(3, 12), h: u(0.6, 2), w: u(80, 160) }; let r; try { r = formReuse(v); } catch { continue; }
    near(v.n * r.C, v.P + (v.n - 1) * (v.p / 100) * v.P + v.n * v.h * v.w, 'all uses together');
  }
  for (const bad of [{ P: 1200, p: 6, n: 0, h: 1.2, w: 110 }]) { let threw = false; try { formReuse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
