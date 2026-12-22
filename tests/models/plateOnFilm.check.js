// Stage 3 checks for js/models/plateOnFilm.js.
import { plateOnFilm } from '../../js/models/plateOnFilm.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { b: 0.2 + rng(), W: 50 + rng() * 400, theta: 5 + rng() * 60, t: 0.3 + rng() * 3, mu: 0.05 + rng() };
    const r = plateOnFilm(v);
    // Force balance on the plate, and energy: potential energy lost per second equals the viscous power.
    const drag = ((v.mu * r.V) / (v.t / 1000)) * v.b * v.b;
    if (!near(drag, v.W * Math.sin((v.theta * Math.PI) / 180))) fail('drag does not balance the weight component', v);
    const drop = r.V * Math.sin((v.theta * Math.PI) / 180);
    if (!near(r.power, v.W * drop)) fail('power is not the potential energy lost per second', v);
  }
  // Hand-solved: 68.4040 N; 273.616 Pa; 1.36808 m/s; 93.5822 W.
  refCheck(plateOnFilm({ b: 0.5, W: 200, theta: 20, t: 1, mu: 0.2 }), { drive: 68.404, tau: 273.616, V: 1.36808, power: 93.582 }, failures);
  rejects(plateOnFilm, [{ b: 0, W: 200, theta: 20, t: 1, mu: 0.2 }, { b: 0.5, W: 200, theta: 90, t: 1, mu: 0.2 }], failures);
  return failures;
}
