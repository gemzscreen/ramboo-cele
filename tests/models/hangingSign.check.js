// Stage 3 checks for js/models/hangingSign.js.
import { hangingSign } from '../../js/models/hangingSign.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: d = 2; I = 0.48 + 4; 2 pi root(4.48/19.62) = 6.283185(0.4778477)
  const h = hangingSign({ h: 2.4, c: 0.8 });
  near(h.d, 2, 'd', 1e-05); near(h.I, 4.48, 'I', 1e-05); near(h.T, 3.002406, 'T', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { h: u(0.3, 5), c: u(0.05, 2) }; let r; try { r = hangingSign(v); } catch { continue; }
    used++;
    { let I = 0; const N = 400; for (let j = 0; j < N; j++) { const y = v.c + (v.h * (j + 0.5)) / N; I += (y * y) / N; } near(r.I, I, 'sum of strips', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ h: 0, c: 1 }]) { let threw = false; try { hangingSign(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
