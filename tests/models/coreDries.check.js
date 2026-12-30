// Stage 3 checks for js/models/coreDries.js.
import { coreDries } from '../../js/models/coreDries.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 660 and 540 g, 2.7, 50%: 120/200 = 0.6; 9.81(660)/320 = 20.2331; 9.81(600)/320 = 18.3938
  const h = coreDries({ M1: 660, M2: 540, G: 2.7, S: 50 });
  near(h.e, 0.6, 'e', 1e-05); near(h.gs, 20.233125, 'gs', 1e-05); near(h.gm, 18.39375, 'gm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M1: u(700, 900), M2: u(450, 690), G: u(2.6, 2.8), S: u(10, 100) }; let r; try { r = coreDries(v); } catch { continue; }
    near((9.81 * (v.G + r.e)) / (1 + r.e), r.gs, 'saturated unit weight from G and e'); near((9.81 * (v.G + (v.S / 100) * r.e)) / (1 + r.e), r.gm, 'moist unit weight from G and e');
  }
  for (const bad of [{ M1: 540, M2: 660, G: 2.7, S: 50 }]) { let threw = false; try { coreDries(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
