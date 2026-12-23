// Lot with corners A (0, 0), B (xb, 0), C and D in counterclockwise order, x to the east and y to the north, m.
// Pure function. area, m^2;  perimeter, m;  sides [{ from, to, L, bearing }];  half, the point that a line from A must reach to cut the lot into equal halves, with its side, or null when the lot bends inward at D.
export function lotOfFour({ xb, xc, yc, xd, yd }) {
  const P = [[0, 0], [xb, 0], [xc, yc], [xd, yd]]; if (![xb, xc, yc, xd, yd].every(Number.isFinite) || !(xb > 0 && yc > 0 && yd > 0)) throw new RangeError('inputs out of range');
  const area = P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % 4]; return s + x * v - u * y; }, 0) / 2; if (!(area > 0)) throw new RangeError('corners out of order');
  const name = 'ABCD'; const sides = P.map(([x, y], i) => { const [u, v] = P[(i + 1) % 4]; const E = u - x; const N = v - y; const q = (Math.atan2(Math.abs(E), Math.abs(N)) * 180) / Math.PI;
    return { from: name[i], to: name[(i + 1) % 4], L: Math.hypot(E, N), bearing: q < 0.05 ? `due ${N > 0 ? 'north' : 'south'}` : q > 89.95 ? `due ${E > 0 ? 'east' : 'west'}` : `${N > 0 ? 'N' : 'S'} ${q.toFixed(1)}° ${E > 0 ? 'E' : 'W'}` }; });
  const first = (xb * yc) / 2; const second = (xc * yd - xd * yc) / 2; let half = null; const go = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
  if (second > 0) half = first >= area / 2 ? { side: 'BC', at: go(P[1], P[2], area / 2 / first), from: 'B', d: (sides[1].L * area) / 2 / first } : { side: 'CD', at: go(P[2], P[3], (area / 2 - first) / second), from: 'C', d: (sides[2].L * (area / 2 - first)) / second };
  return { P, area, perimeter: sides.reduce((s, q) => s + q.L, 0), sides, half };
}
