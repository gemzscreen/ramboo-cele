// Stage 3 checks for js/models/parabolicCable.js.
import { parabolicCable } from '../../js/models/parabolicCable.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { L: 20 + rng() * 150, s: 2 + rng() * 20, w: 1 + rng() * 30 };
    const r = parabolicCable(v);
    // Walk half the cable from the low point: slope grows by w dx / H; it must climb by the sag.
    const n = 1000; const dx = v.L / 2 / n; let y = 0; for (let j = 0; j < n; j++) y += ((v.w * (j + 0.5) * dx) / r.H) * dx;
    if (!near(y, v.s, 1e-6)) fail('the cable does not rise by the sag', v);
    if (!near(Math.tan((r.angle * Math.PI) / 180), (4 * v.s) / v.L)) fail('support slope is not 4s/L', v);
    if (!near(r.T * Math.cos((r.angle * Math.PI) / 180), r.H)) fail('horizontal part of the maximum tension', v);
  }
  // Hand-solved: 1200 kN; 1292.44 kN; 21.8014 degrees.
  refCheck(parabolicCable({ L: 80, s: 8, w: 12 }), { H: 1200, T: 1292.44, angle: 21.8014 }, failures);
  rejects(parabolicCable, [{ L: 0, s: 8, w: 12 }, { L: 80, s: 0, w: 12 }], failures);
  return failures;
}
