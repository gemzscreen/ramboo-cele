// Stage 3 checks for js/models/slicedTent.js.
import { slicedTent } from '../../js/models/slicedTent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8(0.75)(8)/3 = 16
  const h = slicedTent({ r: 2, k: 0.75 });
  near(h.V, 16, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { r: u(1, 8), k: u(0.2, 2) }; let r; try { r = slicedTent(v); } catch { continue; }
    used++;
    { let V = 0; const N = 400; for (let j = 0; j < N; j++) { const x = v.r * (-1 + (2 * (j + 0.5)) / N); const w = 2 * Math.sqrt(v.r * v.r - x * x); V += ((w * v.k * w) / 2) * ((2 * v.r) / N); } near(r.V, V, 'sum of the cuts', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ r: 0, k: 1 }]) { let threw = false; try { slicedTent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
