// Stage 3 checks for js/models/chainWinch.js.
import { chainWinch } from '../../js/models/chainWinch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m, 4 kg/m, 150 kg, 40 m: 9.81(6000 + 6400) = 121644 J
  const h = chainWinch({ L: 60, w: 4, m: 150, h: 40 });
  near(h.W, 121.644, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(60, 120), w: u(2, 12), m: u(50, 500), h: u(15, 55) }; let r; try { r = chainWinch(v); } catch { continue; }
    let s = 0; for (let i = 0; i < 1000; i++) s += (9.81 * (v.m + v.w * (v.L - ((i + 0.5) * v.h) / 1000)) * v.h) / 1000; near(s / 1000, r.W, 'sum of small lifts');
  }
  for (const bad of [{ L: 40, w: 4, m: 150, h: 60 }]) { let threw = false; try { chainWinch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
