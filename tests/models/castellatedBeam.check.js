// Stage 3 checks for js/models/castellatedBeam.js.
import { castellatedBeam } from '../../js/models/castellatedBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400, 200 by 15, web 10, cut 200: depth 600; (43 200 - 35 186.67 - 640)/12 = 614.444; 300(300)/614.444; tees 562.922 apart, pitch 2(125 + 115.470)
  const h = castellatedBeam({ d: 400, bf: 200, tf: 15, tw: 10, a: 200, e: 125, M: 300, V: 100 });
  near(h.I, 614.4441666666668, 'I', 1e-05); near(h.s, 146.47384560300432, 's', 1e-05); near(h.tau, 68.349084399198, 'tau', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(300, 600), bf: u(150, 250), tf: u(10, 20), tw: u(7, 12), a: u(120, 220), e: u(80, 160), M: u(100, 500), V: u(30, 150) }; let r; try { r = castellatedBeam(v); } catch { continue; }
    const T = v.bf * v.tf + v.tw * r.st; const It = (v.bf * v.tf ** 3 + v.tw * r.st ** 3) / 12 + v.bf * v.tf * (r.yc - v.tf / 2) ** 2 + v.tw * r.st * (v.tf + r.st / 2 - r.yc) ** 2; near((2 * It + 2 * T * (r.z / 2) ** 2) / 1e6, r.I, 'two tees'); near((r.tau * v.e * v.tw * r.z) / 1000, v.V * r.p, 'change of the moment over a pitch');
  }
  for (const bad of [{ d: 400, bf: 200, tf: 15, tw: 10, a: 380, e: 125, M: 300, V: 100 }]) { let threw = false; try { castellatedBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
