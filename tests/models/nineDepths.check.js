// Stage 3 checks for js/models/nineDepths.js.
import { nineDepths } from '../../js/models/nineDepths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90(1 + 6 + 8)/9
  const h = nineDepths({ L: 10, B: 9, a: 1, b: 1.5, c: 2 });
  near(h.V, 150, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 80), B: u(5, 50), a: u(0.5, 3), b: u(0.5, 4), c: u(0.5, 5) }; let r; try { r = nineDepths(v); } catch { continue; }
    used++;
    { let s = 0; const N = 60; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = ((i + 0.5) / N) ** 2; const y = ((j + 0.5) / N) ** 2; s += v.c + (v.b - v.c) * (x + y) + (v.a - 2 * v.b + v.c) * x * y; } near(r.V, (v.L * v.B * s) / (N * N), 'parabolas through the nine depths', 2e-3); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 0, B: 24, a: 1.5, b: 2.4, c: 3 }]) { let threw = false; try { nineDepths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
