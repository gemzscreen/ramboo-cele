// Stage 3 checks for js/models/leverJack.js.
import { leverJack } from '../../js/models/leverJack.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN, 300 and 30 mm, 50 and 600 mm: p = 424.4132, f = 300 N, P = 25 N; 40 strokes of 60 mm: 24 mm
  const h = leverJack({ W: 30, D: 300, d: 30, c: 50, L: 600, n: 40, s: 60 });
  near(h.p, 424.41318157838754, 'p', 1e-05); near(h.P, 25, 'P', 1e-05); near(h.up, 24, 'up', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(5, 100), D: u(150, 500), d: u(20, 60), c: u(30, 90), L: u(400, 900), n: u(5, 60), s: u(20, 90) }; let r; try { r = leverJack(v); } catch { continue; }
    near(((v.W * 1000) * r.up) / 1000, (r.P * v.n * v.s * v.L) / v.c / 1000, 'work in is work out'); near((r.p * Math.PI * v.d * v.d) / 4000, r.f, 'same pressure');
  }
  for (const bad of [{ W: 30, D: 300, d: 30, c: 700, L: 600, n: 40, s: 60 }]) { let threw = false; try { leverJack(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
