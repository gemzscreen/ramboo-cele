// Stage 3 checks for js/models/rentOrOwn.js.
import { rentOrOwn } from '../../js/models/rentOrOwn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 and 400 thousand, 5 years, 10 percent, 5 and 12: crf 0.26379748; 422.07597 + 40 = 462.07597; 66.010853
  const h = rentOrOwn({ P: 2000, S: 400, n: 5, i: 10, own: 5, rent: 12 });
  near(h.year, 462.07597, 'year', 1e-05); near(h.d, 66.010853, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(800, 5000), S: u(50, 700), n: Math.round(u(4, 10)), i: u(6, 16), own: u(2, 8), rent: u(9, 25) }; let r; try { r = rentOrOwn(v); } catch { continue; }
    let pw = v.P - v.S / (1 + v.i / 100) ** v.n; for (let y = 1; y <= v.n; y++) pw += (r.d * (v.own - v.rent)) / (1 + v.i / 100) ** y; near(pw + 1, 1, 'present worth of owning less renting', 1e-6);
  }
  for (const bad of [{ P: 2000, S: 400, n: 5, i: 10, own: 12, rent: 12 }]) { let threw = false; try { rentOrOwn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
