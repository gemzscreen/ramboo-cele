// Stage 3 checks for js/models/guyedMast.js.
import { guyedMast } from '../../js/models/guyedMast.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: F = 12, h = 12, a = 4, b = 3: length 13; T = 12(13)/8 = 19.5; C = 36; cos = (16 - 9 + 144)/169 = 0.8934911, 26.684728°.
  const k = guyedMast({ F: 12, h: 12, a: 4, b: 3 });
  near(k.T, 19.5, 'T'); near(k.C, 36, 'C'); near(k.angle, 26.684728, 'angle', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(2, 40), h: u(4, 20), a: u(2, 10), b: u(1, 8) }; const r = guyedMast(v);
    const c1 = [-v.a, v.b, -v.h].map((x) => (x * r.T) / r.len); const c2 = [-v.a, -v.b, -v.h].map((x) => (x * r.T) / r.len);
    near(c1[0] + c2[0] + v.F, 0, 'x'); near(c1[1] + c2[1], 0, 'y'); near(c1[2] + c2[2] + r.C, 0, 'z');
    near(2 * r.len * Math.sin((r.angle * Math.PI) / 360), 2 * v.b, 'distance between the anchors');
  }
  for (const bad of [{ F: 0, h: 5, a: 3, b: 2 }, { F: 5, h: 5, a: 3, b: NaN }]) { let threw = false; try { guyedMast(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
