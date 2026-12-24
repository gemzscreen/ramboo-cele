// Stage 3 checks for js/models/cementBase.js.
import { cementBase } from '../../js/models/cementBase.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 2000 kg/m3, 5%: 20 kg/m2; 6 bags of 40 kg on 6 m: 240/120 = 2 m
  const h = cementBase({ t: 200, g: 2000, c: 5, w: 6, n: 6, b: 40 });
  near(h.a, 20, 'a', 1e-05); near(h.d, 2, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(120, 300), g: u(1600, 2100), c: u(3, 9), w: u(4, 9), n: 3 + Math.floor(u(0, 6)), b: 40 }; let r; try { r = cementBase(v); } catch { continue; }
    near((v.n * v.b) / (r.d * v.w * (v.t / 1000) * v.g), v.c / 100, 'cement to dry soil');
  }
  for (const bad of [{ t: 200, g: 2000, c: 5, w: 6, n: 1.5, b: 40 }]) { let threw = false; try { cementBase(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
