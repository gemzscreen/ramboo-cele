// Stage 3 checks for js/models/platePunch.js.
import { platePunch } from '../../js/models/platePunch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 6 m, 200 mm, 400 mm, 2.4 kPa: d = 164; 1.2·6.3 + 3.84 = 11.4 kPa; bo = 2256; Vu = 11.4(36 − 0.318096) = 406.774; 0.75·0.33·5.291503·2256·164 = 484.549 kN
  const h = platePunch({ l: 6, h: 200, c: 400, q: 2.4 }); near(h.Vu, 406.7737, 'Vu', 1e-6); near(h.strength, 484.549, 'strength', 1e-4); near(h.least, 169.697, 'least', 1e-5);
  for (let i = 0; i < runs; i++) { const v = { l: u(4, 9), h: u(150, 350), c: u(250, 800), q: u(1.9, 7) }; const r = platePunch(v); near(r.Vu + r.wu * (r.bo / 4000) ** 2, r.wu * v.l ** 2, 'whole panel'); if (r.vc > 0.33 * Math.sqrt(28) + 1e-9) failures.push('stress above the limit'); }
  let threw = false; try { platePunch({ l: 6, h: 20, c: 400, q: 2 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
