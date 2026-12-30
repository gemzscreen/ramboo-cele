// Stage 3 checks for js/models/slopedStirrups.js.
import { slopedStirrups } from '../../js/models/slopedStirrups.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 157, 200, 45 degrees: 134.932; 157(275)(1.414214)(500)/200 000 = 152.647; 101.199; 215.684; 141.421
  const h = slopedStirrups({ b: 300, d: 500, A: 157, s: 200, a: 45 });
  near(h.Vc, 134.93331686429414, 'Vc', 1e-05); near(h.Vs, 152.64667638864597, 'Vs', 1e-05); near(h.u, 141.4213562373095, 'u', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), d: u(400, 700), A: u(150, 230), s: u(120, 300), a: u(45, 90) }; let r; try { r = slopedStirrups(v); } catch { continue; }
    near(slopedStirrups({ ...v, a: 90, s: r.u }).V, r.V, 'upright stirrups at the closer spacing'); near(slopedStirrups({ ...v, a: 90 }).f, 1, 'upright');
  }
  for (const bad of [{ b: 300, d: 500, A: 157, s: 200, a: 95 }]) { let threw = false; try { slopedStirrups(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
