// Stage 3 checks for js/models/twoShares.js.
import { twoShares } from '../../js/models/twoShares.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.1/root(0.1275 x 0.02)
  const h = twoShares({ n: 100, a: 20, m: 100, b: 10 });
  near(h.z, 1.9802950859533488, 'z', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { n: u(50, 100), a: u(20, 40), m: u(200, 400), b: u(1, 20) }; let r; try { r = twoShares(v); } catch { continue; }
    used++;
    { const [c, d] = [v.n - v.a, v.m - v.b]; near(r.z * r.z, ((v.n + v.m) * (v.a * d - v.b * c) ** 2) / (v.n * v.m * (v.a + v.b) * (c + d)), 'chi-square of the two by two table'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ n: 100, a: 10, m: 100, b: 20 }]) { let threw = false; try { twoShares(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
