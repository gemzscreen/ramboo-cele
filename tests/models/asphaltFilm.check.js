// Stage 3 checks for js/models/asphaltFilm.js.
import { asphaltFilm } from '../../js/models/asphaltFilm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5%, 0.6%, 1.03, 6: 0.0526316 - 0.006 = 0.0466316: 46.6316/6.18 = 7.54556
  const h = asphaltFilm({ b: 5, a: 0.6, G: 1.03, F: 6 });
  near(h.t, 7.545562936467382, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(4, 7), a: u(0.2, 1.5), G: u(1, 1.05), F: u(4, 9) }; let r; try { r = asphaltFilm(v); } catch { continue; }
    near((r.t * v.F * v.G) / 1000 + v.a / 100, r.w, 'all the asphalt of 1 kg of aggregate');
  }
  for (const bad of [{ b: 0.5, a: 0.6, G: 1.03, F: 6 }]) { let threw = false; try { asphaltFilm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
