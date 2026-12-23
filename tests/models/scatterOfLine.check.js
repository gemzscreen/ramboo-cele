// Stage 3 checks for js/models/scatterOfLine.js.
import { scatterOfLine } from '../../js/models/scatterOfLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12, 5, 0.8: 275; 99/10 = 9.9, root 3.1464265
  const h = scatterOfLine({ n: 12, sy: 5, r: 0.8 });
  near(h.Syy, 275, 'Syy', 1e-6); near(h.Se, 3.1464265, 'Se', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { n: Math.round(u(8, 30)), sy: u(1, 8), r: u(0.5, 0.95) }; let r; try { r = scatterOfLine(v); } catch { continue; }
    // Make points with exactly this correlation and fit them.
    const x = Array.from({ length: v.n }, (_, i) => i); const mx = (v.n - 1) / 2; const e = x.map((i) => (i % 2 ? 1 : -1) + 0.3 * Math.cos(i)); const dot = (a, b) => a.reduce((s, q, i) => s + q * b[i], 0); const X = x.map((i) => i - mx); const me = e.reduce((a, b) => a + b, 0) / v.n; let E = e.map((q) => q - me); const c = dot(E, X) / dot(X, X); E = E.map((q, i) => q - c * X[i]); const nx = Math.sqrt(dot(X, X)); const ne = Math.sqrt(dot(E, E)); const S = v.sy * Math.sqrt(v.n - 1); const Y = X.map((q, i) => S * ((v.r * q) / nx + (Math.sqrt(1 - v.r * v.r) * E[i]) / ne)); const b = dot(X, Y) / dot(X, X); near(Math.sqrt(X.reduce((s, q, i) => s + (Y[i] - b * q) ** 2, 0) / (v.n - 2)), r.Se, 'fit of made points', 1e-7);
  }
  for (const bad of [{ n: 2, sy: 5, r: 0.8 }]) { let threw = false; try { scatterOfLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
