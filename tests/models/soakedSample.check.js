// Stage 3 checks for js/models/soakedSample.js.
import { soakedSample } from '../../js/models/soakedSample.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kN/m3 and 25%: gd = 16; Gs = 16/(9.81 - 4) = 2.753873; e = 0.688468
  const h = soakedSample({ G: 20, w: 25 });
  near(h.gd, 16, 'gd', 1e-05); near(h.Gs, 2.753872633390706, 'Gs', 1e-05); near(h.e, 0.6884681583476765, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { G: u(16, 22), w: u(10, 60) }; let r; try { r = soakedSample(v); } catch { continue; }
    near(((r.Gs + r.e) * 9.81) / (1 + r.e), v.G, 'saturated unit weight'); near((r.Gs * 9.81) / (1 + r.e), r.gd, 'dry unit weight');
  }
  for (const bad of [{ G: 20, w: 0 }]) { let threw = false; try { soakedSample(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
