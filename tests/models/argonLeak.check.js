// Stage 3 checks for js/models/argonLeak.js.
import { argonLeak } from '../../js/models/argonLeak.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500(0.06933474)
  const h = argonLeak({ V: 6, Q: 12 });
  near(h.t, 34.66737, 't', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { V: u(1, 30), Q: u(5, 50) }; let r; try { r = argonLeak(v); } catch { continue; }
    used++;
    { let c = 20.9; const N = 2000; const dt = r.t / N; for (let j = 0; j < N; j++) c -= (c * v.Q * dt) / (1000 * v.V); near(c, 19.5, 'small steps', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ V: 5, Q: 0 }]) { let threw = false; try { argonLeak(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
