// Stage 3 checks for js/models/rankineWall.js.
import { rankineWall } from '../../js/models/rankineWall.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { H: 2 + rng() * 8, gamma: 14 + rng() * 7, phi: 15 + rng() * 30, q: rng() * 60 };
    const r = rankineWall(v);
    // Ka from the other textbook form, then add up the pressure diagram strip by strip.
    const Ka = Math.tan(Math.PI / 4 - (v.phi * Math.PI) / 360) ** 2;
    const n = 400; const dz = v.H / n; let P = 0; let M = 0;
    for (let j = 0; j < n; j++) { const z = (j + 0.5) * dz; const p = Ka * (v.q + v.gamma * z) * dz; P += p; M += p * (v.H - z); }
    if (!near(P, r.P, 1e-6)) fail('thrust disagrees with the summed diagram', v);
    if (!near(M / P, r.y, 1e-4)) fail('line of action disagrees with the summed diagram', v);
    if (!near(r.base, Ka * (v.q + v.gamma * v.H))) fail('pressure at the base', v);
  }
  // Hand-solved: Ka = 1/3; 41 kPa; 138 kN/m; 2.21739 m.
  refCheck(rankineWall({ H: 6, gamma: 18, phi: 30, q: 15 }), { Ka: 0.333333, base: 41, P: 138, y: 2.21739 }, failures);
  rejects(rankineWall, [{ H: 0, gamma: 18, phi: 30, q: 15 }, { H: 6, gamma: 18, phi: 90, q: 15 }, { H: 6, gamma: 18, phi: 30, q: -5 }], failures);
  return failures;
}
