// Stage 3 checks for js/models/sheetPileSeepage.js.
import { sheetPileSeepage } from '../../js/models/sheetPileSeepage.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H 3, s 4, the tip: half the head is lost, 1.5 m left, u = 9.81(5.5) = 53.955; exit 3/(4π) = 0.238732415; FS 1.03873598/0.238732415 = 4.35104738
  const h = sheetPileSeepage({ H: 3, s: 4, x: 0, d: 4 });
  near(h.part, 0.5, 'part', 1e-05); near(h.u, 53.955, 'u', 1e-05); near(h.exit, 0.238732415, 'exit', 1e-05); near(h.FS, 4.35104738, 'FS', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(0.5, 6), s: u(1, 8), x: u(-9, 9), d: u(0.3, 10) }; let r; try { r = sheetPileSeepage(v); } catch { continue; }
    // The head satisfies Laplace's equation away from the wall, and the two sides mirror each other.
    if (Math.abs(v.x) > 0.5) { const e = 0.02; const h = (x, d) => sheetPileSeepage({ ...v, x, d }).head; const lap = (h(v.x + e, v.d) + h(v.x - e, v.d) + h(v.x, v.d + e) + h(v.x, v.d - e) - 4 * h(v.x, v.d)) / e ** 2; if (Math.abs(lap) > 1e-2 * v.H) failures.push(`Laplace: ${lap}`); }
    near(r.head + sheetPileSeepage({ ...v, x: -v.x }).head, v.H, 'mirror'); near(sheetPileSeepage({ ...v, x: 1e-6, d: 1e-4 * v.s }).head / (1e-4 * v.s), r.exit, 'exit gradient', 1e-3); near(v.s * Math.sinh(r.eta) * Math.sin(r.xi) + 100, v.x + 100, 'x'); near(v.s * Math.cosh(r.eta) * Math.cos(r.xi), v.d, 'depth', 1e-6);
  }
  for (const bad of [{ H: 0, s: 4, x: 0, d: 4 }]) { let threw = false; try { sheetPileSeepage(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
