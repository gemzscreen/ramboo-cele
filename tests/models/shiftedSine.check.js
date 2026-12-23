// Stage 3 checks for js/models/shiftedSine.js.
import { shiftedSine } from '../../js/models/shiftedSine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20, 1, 4, 2: 80/(9 + 16) = 3.2
  const h = shiftedSine({ A: 20, a: 1, b: 4, s: 2 });
  near(h.Y, 3.2, 'Y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(2, 40), a: u(0.5, 3), b: u(1, 8), s: u(1, 4) }; let r; try { r = shiftedSine(v); } catch { continue; }
    let y = 0; const T = 30 / (v.s + v.a); const N = 40000; for (let j = 0; j < N; j++) { const t = ((j + 0.5) * T) / N; y += (v.A * Math.exp(-(v.s + v.a) * t) * Math.sin(v.b * t) * T) / N; } if (Math.abs(y - r.Y) > 1e-4 * v.A) failures.push(`integral ${y} vs ${r.Y}`);
  }
  for (const bad of [{ A: 20, a: 1, b: 0, s: 2 }]) { let threw = false; try { shiftedSine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
