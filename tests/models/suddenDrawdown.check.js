// Stage 3 checks for js/models/suddenDrawdown.js.
import { suddenDrawdown } from '../../js/models/suddenDrawdown.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9.81/(9.81 x 2 x 0.5) + 1 = 2; 0.5 + 0.5 = 1; (1.2 - 0.5)(19.62)
  const h = suddenDrawdown({ g: 19.62, z: 2, b: 45, f: 45, c: 9.81 });
  near(h.A, 2, 'A', 1e-05); near(h.S, 1, 'S', 1e-05); near(h.k, 13.734, 'k', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { g: u(17, 22), z: u(1, 8), b: u(25, 40), f: u(20, 30), c: u(1, 20) }; let r; try { r = suddenDrawdown(v); } catch { continue; }
    used++;
    near(suddenDrawdown({ ...v, c: r.k }).S, 1.2, 'safety with the new cohesion');
    { const x = (v.b * Math.PI) / 180; const N = (v.g - 9.81) * v.z * Math.cos(x) ** 2; const s = v.c + N * Math.tan((v.f * Math.PI) / 180); near(r.S, s / (v.g * v.z * Math.sin(x) * Math.cos(x)), 'stresses after the drop'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ g: 9, z: 3, b: 20, f: 28, c: 5 }]) { let threw = false; try { suddenDrawdown(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
