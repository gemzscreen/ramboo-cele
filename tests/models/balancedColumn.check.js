// Stage 3 checks for js/models/balancedColumn.js.
import { balancedColumn } from '../../js/models/balancedColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 x 400, 65, 1200 mm², 28 MPa: c = 600(335)/1015 = 198.029557; a 168.325123; fs 403.059701; Cc 1602.45517; Cs 455.111642; T 498; Pn 1559.56681
  const h = balancedColumn({ b: 400, h: 400, dp: 65, As: 1200, fc: 28 });
  near(h.c, 198.029557, 'c', 1e-05); near(h.fs, 403.059701, 'fs', 1e-05); near(h.Pn, 1559.56681, 'Pn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 600), h: u(350, 700), dp: u(60, 80), As: u(800, 3000), fc: u(21, 28) }; let r; try { r = balancedColumn(v); } catch { continue; }
    near((0.003 * (r.d - r.c)) / r.c, 415 / 200000, 'steel just yields'); near(r.Cc * (r.d - r.a / 2) + r.Cs * (r.d - v.dp), 1000 * r.Mn + r.Pn * (r.d - v.h / 2), 'moments about the tension steel');
  }
  for (const bad of [{ b: 400, h: 400, dp: 120, As: 1200, fc: 28 }]) { let threw = false; try { balancedColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
