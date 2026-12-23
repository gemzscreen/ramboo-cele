// Stage 3 checks for js/models/fallingHead.js.
import { fallingHead } from '../../js/models/fallingHead.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: d = 10, D = 100, L = 120, 1000 to 600 mm in 8 min: V = 78.5398(400)/1000 = 31.4159 cm³;
  // k = 0.01(12)(0.5108256)/480 = 1.277064e-4 cm/s; half: 8(0.6931472)/0.5108256 = 10.85532 min.
  const h = fallingHead({ d: 10, D: 100, L: 120, h1: 1000, h2: 600, t: 8 });
  near(h.V, 31.41593, 'V'); near(h.k, 1.277064, 'k'); near(h.thalf, 10.85532, 'thalf');
  for (let i = 0; i < Math.min(runs, 200); i++) {
    const v = { d: u(4, 15), D: u(60, 110), L: u(80, 160), h1: u(800, 1300), t: u(2, 30) }; v.h2 = v.h1 * u(0.4, 0.85); const r = fallingHead(v);
    // March the test in small steps with Darcy's law.
    const run = (minutes) => { let head = v.h1 / 10; const n = 4000; const dt = (minutes * 60) / n; const A = (Math.PI * (v.D / 10) ** 2) / 4; const a = (Math.PI * (v.d / 10) ** 2) / 4;
      for (let k = 0; k < n; k++) { const q = (x) => (r.k * 1e-4 * A * x) / (v.L / 10) / a; const mid = head - (q(head) * dt) / 2; head -= q(mid) * dt; } return head * 10; };
    near(run(v.t), v.h2, 'head at t', 1e-5); near(run(r.thalf), v.h1 / 2, 'half head', 1e-5);
  }
  for (const bad of [{ d: 10, D: 100, L: 120, h1: 600, h2: 600, t: 8 }, { d: 0, D: 100, L: 120, h1: 900, h2: 600, t: 8 }]) { let threw = false; try { fallingHead(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
