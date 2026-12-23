// Stage 3 checks for js/models/damFlowNet.js.
import { damFlowNet } from '../../js/models/damFlowNet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 5, 4/12, drops 2 and 10, 1.5 m, 12 m: 5e-6(8)(86400)/3 = 1.152; 6.6667, 1.3333; 80.115; 27.795; 107.91(6)
  const h = damFlowNet({ H: 8, k: 5, nf: 4, nd: 12, a: 2, b: 10, D: 1.5, B: 12 });
  near(h.q, 1.152, 'q', 1e-05); near(h.uh, 80.115, 'uh', 1e-05); near(h.U, 647.46, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 12), k: u(1, 20), nf: 4, nd: 12, a: u(1, 3), b: u(8, 11), D: u(0.5, 2), B: u(8, 20) }; let r; try { r = damFlowNet(v); } catch { continue; }
    let U = 0; for (let i = 0; i < 1000; i++) U += (9.81 * (v.D + r.h1 + ((r.h2 - r.h1) * (i + 0.5)) / 1000) * v.B) / 1000; near(U, r.U, 'strips'); near((r.uh - r.ut) / 9.81, (v.H * (v.b - v.a)) / v.nd, 'drops between heel and toe');
  }
  for (const bad of [{ H: 8, k: 5, nf: 4, nd: 12, a: 10, b: 2, D: 1.5, B: 12 }]) { let threw = false; try { damFlowNet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
