// Stage 3 checks for js/models/elasticShortening.js.
import { elasticShortening } from '../../js/models/elasticShortening.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, e = 200, Aps = 800, fpi = 1300, Mg = 54, n = 7, later = 160: A = 180000, I = 5.4e9, Pi = 1040 kN;
  // 5.777778 + 7.703704 - 2.0 = 11.481481 MPa; ES = 80.370370; fse = 1059.629630; loss = 18.490028%.
  const k = elasticShortening({ b: 300, h: 600, e: 200, Aps: 800, fpi: 1300, Mg: 54, n: 7, later: 160 });
  near(k.fcs, 11.481481, 'fcs'); near(k.ES, 80.37037, 'ES'); near(k.fse, 1059.62963, 'fse'); near(k.loss, 18.490028, 'loss');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 400), h: u(500, 800), Aps: u(500, 1200), fpi: u(1100, 1400), Mg: u(20, 90), n: u(6, 8), later: u(100, 220) }; v.e = v.h * u(0.2, 0.38); const r = elasticShortening(v);
    // Fibre stresses from P/A, Pe/S and M/S, read at the level of the tendon.
    const S = (v.b * v.h ** 2) / 6; const P = v.Aps * v.fpi; const net = P * v.e - v.Mg * 1e6; const top = P / (v.b * v.h) - net / S; const bot = P / (v.b * v.h) + net / S;
    near(r.fcs, (top + bot) / 2 + ((bot - top) * v.e) / v.h, 'fcs'); near(r.fse + (r.loss * v.fpi) / 100, v.fpi, 'sum'); near(r.ES / v.n, r.fcs, 'strain match');
  }
  for (const bad of [{ b: 300, h: 600, e: 300, Aps: 800, fpi: 1300, Mg: 54, n: 7, later: 160 }, { b: 300, h: 600, e: 200, Aps: 0, fpi: 1300, Mg: 54, n: 7, later: 160 }]) { let threw = false; try { elasticShortening(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
