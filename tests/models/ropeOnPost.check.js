// Stage 3 checks for js/models/ropeOnPost.js.
import { ropeOnPost } from '../../js/models/ropeOnPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 N, 0.25, 180°, 150 N: e^0.785398163 = 2.19328005; 911.876256; 4386.56010; ln(13.3333333)/0.25 = 10.3610687 rad = 593.645505°
  const h = ropeOnPost({ W: 2000, mu: 0.25, a: 180, H: 150 });
  near(h.hold, 911.876256, 'hold', 1e-05); near(h.lift, 4386.5601, 'lift', 1e-05); near(h.need, 593.645506, 'need', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(500, 5000), mu: u(0.1, 0.45), a: u(60, 360), H: u(40, 300) }; let r; try { r = ropeOnPost(v); } catch { continue; }
    // Small pieces of rope, each losing mu T of tension for each radian.
    const N = 20000; let T = v.W; const step = (v.a * Math.PI) / 180 / N; for (let j = 0; j < N; j++) T *= (1 - (v.mu * step) / 2) / (1 + (v.mu * step) / 2); near(T, r.hold, 'by small pieces', 1e-5); near(ropeOnPost({ ...v, a: r.need }).hold, v.H, 'angle needed');
  }
  for (const bad of [{ W: 100, mu: 0.25, a: 180, H: 150 }]) { let threw = false; try { ropeOnPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
