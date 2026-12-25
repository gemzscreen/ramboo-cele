// Stage 3 checks for js/models/abramsLaw.js.
import { abramsLaw } from '../../js/models/abramsLaw.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40/2^1.5
  const h = abramsLaw({ x: 0.4, s: 40, y: 0.6, t: 20, z: 0.7 });
  near(h.f, 14.142135623730951, 'f', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { x: u(0.35, 0.5), s: u(35, 50), y: u(0.55, 0.75), t: u(15, 30), z: u(0.3, 0.8) }; let r; try { r = abramsLaw(v); } catch { continue; }
    used++;
    { const b = Math.log(v.s / v.t) / (v.y - v.x); const a = Math.log(v.s) + b * v.x; near(Math.log(r.f), a - b * v.z, 'straight line of the logarithms'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ x: 0.5, s: 40, y: 0.5, t: 24, z: 0.55 }]) { let threw = false; try { abramsLaw(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
