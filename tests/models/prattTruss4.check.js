// Stage 3 checks for js/models/prattTruss4.js.
import { prattTruss4 } from '../../js/models/prattTruss4.js';
const near = (x, y, tol = 1e-9) => Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
const rejects = (fn, cases, failures) => { for (const bad of cases) { let threw = false; try { fn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted invalid input ${JSON.stringify(bad)}`); } };
const refCheck = (ref, want, failures, tol = 5e-4) => { for (const [k, val] of Object.entries(want)) if (!(Math.abs(ref[k] - val) <= tol * Math.abs(val))) failures.push(`reference instance: ${k} = ${ref[k]}, hand value ${val}`); };

export function check(rng, runs) {
  const failures = [];
  const fail = (msg, v) => { if (failures.length < 10) failures.push(`${msg} for ${JSON.stringify(v)}`); };
  for (let i = 0; i < Math.min(runs, 400); i++) {
    const v = { s: 2 + rng() * 5, h: 2 + rng() * 5, P1: rng() * 100, P2: rng() * 100, P3: rng() * 100 };
    const r = prattTruss4(v);
    // Method of joints from the right-hand support back to L2, then equilibrium of joint L2.
    const c = v.s / r.diag; const sn = v.h / r.diag;
    const post = -r.R4 / sn; const L34 = -post * c;           // joint L4; L3L4 = L2L3
    const webR = (-post * sn - v.P3) / sn;                    // joint U3, with hanger L3U3 = P3
    const topR = post * c - webR * c;                         // horizontal at U3: U2U3 = U1U2
    if (!near(topR, r.top, 1e-8)) fail('top chord disagrees with the method of joints from the right', v);
    if (Math.abs((r.web + webR) * sn - v.P2) > 1e-7) fail('joint L2 is not in vertical equilibrium', v);
    if (Math.abs(r.bottom + r.web * c - L34 - webR * c) > 1e-7) fail('joint L2 is not in horizontal equilibrium', v);
  }
  // Hand-solved: R 95 kN; L1L2 126.667; U1U2 173.333 C; U1L2 58.3333.
  refCheck(prattTruss4({ s: 4, h: 3, P1: 60, P2: 80, P3: 40 }), { R0: 95, bottom: 126.667, topC: 173.333, web: 58.3333 }, failures);
  rejects(prattTruss4, [{ s: 0, h: 3, P1: 60, P2: 80, P3: 40 }, { s: 4, h: 3, P1: -1, P2: 80, P3: 40 }], failures);
  return failures;
}
