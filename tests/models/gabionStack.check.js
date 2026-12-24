// Stage 3 checks for js/models/gabionStack.js.
import { gabionWall } from '../../js/models/gabionWall.js';
import { gabionStack } from '../../js/models/gabionStack.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 layers 2, 1.5, 1 m of 17.5 kN/m3: W = 78.75, Mr = 94.0625; Ka = 1/3, 18 kN/m3: Pa = 27, moment 27: Fo = 3.483796, Fs = 0.6(78.75)/27 = 1.75; x = 67.0625/78.75 = 0.851587; toe 39.375(1 + 3(0.148413)) = 56.90625
  const h = gabionStack({ n: 3, b: 2, p: 30, gs: 25, g: 18, q: 30, u: 0.6 });
  near(h.W, 78.75, 'W', 1e-05); near(h.Fo, 3.4837962962962963, 'Fo', 1e-05); near(h.Fs, 1.75, 'Fs', 1e-05); near(h.qt, 56.90625, 'qt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 2 + Math.floor(u(0, 4)), b: u(1, 5), p: 30, gs: 25, g: 18, q: u(28, 40), u: 0.6 }; let r; try { r = gabionStack(v); } catch { continue; }
    if (r.x > 0) near(((r.qt + r.qh) / 2) * r.c, r.W, 'soil carries the wall'); if (r.x > 0 !== r.Fo > 1) failures.push('tips when the safety is 1'); if (v.b >= 2) { const o = gabionWall({ ...v, n: v.p }); const s = gabionStack({ ...v, n: 3 }); near(o.Fs, s.Fs, 'three layers, sliding'); near(o.Fo, s.Fo, 'three layers, overturning'); }
  }
  for (const bad of [{ n: 3, b: 0, p: 30, gs: 25, g: 18, q: 30, u: 0.6 }]) { let threw = false; try { gabionStack(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
