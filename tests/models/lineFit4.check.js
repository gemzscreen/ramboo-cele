// Stage 3 checks for js/models/lineFit4.js.
import { lineFit4 } from '../../js/models/lineFit4.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { y1: rng() * 20, y2: rng() * 30, y3: rng() * 40, y4: rng() * 50 };
    const r = lineFit4(v);
    // No nearby line has a smaller sum of squared errors.
    const y = [v.y1, v.y2, v.y3, v.y4];
    const sse = (a, b) => y.reduce((s, yi, k) => s + (yi - a - b * (k + 1)) ** 2, 0);
    const best = sse(r.intercept, r.slope);
    for (const [da, db] of [[0.01, 0], [-0.01, 0], [0, 0.01], [0, -0.01], [0.02, -0.008], [-0.02, 0.008]]) if (sse(r.intercept + da, r.slope + db) < best) fail('a nearby line fits better', v);
    if (!near(r.y6, r.intercept + 6 * r.slope)) fail('prediction is off the line', v);
  }
  // Hand-solved: mean 12.75, slope 4.3, value at 6 is 27.8.
  refCheck(lineFit4({ y1: 6, y2: 11, y3: 15, y4: 19 }), { yMean: 12.75, slope: 4.3, intercept: 2, y6: 27.8 }, failures);
  rejects(lineFit4, [{ y1: NaN, y2: 11, y3: 15, y4: 19 }], failures);
  return failures;
}
