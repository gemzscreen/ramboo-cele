// Stage 3 checks for js/models/sandDrains.js.
import { sandDrains } from '../../js/models/sandDrains.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m and 0.3 m: de 2.1, n 7; F = (49/48)1.945910 - 146/196 = 1.241552; 2 m2/yr, 6 months: T = 1/4.41 = 0.2267574; exp(-1.461122) = 0.2319761
  const h = sandDrains({ s: 2, dw: 0.3, ch: 2, t: 6, Uv: 20 });
  near(h.de, 2.1, 'de', 1e-05); near(h.F, 1.2415519846436252, 'F', 1e-05); near(h.Ur, 76.80241553477299, 'Ur', 1e-05); near(h.U, 81.44193242781839, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1.2, 4), dw: u(0.2, 0.5), ch: u(0.5, 5), t: u(1, 15), Uv: u(5, 50) }; let r; try { r = sandDrains(v); } catch { continue; }
    const m = sandDrains({ ...v, t: v.t / 2 }); near((1 - m.Ur / 100) ** 2, 1 - r.Ur / 100, 'two halves of the time'); if (r.U < Math.max(r.Ur, v.Uv)) failures.push('both together do more');
  }
  for (const bad of [{ s: 0.2, dw: 0.3, ch: 2, t: 6, Uv: 20 }]) { let threw = false; try { sandDrains(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
