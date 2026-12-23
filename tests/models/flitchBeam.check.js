// Stage 3 checks for js/models/flitchBeam.js.
import { flitchBeam } from '../../js/models/flitchBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 x 300, plates 10 mm, 6 m, 15 kN/m: width 550; I = 1237.5; M = 67.5; timber = 67.5(150)/1237.5 = 8.18181818; steel 163.636364.
  const h = flitchBeam({ b: 150, h: 300, t: 10, L: 6, w: 15 });
  near(h.I, 1237.5, 'I'); near(h.timber, 8.18181818, 'timber'); near(h.steel, 163.636364, 'steel');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(80, 250), h: u(150, 400), t: u(5, 16), L: u(3, 8), w: u(5, 40), n: u(12, 25) }; const r = flitchBeam(v);
    const S = (width) => (width * v.h ** 2) / 6; near(r.timber * S(v.b) + r.steel * S(2 * v.t), r.M * 1e6, 'the two materials share the moment');
  }
  for (const bad of [{ b: 150, h: 300, t: -1, L: 6, w: 15 }]) { let threw = false; try { flitchBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
