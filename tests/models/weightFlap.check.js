// Stage 3 checks for js/models/weightFlap.js.
import { weightFlap } from '../../js/models/weightFlap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 1.5 m, 60 degrees, 1.2 m, 50 kN: 10.5948/0.866025 = 12.2338; 2 - 0.461880 = 1.538120; 18.8171; 37.6341; (25 - 18.8171)/2 = 3.09147
  const h = weightFlap({ L: 2, b: 1.5, t: 60, y: 1.2, G: 50 });
  near(h.F, 12.233821264020497, 'F', 1e-05); near(h.W, 37.63416505608198, 'W', 1e-05); near(h.S, 3.0914587359795043, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1.5, 4), b: u(0.8, 3), t: u(45, 75), y: u(0.4, 1), G: u(5, 100) }; let r; try { r = weightFlap(v); } catch { continue; }
    let M = 0; const l = v.y / Math.sin((v.t * Math.PI) / 180); const n = 1000; for (let i = 0; i < n; i++) { const e = ((i + 0.5) * l) / n; M += 9.81 * v.b * (v.y - e * Math.sin((v.t * Math.PI) / 180)) * (l / n) * (v.L - e); } near(M, r.M, 'moment by strips', 1e-5); near(weightFlap({ ...v, G: r.W }).S + 1, 1, 'least weight leaves no force on the seat');
  }
  for (const bad of [{ L: 2, b: 1.5, t: 60, y: 1.9, G: 50 }]) { let threw = false; try { weightFlap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
