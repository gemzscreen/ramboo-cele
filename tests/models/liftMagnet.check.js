// Stage 3 checks for js/models/liftMagnet.js.
import { liftMagnet } from '../../js/models/liftMagnet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 220 V, 5 ohms, 10 H: 44 A, 2 s; 75%: 2 ln 4
  const h = liftMagnet({ U: 220, R: 5, L: 10, p: 75 });
  near(h.I, 44, 'I', 1e-05); near(h.T, 2, 'T', 1e-05); near(h.t, 2.772588722239781, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { U: u(100, 440), R: u(2, 20), L: u(5, 60), p: u(40, 98) }; let r; try { r = liftMagnet(v); } catch { continue; }
    let i = 0; const n = 20000; const h = r.t / n; for (let k = 0; k < n; k++) { const m = i + (h * (v.U - v.R * i)) / (2 * v.L); i += (h * (v.U - v.R * m)) / v.L; } near(i, (r.I * v.p) / 100, 'step by step', 1e-5);
  }
  for (const bad of [{ U: 220, R: 0, L: 10, p: 75 }]) { let threw = false; try { liftMagnet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
