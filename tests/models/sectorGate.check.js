// Stage 3 checks for js/models/sectorGate.js.
import { sectorGate } from '../../js/models/sectorGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 40 deg, 5 m: h = 5.142301; Fh = 648.521; A = 32(0.6981317 - 0.4924039) = 6.58329; Fv = 322.910
  const h = sectorGate({ R: 8, q: 40, b: 5 });
  near(h.Fh, 648.520910166993, 'Fh', 1e-05); near(h.Fv, 322.91039300813907, 'Fv', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(3, 12), q: u(15, 80), b: u(2, 10) }; let r; try { r = sectorGate(v); } catch { continue; }
    let X = 0; let Z = 0; const N = 400; const T = (v.q * Math.PI) / 180; for (let k = 0; k < N; k++) { const a = ((k + 0.5) * T) / N; const p = (9.81 * v.R * Math.sin(a) * v.b * v.R * T) / N; X += p * Math.cos(a); Z += p * Math.sin(a); } near(X, r.Fh, 'pressures added up, level', 1e-4); near(Z, r.Fv, 'pressures added up, upward', 1e-4);
  }
  for (const bad of [{ R: 8, q: 95, b: 5 }]) { let threw = false; try { sectorGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
