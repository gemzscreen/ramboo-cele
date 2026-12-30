// Stage 3 checks for js/models/bufferDrop.js.
import { bufferDrop } from '../../js/models/bufferDrop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 kg, 3 m, 150 kN/m: 9.81; sqrt(96.2361 + 8829) = 94.4735; 104.2835/150 = 0.695224
  const h = bufferDrop({ m: 1000, h: 3, k: 150 });
  near(h.x, 0.6952231180260058, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(300, 3000), h: u(0.5, 10), k: u(30, 400) }; let r; try { r = bufferDrop(v); } catch { continue; }
    near(r.W * (v.h + r.x), 0.5 * v.k * r.x ** 2, 'energy');
  }
  for (const bad of [{ m: 1000, h: 3, k: 0 }]) { let threw = false; try { bufferDrop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
