// Stage 3 checks for js/models/trapSeal.js.
import { trapSeal } from '../../js/models/trapSeal.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand, seal 50, full trap. Suction 30: the fixture side falls 30 and the drain side stays at the weir; at rest again both are 15 down, 35 left. Push 40: 20 up and 20 down.
  const h = trapSeal({ s: 30, H: 50, days: 0 }); near(h.xf, -30, 'xf'); near(h.xo, 0, 'xo'); near(h.left, 35, 'left'); const b = trapSeal({ s: -40, H: 50, days: 0 }); near(b.xo, -20, 'push'); near(b.left, 50, 'nothing lost');
  // Ten days dry, suction 10: 10 down on both sides, then 5 up and 5 down.
  const d = trapSeal({ s: 10, H: 50, days: 10 }); near(d.xo, -5, 'dry xo'); near(d.xf, -15, 'dry xf'); near(d.left, 40, 'dry left');
  for (let i = 0; i < runs; i++) {
    const v = { s: u(-150, 150), H: u(25, 100), days: u(0, 60) }; const r = trapSeal(v); if (!r.open) near(r.xo - r.xf, v.s, 'levels differ by the pressure'); if (r.xo > 1e-9) failures.push('water above the weir');
    if (r.open !== (Math.min(r.xf, r.xo) <= -v.H + 1e-9)) failures.push(`open is wrong at ${JSON.stringify(v)}`); if (r.left > v.H - r.a + 1e-9 || r.left < -1e-9) failures.push('seal out of range');
  }
  for (const bad of [{ s: 10, H: 0, days: 0 }]) { let threw = false; try { trapSeal(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
