// Stage 3 checks for js/models/cranePad.js.
import { cranePad } from '../../js/models/cranePad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 160; 360/4 = 90; 3 - 1.5
  const h = cranePad({ P: 360, a: 1.5, t: 0.5, q: 40 });
  near(h.p, 160, 'p', 1e-05); near(h.c, 90, 'c', 1e-05); near(h.x, 1.5, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 900), a: u(1, 2), t: u(0.2, 1), q: u(20, 50) }; let r; try { r = cranePad(v); } catch { continue; }
    used++;
    near(v.P / (v.a + r.x) ** 2, v.q, 'pressure with the new gravel');
    near(Math.sqrt(r.p / r.c), (v.a + v.t) / v.a, 'sides');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 100, a: 2, t: 0.5, q: 50 }]) { let threw = false; try { cranePad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
