// Stage 3 checks for js/models/greenWave.js.
import { greenWave } from '../../js/models/greenWave.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 m, 48 km/h, 80 s, 35 s, offset 20: T 30; 10 late; band 25; 71.428571 percent
  const h = greenWave({ D: 400, V: 48, C: 80, g: 35, o: 20 });
  near(h.T, 30, 'T', 1e-05); near(h.band, 25, 'band', 1e-05); near(h.share, 71.4285714, 'share', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 800), V: u(30, 70), C: u(50, 120), g: u(20, 45), o: u(0, 119) }; let r; try { r = greenWave(v); } catch { continue; }
    let n = 0; const N = 20000; for (let j = 0; j < N; j++) { const s = ((j + 0.5) * v.g) / N; if ((((s + r.T - v.o) % v.C) + v.C) % v.C < v.g) n++; } if (Math.abs((100 * n) / N - r.share) > 0.02) failures.push('car by car'); near(greenWave({ ...v, o: r.best }).share, 100, 'best offset', 1e-6);
  }
  for (const bad of [{ D: 400, V: 48, C: 80, g: 90, o: 20 }]) { let threw = false; try { greenWave(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
