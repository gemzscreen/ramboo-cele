// Stage 3 checks for js/models/columnBasePlate.js.
import { columnBasePlate } from '../../js/models/columnBasePlate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 kN, d = bf = 250, plate 400 x 400, f'c 21: A1 = 1.2e6/11.6025 = 103426.0; fp 7.5; m = 81.25, n = 100; t = 100 sqrt(15/223.2) = 25.9238.
  const h = columnBasePlate({ Pu: 1200, d: 250, bf: 250, N: 400, B: 400, fc: 21 });
  near(h.A1, 103426.0, 'A1'); near(h.l, 100, 'l'); near(h.t, 25.9238, 't', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Pu: u(500, 2000), d: u(180, 320), bf: u(180, 320), N: u(350, 550), B: u(350, 550), fc: u(21, 35), Fy: u(240, 350) }; const r = columnBasePlate(v);
    near((r.fp * r.l * r.l) / 2, (0.9 * v.Fy * r.t * r.t) / 4, 'strip moment and plastic strength'); near(0.65 * 0.85 * v.fc * r.A1, v.Pu * 1000, 'bearing');
  }
  for (const bad of [{ Pu: 1200, d: 250, bf: 250, N: 200, B: 400, fc: 21 }]) { let threw = false; try { columnBasePlate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
