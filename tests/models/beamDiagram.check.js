// Stage 3 checks for js/models/beamDiagram.js, which draws the Live Figure beams.
import { beamDiagram } from '../../js/models/beamDiagram.js';
import { overhangBeam } from '../../js/models/overhangBeam.js';
import { beamSimplePoint } from '../../js/models/beamSimplePoint.js';
const near = (x, y, tol = 1e-7) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 200); i++) {
    const length = 5 + rng() * 6; const a = rng() < 0.5 ? 0 : rng(); const b = length - (rng() < 0.5 ? 0 : 0.5 + rng() * 1.5);
    const supports = i % 3 === 0 ? null : [a, b];
    const v = { length, supports, w: i % 4 === 0 ? 0 : rng() * 20, loads: [0, 1, 2].slice(0, i % 4).map(() => ({ x: rng() * length, P: rng() * 80 })) };
    const r = beamDiagram(v);
    // Free end and equilibrium: nothing is left over at the right end of the beam.
    if (!near(r.M(length) + 1, 1) || !near(r.V(length, 1) + 1, 1)) fail('the beam does not close at its right end', v);
    if (supports && !near(r.M(0) + 1, 1)) fail('moment at the left end', v);
    // Moments about the right end, from the loads and reactions alone.
    const load = (v.w * length * length) / 2 + v.loads.reduce((s, l) => s + l.P * (length - l.x), 0);
    const held = supports ? r.RA * (length - a) + r.RB * (length - b) : r.RA * length + r.MA;
    if (!near(load, held)) fail('moments about the right end', v);
    // M is the area under V (midpoint rule), and no section exceeds the reported extremes.
    const n = 4000; const dx = length / n; let m = r.MA; let top = -Infinity; let low = Infinity;
    for (let j = 0; j < n; j++) { m += r.V((j + 0.5) * dx) * dx; const M = r.M((j + 1) * dx); top = Math.max(top, M); low = Math.min(low, M); if (j % 400 === 399 && Math.abs(m - M) > 0.5) { fail('M is not the area under V', v); break; } }
    if (top > r.Mmax + 1e-6 || low < r.Mmin - 1e-6 || r.Mmax - Math.max(top, r.M(0)) > 0.2 || Math.min(low, r.M(0)) - r.Mmin > 0.2) fail('largest or smallest moment', v);
  }
  // Against the solvers of the exam items.
  const o = overhangBeam({ L: 6, c: 2, w: 10, P: 10 }); const r = beamDiagram({ length: 8, supports: [0, 6], w: 10, loads: [{ x: 8, P: 10 }] });
  if (!near(r.RA, o.RA) || !near(r.RB, o.RB) || !near(r.Mmax, o.Mpos) || !near(-r.Mmin, o.MB)) failures.push('overhanging beam disagrees with overhangBeam');
  const s = beamSimplePoint({ L: 6, P: 40, a: 2 }); const t = beamDiagram({ length: 6, supports: [0, 6], loads: [{ x: 2, P: 40 }] });
  if (!near(t.RA, s.RA) || !near(t.Mmax, s.Mmax) || t.xMax !== 2) failures.push('simple beam disagrees with beamSimplePoint');
  // Hand-solved cantilever: L = 4, w = 5, P = 20 at 3. R = 40, M = 40 + 60 = 100.
  const c = beamDiagram({ length: 4, w: 5, loads: [{ x: 3, P: 20 }] });
  if (!near(c.RA, 40) || !near(c.MA, -100) || !near(c.Mmin, -100)) failures.push('reference cantilever');
  for (const bad of [{ length: 0 }, { length: 5, loads: [{ x: 6, P: 1 }] }, { length: 5, supports: [3, 2] }, { length: 5, w: -1 }]) { let threw = false; try { beamDiagram(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
