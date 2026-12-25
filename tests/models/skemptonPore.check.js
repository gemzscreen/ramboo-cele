// Stage 3 checks for js/models/skemptonPore.js.
import { skemptonPore } from '../../js/models/skemptonPore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8; 0.8(130); 230 - 104
  const h = skemptonPore({ s: 80, u: 64, t: 150, q: 100, A: 0.5 });
  near(h.B, 0.8, 'B', 1e-05); near(h.w, 104, 'w', 1e-05); near(h.e, 126, 'e', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { s: u(50, 100), u: u(10, 50), t: u(50, 400), q: u(20, 400), A: u(0.1, 1) }; let r; try { r = skemptonPore(v); } catch { continue; }
    used++;
    near(v.t + v.s + v.q - r.w - r.e, v.q, 'deviator stress in effective stresses');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ s: 50, u: 60, t: 200, q: 180, A: 0.6 }]) { let threw = false; try { skemptonPore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
