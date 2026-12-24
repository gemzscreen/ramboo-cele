// Stage 3 checks for js/models/trenchPipe.js.
import { trenchPipe } from '../../js/models/trenchPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m, 4 m, 18, 0.125, 1.5, 1.5: 4(1 - 1/e) = 2.528482; 45.51268 kN/m; 63.21206%; 45.51268
  const h = trenchPipe({ B: 1, H: 4, g: 18, k: 0.125, Bf: 1.5, F: 1.5 });
  near(h.C, 2.5284822353142307, 'C', 1e-05); near(h.Wc, 45.51268023565615, 'Wc', 1e-05); near(h.p, 63.212055882855765, 'p', 1e-05); near(h.S, 45.51268023565615, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(0.6, 2), H: u(1, 8), g: u(16, 21), k: u(0.1, 0.2), Bf: u(1.1, 2.5), F: u(1.2, 2) }; let r; try { r = trenchPipe(v); } catch { continue; }
    let W = 0; const m = 4000; const h = v.H / m; for (let j = 0; j < m; j++) { const a = W + (h / 2) * (v.g * v.B - (2 * v.k * W) / v.B); W += h * (v.g * v.B - (2 * v.k * a) / v.B); } near(W, r.Wc, 'layer by layer', 1e-4);
  }
  for (const bad of [{ B: 0, H: 4, g: 18, k: 0.125, Bf: 1.5, F: 1.5 }]) { let threw = false; try { trenchPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
