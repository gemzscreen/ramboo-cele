// Stage 3 checks for js/models/stopInTime.js.
import { stopInTime } from '../../js/models/stopInTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 72 km/h, 2 s, 0.5, level, 60 m: 40; 400/9.81 = 40.774720; hit: sqrt(400 - 9.81(20)) = 14.275854 m/s = 51.393074; 3.6(sqrt(96.2361 + 588.6) - 9.81) = 58.893
  const h = stopInTime({ V: 72, t: 2, f: 0.5, G: 0, X: 60 });
  near(h.react, 40, 'react', 1e-5); near(h.brake, 40.77472, 'brake', 1e-5); near(h.hit, 51.393074, 'hit', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(20, 100), t: u(0.7, 3), f: u(0.3, 0.8), G: u(-6, 6), X: u(10, 250) }; let r; try { r = stopInTime(v); } catch { continue; }
    near(stopInTime({ ...v, V: r.safe }).stop, v.X, 'safe speed stops at the obstacle'); let speed = v.V / 3.6; let x = speed * v.t; const dt = 1e-3; while (speed > 0) { const q = speed - 9.81 * (v.f + v.G / 100) * dt; x += ((speed + Math.max(0, q)) / 2) * dt; speed = q; } near(x, r.stop, 'small steps of time', 1e-3);
  }
  for (const bad of [{ V: 72, t: 2, f: 0.05, G: -6, X: 60 }]) { let threw = false; try { stopInTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
