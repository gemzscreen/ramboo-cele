// Stage 3 checks for js/models/soilTexture.js.
import { soilTexture } from '../../js/models/soilTexture.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80, 48, 20; 42, 22: 32/80 = 40; 20/80 = 25; 20/25 = 0.8
  const h = soilTexture({ p2: 80, p05: 48, p002: 20, LL: 42, PL: 22 });
  near(h.sand, 40, 'sand', 1e-05); near(h.clay, 25, 'clay', 1e-05); near(h.act, 0.8, 'act', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p2: u(70, 100), p05: u(35, 65), p002: u(5, 30), LL: u(35, 70), PL: u(15, 30) }; let r; try { r = soilTexture(v); } catch { continue; }
    near(r.sand + r.silt + r.clay, 100, 'shares'); near((r.clay * v.p2) / 100, v.p002, 'clay of the whole soil'); near(r.act * r.clay + v.PL, v.LL, 'liquid limit');
  }
  for (const bad of [{ p2: 80, p05: 85, p002: 20, LL: 42, PL: 22 }]) { let threw = false; try { soilTexture(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
