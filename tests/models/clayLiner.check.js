// Stage 3 checks for js/models/clayLiner.js.
import { clayLiner } from '../../js/models/clayLiner.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m, 0.3 m of water: i = 1.5; 0.864(1.5) = 1.296; 0.4(0.6)/(1.5 x 10^-9 x 31 536 000) = 5.0736; 0.864(0.3)/0.216 = 1.2
  const h = clayLiner({ t: 0.6, h: 0.3, k: 1, ne: 0.4, Qm: 1.08 });
  near(h.Q, 1.296, 'Q', 1e-05); near(h.T, 5.073566717402334, 'T', 1e-05); near(h.tm, 1.2, 'tm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(0.5, 1.5), h: u(0.2, 0.6), k: u(0.4, 1), ne: u(0.2, 0.4), Qm: u(0.9, 2) }; let r; try { r = clayLiner(v); } catch { continue; }
    near(clayLiner({ ...v, t: r.tm }).Q, v.Qm, 'least thickness'); near((r.Q * r.T * 365) / 10000, v.ne * v.t, 'the pores filled once');
  }
  for (const bad of [{ t: 0.6, h: 0.3, k: 2, ne: 0.4, Qm: 1.08 }]) { let threw = false; try { clayLiner(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
