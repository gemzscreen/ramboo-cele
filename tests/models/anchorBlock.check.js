// Stage 3 checks for js/models/anchorBlock.js.
import { anchorBlock } from '../../js/models/anchorBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.6 m, 18, 30 degrees, 2, 54 kN: 69.12; 7.68; 30.72; 1.7578125
  const h = anchorBlock({ H: 1.6, y: 18, q: 30, FS: 2, T: 54 });
  near(h.Pp, 69.12, 'Pp', 1e-05); near(h.safe, 30.72, 'safe', 1e-05); near(h.s, 1.7578125, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1, 3), y: u(15, 20), q: u(26, 40), FS: u(1.5, 2.5), T: u(40, 200) }; let r; try { r = anchorBlock(v); } catch { continue; }
    const k = Math.sin((v.q * Math.PI) / 180); let p = 0; let a = 0; for (let j = 0; j < 500; j++) { const z = ((j + 0.5) * v.H) / 500; p += (((v.y * z * (1 + k)) / (1 - k)) * v.H) / 500; a += (((v.y * z * (1 - k)) / (1 + k)) * v.H) / 500; } near(p, r.Pp, 'passive'); near(a, r.Pa, 'active'); near((p - a) * r.s, v.FS * v.T, 'balance');
  }
  for (const bad of [{ H: 1.5, y: 18, q: 0, FS: 2, T: 54 }]) { let threw = false; try { anchorBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
