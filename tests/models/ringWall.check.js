// Stage 3 checks for js/models/ringWall.js.
import { ringWall } from '../../js/models/ringWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 10 m of water, K 0.5, 0.4 by 1.2 m, 30 kN/m: 75 + 28.8; 0.5(98.1 + 10.8) = 54.45; 54.45(1.2)(10); 1.6(653 400)/373.5
  const h = ringWall({ D: 20, H: 10, gl: 9.81, gs: 18, K: 0.5, b: 0.4, h: 1.2, w: 30, fy: 415 });
  near(h.q, 103.8, 'q', 1e-05); near(h.T, 653.4, 'T', 1e-05); near(h.As, 2799.0361445783133, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(8, 40), H: u(5, 14), gl: u(7, 10), gs: u(16, 20), K: u(0.3, 0.6), b: u(0.3, 0.6), h: u(0.8, 1.6), w: u(10, 60), fy: u(275, 420) }; let r; try { r = ringWall(v); } catch { continue; }
    let F = 0; for (let i = 0; i < 400; i++) { const a = ((i + 0.5) * Math.PI) / 400; F += r.p * v.h * (v.D / 2) * Math.sin(a) * (Math.PI / 400); } near(F, 2 * r.T, 'push on half a ring', 1e-4); near((r.As * 0.9 * v.fy) / 1.6e3, r.T, 'steel');
  }
  for (const bad of [{ D: 20, H: 10, gl: 9.81, gs: 18, K: 0.5, b: 0, h: 1.2, w: 30, fy: 415 }]) { let threw = false; try { ringWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
