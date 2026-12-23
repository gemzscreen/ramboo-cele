// Stage 3 checks for js/models/lotOfFour.js.
import { lotOfFour } from '../../js/models/lotOfFour.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (0,0), (40,0), (45,30), (5,25): 2A = 0 + 1200 + (1125 - 150) + 0 = 2175; half on BC: 543.75 of 600
  const h = lotOfFour({ xb: 40, xc: 45, yc: 30, xd: 5, yd: 25 });
  near(h.area, 1087.5, 'area'); near(h.half.d, (Math.hypot(5, 30) * 543.75) / 600, 'half'); near(h.sides[3].L, Math.hypot(5, 25), 'side'); if (h.sides[1].bearing !== 'N 9.5° E' || h.half.side !== 'BC') failures.push(`bearing ${h.sides[1].bearing}`);
  for (let i = 0; i < runs; i++) {
    const v = { xb: u(20, 60), xc: u(24, 60), yc: u(12, 36), xd: u(-8, 12), yd: u(12, 36) }; const r = lotOfFour(v);
    // Area by strips from south to north, and the halves by corners
    let A = 0; const N = 6000; const top = Math.max(v.yc, v.yd); for (let j = 0; j < N; j++) { const y = ((j + 0.5) * top) / N; const cuts = []; r.P.forEach(([x1, y1], k) => { const [x2, y2] = r.P[(k + 1) % 4]; if ((y1 <= y) !== (y2 <= y)) cuts.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)); }); cuts.sort((a, b) => a - b); for (let k = 0; k + 1 < cuts.length; k += 2) A += ((cuts[k + 1] - cuts[k]) * top) / N; } near(A, r.area, 'strips', 1e-3);
    if (r.half) { const cut = r.half.side === 'BC' ? [r.P[0], r.P[1], r.half.at] : [r.P[0], r.P[1], r.P[2], r.half.at]; const a = cut.reduce((s, [x, y], k) => { const [p, q] = cut[(k + 1) % cut.length]; return s + x * q - p * y; }, 0) / 2; near(a, r.area / 2, 'half'); }
  }
  for (const bad of [{ xb: 0, xc: 45, yc: 30, xd: 5, yd: 25 }]) { let threw = false; try { lotOfFour(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
