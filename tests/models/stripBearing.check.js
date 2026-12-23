// Stage 3 checks for js/models/stripBearing.js.
import { stripBearing } from '../../js/models/stripBearing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30°: tan 0.57735027, Nq = e^1.81379936 × 3 = 18.4011222; Nc = 30.1396278; Ng = 22.4024; B 2, D 1, c 10, g 18: 301.396 + 331.220 + 403.243 = 1035.86
  const h = stripBearing({ B: 2, D: 1, c: 10, phi: 30, g: 18 });
  near(h.Nq, 18.4011222, 'Nq', 1e-05); near(h.Nc, 30.1396278, 'Nc', 1e-05); near(h.Ng, 22.40248, 'Ng', 1e-05); near(h.qu, 1035.8611, 'qu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(0.5, 4), D: u(0.3, 3), c: u(0, 60), phi: u(1, 42), g: u(15, 21) }; let r; try { r = stripBearing(v); } catch { continue; }
    const d = stripBearing({ ...v, B: 2 * v.B }); near(d.qu - r.qu, r.weight, 'twice the width'); near(r.Nc * Math.tan((v.phi * Math.PI) / 180) + 1, r.Nq, 'Nc and Nq');
    // With almost no friction, Nc is the 2 + pi of Prandtl.
    near(stripBearing({ ...v, phi: 0.001 }).Nc, 2 + Math.PI, 'Prandtl', 1e-3);
  }
  for (const bad of [{ B: 2, D: 1, c: 10, phi: 60, g: 18 }]) { let threw = false; try { stripBearing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
