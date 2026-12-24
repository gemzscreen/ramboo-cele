// Stage 3 checks for js/models/soilInFlask.js.
import { soilInFlask } from '../../js/models/soilInFlask.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 108 g, 460 mL; 150 g, 424 mL: 108/40 = 2.7; 76 mL; 74(2.7)/1.7 = 117.5294 g; 27.62763%
  const h = soilInFlask({ Ms: 108, V1: 460, W: 150, V2: 424 });
  near(h.G, 2.7, 'G', 1e-05); near(h.Md, 117.5294117647059, 'Md', 1e-05); near(h.w, 27.62762762762761, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Ms: u(90, 110), V1: u(458, 467), W: u(130, 160), V2: u(415, 435) }; let r; try { r = soilInFlask(v); } catch { continue; }
    near(r.Md / r.G + (v.W - r.Md) + v.V2, 500, 'the flask is full');
  }
  for (const bad of [{ Ms: 108, V1: 510, W: 150, V2: 424 }]) { let threw = false; try { soilInFlask(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
