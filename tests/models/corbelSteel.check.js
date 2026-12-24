// Stage 3 checks for js/models/corbelSteel.js.
import { corbelSteel } from '../../js/models/corbelSteel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 350 and 70 kN, a 100, d 400, h 450, b 350, 28 and 415 MPa: 0.75(5.54)(140) = 581.7; 803.2129; An 224.8996; Mu 38.5; Af 343.5966; 2/3(803.2129) + 224.8996 = 760.3748
  const h = corbelSteel({ V: 350, N: 70, a: 100, d: 400, h: 450, b: 350, fc: 28, fy: 415 });
  near(h.Vmax, 581.7, 'Vmax', 1e-05); near(h.Avf, 803.2128514056225, 'Avf', 1e-05); near(h.Asc, 760.3748326639893, 'Asc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(100, 600), N: u(20, 100), a: u(60, 250), d: u(300, 600), h: u(620, 680), b: u(250, 500), fc: u(21, 42), fy: 415 }; let r; try { r = corbelSteel(v); } catch { continue; }
    if (r.Asc < r.As1 - 1e-9 || r.Asc < r.As2 - 1e-9 || r.Asc < r.As3 - 1e-9) failures.push('largest demand'); near(0.75 * v.fy * r.Avf * 1.4, 1000 * v.V, 'shear friction');
  }
  for (const bad of [{ V: 350, N: 70, a: 500, d: 400, h: 450, b: 350, fc: 28, fy: 415 }]) { let threw = false; try { corbelSteel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
