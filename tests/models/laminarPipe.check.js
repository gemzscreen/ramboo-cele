// Stage 3 checks for js/models/laminarPipe.js.
import { laminarPipe } from '../../js/models/laminarPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm, 8 L/s, 100, 200 m: V = 32/(0.01 pi)/1000 = 1.01859164; Re 1018.59164; f 0.06283185; 0.06283185(2000)(1.03752893)/19.62 = 6.6452; 118.920712
  const h = laminarPipe({ D: 100, Q: 8, nu: 100, L: 200 });
  near(h.V, 1.01859164, 'V', 2e-5); near(h.Re, 1018.59164, 'Re', 2e-5); near(h.hf, 6.6452, 'hf', 2e-5); near(h.D2, 118.920712, 'D2', 2e-5);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 200), Q: u(1, 10), nu: u(80, 400), L: u(50, 400) }; let r; try { r = laminarPipe(v); } catch { continue; }
    // Hagen-Poiseuille form, and flow through thin rings of the parabola.
    near((128 * v.nu * 1e-6 * v.L * (v.Q / 1000)) / (Math.PI * 9.81 * (v.D / 1000) ** 4), r.hf, 'Hagen-Poiseuille'); let q = 0; const R = v.D / 2000; for (let j = 0; j < 2000; j++) { const x = ((j + 0.5) * R) / 2000; q += (2 * Math.PI * x * r.vc * (1 - (x / R) ** 2) * R) / 2000; } near(1000 * q, v.Q, 'flow by rings', 1e-5);
    near(laminarPipe({ ...v, D: r.D2 }).hf, r.hf / 2, 'wider pipe');
  }
  for (const bad of [{ D: 100, Q: 800, nu: 1, L: 200 }]) { let threw = false; try { laminarPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
