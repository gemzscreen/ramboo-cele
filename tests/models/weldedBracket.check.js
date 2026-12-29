// Stage 3 checks for js/models/weldedBracket.js.
import { weldedBracket } from '../../js/models/weldedBracket.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 200 mm welds, e 200, P 80: fd = 200 N/mm; Ip = 200³/6 + 200·150²/2 = 3,583,333; T = 16e6; fx = T·100/Ip = 446.512, fy = T·75/Ip = 334.884; f = √(446.512² + 534.884²) = 696.75; 6 mm: 0.45·482·0.707·6 = 920.09 N/mm
  const h = weldedBracket({ e: 200, P: 80, Lw: 200, w: 6 }); near(h.f, 696.75, 'force', 1e-4); near(h.strength, 920.0898, 'strength'); near(h.need, 4.5436, 'leg', 1e-4);
  for (let i = 0; i < runs; i++) { const v = { e: u(100, 300), P: u(10, 200), Lw: u(100, 400), w: u(5, 12) }; const r = weldedBracket(v); near(weldedBracket({ ...v, P: r.most }).used, 1, 'most load'); near(weldedBracket({ ...v, w: r.need }).used, 1, 'needed leg'); }
  let threw = false; try { weldedBracket({ e: 200, P: 80, Lw: 200, w: 0 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
