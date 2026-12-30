// Stage 3 checks for js/models/shorterSample.js.
import { shorterSample } from '../../js/models/shorterSample.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 70 mm, 140 mm, 10 mm, 8 cm3, 1300 N, 150 kPa: 38.4845; 538.783; 530.783/13 = 40.8295; 318.398; asin(318.398/618.398) = 30.987
  const h = shorterSample({ D: 70, H: 140, e: 10, V: 8, W: 1300, s3: 150 });
  near(h.A, 40.829472314665345, 'A', 1e-05); near(h.q, 318.39745318801465, 'q', 1e-05); near(h.f, 30.98910714764921, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(38, 100), H: u(76, 200), e: u(2, 20), V: u(1, 10), W: u(300, 3000), s3: u(50, 300) }; let r; try { r = shorterSample(v); } catch { continue; }
    near(r.A * ((v.H - v.e) / 10) + v.V, r.V0, 'volume'); near(v.s3 * Math.tan(((45 + r.f / 2) * Math.PI) / 180) ** 2, v.s3 + r.q, 'ratio at failure');
  }
  for (const bad of [{ D: 70, H: 140, e: 150, V: 8, W: 1300, s3: 150 }]) { let threw = false; try { shorterSample(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
