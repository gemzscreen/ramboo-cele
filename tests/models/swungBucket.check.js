// Stage 3 checks for js/models/swungBucket.js.
import { swungBucket } from '../../js/models/swungBucket.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: root of 9.81 x 30/pi; 39.47842(0.22) = 8.685252 plus and minus 1.962
  const h = swungBucket({ a: 1, h: 0.2, n: 60 });
  near(h.m, 29.90931, 'm', 1e-05); near(h.p, 10.647252, 'p', 1e-05); near(h.q, 6.723252, 'q', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.3, 2), h: u(0.05, 0.5), n: u(30, 120) }; let r; try { r = swungBucket(v); } catch { continue; }
    used++;
    { let p = 0; let q = 0; const N = 300; for (let j = 0; j < N; j++) { const x = v.a + (v.h * (j + 0.5)) / N; p += ((r.w * r.w * x + 9.81) * v.h) / N; q += ((r.w * r.w * x - 9.81) * v.h) / N; } near(r.p, p, 'sum of layers at the bottom'); near(r.q, q, 'sum of layers at the top'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ a: 0, h: 0.2, n: 60 }]) { let threw = false; try { swungBucket(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
