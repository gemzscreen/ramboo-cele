// Stage 3 checks for js/models/waxLump.js.
import { waxLump } from '../../js/models/waxLump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600, 627, 257 g, 0.9, 20 percent, 2.72: 370 - 30 = 340; 500 g; 9.81(500)/340 = 14.4264706; 924.8/500 - 1 = 0.8496
  const h = waxLump({ M: 600, Mw: 627, Mi: 257, s: 0.9, w: 20, G: 2.72 });
  near(h.V, 340, 'V', 1e-05); near(h.y, 14.4264706, 'y', 1e-05); near(h.e, 0.8496, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(500, 700), Mw: u(710, 730), Mi: u(290, 330), s: u(0.88, 0.95), w: u(18, 30), G: u(2.68, 2.75) }; let r; try { r = waxLump(v); } catch { continue; }
    near((v.G * 9.81) / (1 + r.e), r.y, 'dry unit weight from e'); near(r.V + (v.Mw - v.M) / v.s + v.Mi, v.Mw, 'buoyancy');
  }
  for (const bad of [{ M: 600, Mw: 590, Mi: 257, s: 0.9, w: 20, G: 2.72 }]) { let threw = false; try { waxLump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
