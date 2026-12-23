// Stage 3 checks for js/models/claySettleTime.js.
import { claySettleTime } from '../../js/models/claySettleTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 2, 200 mm, 1 year, 80 mm: Tv 2/9; U = sqrt(0.28294212) = 0.5319230; 0.848(9)/2 = 3.816; 0.12566371(4.5)
  const h = claySettleTime({ H: 6, cv: 2, Sc: 200, t: 1, s: 80 });
  near(h.U, 53.1923, 'U', 1e-05); near(h.St, 106.3846, 'St', 1e-05); near(h.t90, 3.816, 't90', 1e-05); near(h.ts, 0.56548668, 'ts', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 12), cv: u(0.8, 5), Sc: u(80, 400), t: u(0.3, 2), s: u(20, 48) }; let r; try { r = claySettleTime(v); } catch { continue; }
    // Terzaghi's series at the time t.
    let S = 0; for (let m = 0; m < 60; m++) { const M = (Math.PI * (2 * m + 1)) / 2; S += (2 / (M * M)) * Math.exp(-M * M * r.Tv); } near(100 * (1 - S), r.U, 'series', 6e-3); let q = 0; const T9 = (v.cv * r.t90) / r.d ** 2; for (let m = 0; m < 20; m++) { const M = (Math.PI * (2 * m + 1)) / 2; q += (2 / (M * M)) * Math.exp(-M * M * T9); } near(q, 0.1, '90%', 2e-3);
  }
  for (const bad of [{ H: 6, cv: 2, Sc: 200, t: 5, s: 80 }]) { let threw = false; try { claySettleTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
