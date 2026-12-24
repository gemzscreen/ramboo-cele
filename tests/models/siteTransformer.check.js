// Stage 3 checks for js/models/siteTransformer.js.
import { siteTransformer } from '../../js/models/siteTransformer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 19.2 kW, 0.8, 240 V: 100 A; 96%, 2400 V: 20 000/1920 = 10.41667 A
  const h = siteTransformer({ P: 19.2, c: 0.8, V1: 2400, V2: 240, n: 96 });
  near(h.I2, 100, 'I2', 1e-05); near(h.I1, 10.416666666666666, 'I1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 60), c: u(0.75, 0.95), V1: u(2000, 8000), V2: 230, n: u(94, 98) }; let r; try { r = siteTransformer(v); } catch { continue; }
    near((r.I1 * v.V1 * v.n) / 100, r.I2 * v.V2, 'power on both sides');
  }
  for (const bad of [{ P: 19.2, c: 1.2, V1: 2400, V2: 240, n: 96 }]) { let threw = false; try { siteTransformer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
