// Stage 3 checks for js/models/haulInTime.js.
import { haulInTime } from '../../js/models/haulInTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 25 kg, 30 deg, 0.2, 1.5 m, after 1 s: a 2.514826, x 1.257413; landing at sqrt(3/2.514826) = 1.0922113 s; s 0.5711929
  const h = haulInTime({ m1: 20, m2: 25, th: 30, mu: 0.2, h: 1.5, t: 1 });
  near(h.a, 2.514826, 'a', 2e-6); near(h.x, 1.257413, 'x', 2e-6); near(h.tL, 1.0922113, 'tL', 2e-6); near(h.s, 0.5711929, 's', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(5, 40), m2: u(5, 60), th: u(10, 50), mu: u(0, 0.5), h: u(0.5, 3), t: u(0, 3) }; let r; try { r = haulInTime(v); } catch { continue; }
    // Newton's law block by block, and the place from the speed in small steps.
    const q = (v.th * Math.PI) / 180; const dir = r.state === 'up' ? 1 : -1;
    if (r.state === 'rest') { const need = v.m2 * 9.81 - v.m1 * 9.81 * Math.sin(q); if (Math.abs(need) > v.mu * v.m1 * 9.81 * Math.cos(q) + 1e-9) failures.push('friction cannot hold'); continue; }
    near(dir * (r.T - v.m1 * 9.81 * Math.sin(q)) - v.mu * v.m1 * 9.81 * Math.cos(q), v.m1 * r.a, 'block on the incline'); near(dir * (v.m2 * 9.81 - r.T), v.m2 * r.a, 'hanging block');
    let x = 0; const N = 4000; for (let j = 0; j < N; j++) x += (haulInTime({ ...v, t: ((j + 0.5) * v.t) / N }).u * v.t) / N; near(Math.abs(r.x), x, 'place from speed', 1e-4);
  }
  for (const bad of [{ m1: 20, m2: 25, th: 30, mu: 0.2, h: 0, t: 1 }]) { let threw = false; try { haulInTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
