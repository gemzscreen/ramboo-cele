// Stage 3 checks for js/models/beamFromLog.js.
import { beamFromLog } from '../../js/models/beamFromLog.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 mm and 10 MPa: 173.2051 by 244.9490; S = 27e6/(9 sqrt 3) = 1732051; 17.32051
  const h = beamFromLog({ D: 300, F: 10 });
  near(h.b, 173.20508075688775, 'b', 1e-05); near(h.d, 244.94897427831782, 'd', 1e-05); near(h.M, 17.320508075688775, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(150, 600), F: u(6, 20) }; let r; try { r = beamFromLog(v); } catch { continue; }
    for (const k of [0.97, 1.03]) { const b = r.b * k; if ((b * (v.D * v.D - b * b)) / 6 >= r.S) failures.push('not the strongest'); } near(Math.hypot(r.b, r.d), v.D, 'corners on the log');
  }
  for (const bad of [{ D: 0, F: 10 }]) { let threw = false; try { beamFromLog(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
