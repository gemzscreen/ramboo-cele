// Stage 3 checks for js/models/waveBend.js.
import { waveBend } from '../../js/models/waveBend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees, 16 to 4 m: 0.5 x 0.5 = 0.25: 14.4775
  const h = waveBend({ q: 30, h1: 16, h2: 4 });
  near(h.s, 0.25, 's', 1e-05); near(h.t, 14.477512185929925, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(10, 75), h1: u(6, 20), h2: u(1, 5) }; let r; try { r = waveBend(v); } catch { continue; }
    near(Math.sin((r.t * Math.PI) / 180) / r.c2, Math.sin((v.q * Math.PI) / 180) / r.c1, 'same speed along the step');
  }
  for (const bad of [{ q: 30, h1: 4, h2: 16 }]) { let threw = false; try { waveBend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
