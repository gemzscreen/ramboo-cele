// Stage 3 checks for js/models/clayCore.js.
import { clayCore } from '../../js/models/clayCore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.432(75)/3 = 10.8; 2.16; 3(2.16)
  const h = clayCore({ H: 10, h: 5, w: 3, k: 1, L: 200, q: 1 });
  near(h.Q, 10.8, 'Q', 1e-05); near(h.W, 2.16, 'W', 1e-05); near(h.x, 6.48, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { H: u(6, 30), h: u(0.5, 5), w: u(1, 10), k: u(0.1, 10), L: u(50, 800), q: u(1, 30) }; let r; try { r = clayCore(v); } catch { continue; }
    used++;
    { let s = 0; const N = 200; const y = (x) => Math.sqrt(v.H * v.H - ((v.H * v.H - v.h * v.h) * x) / v.w); const x = 0.4 * v.w; const d = v.w * 1e-4; s = (y(x - d) - y(x + d)) / (2 * d); near(v.k * 1e-8 * s * y(x) * 86400 * 1000, r.Q, 'Darcy at a section of the core', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ H: 1, h: 2, w: 4, k: 2, L: 250, q: 5 }]) { let threw = false; try { clayCore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
