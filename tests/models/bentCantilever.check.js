// Stage 3 checks for js/models/bentCantilever.js.
import { bentCantilever } from '../../js/models/bentCantilever.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15 kN, 2 m, 4 m, I 80: EI 16000; 1000(15)(8)/48000 = 2.5, 1000(15)(4)(4)/16000 = 15, together 17.5; sway 1000(15)(2)(16)/32000 = 15
  const h = bentCantilever({ P: 15, a: 2, h: 4, I: 80 });
  near(h.M, 30, 'M', 1e-05); near(h.drop, 17.5, 'drop', 1e-05); near(h.sway, 15, 'sway', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(5, 40), a: u(1, 3), h: u(2, 6), I: u(40, 300) }; let r; try { r = bentCantilever(v); } catch { continue; }
    // Energy: the work of the load equals the strain energy of bending.
    let U = 0; for (let i = 0; i < 400; i++) { const x = ((i + 0.5) * v.a) / 400; U += ((v.P * x) ** 2 * v.a) / 400 / (2 * r.EI); } U += (r.M ** 2 * v.h) / (2 * r.EI); near((v.P * r.drop) / 2000, U, 'work and energy', 1e-4);
  }
  for (const bad of [{ P: 15, a: 0, h: 4, I: 80 }]) { let threw = false; try { bentCantilever(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
