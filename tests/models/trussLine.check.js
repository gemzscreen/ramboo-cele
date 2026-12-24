// Stage 3 checks for js/models/trussLine.js.
import { trussLine } from '../../js/models/trussLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 and 3 m, 10 kN/m, 60 kN: 1.6 m; 36 + 30 = 66; 5/3: 110; (640 + 320)/3 = 320
  const h = trussLine({ p: 4, h: 3, w: 10, P: 60 });
  near(h.z, 1.6, 'z', 1e-05); near(h.V, 66, 'V', 1e-05); near(h.D, 110, 'D', 1e-05); near(h.C, 320, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(3, 8), h: u(3, 9), w: u(5, 30), P: u(30, 200) }; let r; try { r = trussLine(v); } catch { continue; }
    const L = 6 * v.p; const m = 6000; let sV = 0; let sM = 0; let pV = 0; let pM = 0; const joint = (k) => (k <= 2 ? -k / 6 : (6 - k) / 6); for (let i = 0; i < m; i++) { const x = ((i + 0.5) * L) / m; const k = Math.min(5, Math.floor(x / v.p)); const f = x / v.p - k; const iv = joint(k) * (1 - f) + joint(k + 1) * f; const im = x < 2 * v.p ? (x * 4) / 6 : (2 * v.p * (L - x)) / L; sV += (Math.max(iv, 0) * L) / m; sM += (im * L) / m; pV = Math.max(pV, iv); pM = Math.max(pM, im); } near(sV * v.w + pV * v.P, r.V, 'influence line of the shear', 2e-3); near((sM * v.w + pM * v.P) / v.h, r.C, 'influence line of the moment', 2e-3);
  }
  for (const bad of [{ p: 4, h: 0, w: 10, P: 60 }]) { let threw = false; try { trussLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
