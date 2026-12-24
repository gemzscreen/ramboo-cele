// Ball that closes a round hole in the floor of a tank; air below.
//   D  ball, d  hole, mm;  H  water above the floor, m;  s  specific gravity of the ball
// Pure function. V, volume of the ball above the floor, L;  F, push of the water on the ball, downward, P, pull that lifts it, N.  Neglects the thickness of the floor.
export function ballPlug({ D, d, H, s }) {
  if (!([D, d, H, s].every((x) => Number.isFinite(x) && x > 0) && d < D && H > D / 1000)) throw new RangeError('inputs out of range');
  const R = D / 2000; const a = d / 2000; const x = Math.sqrt(R * R - a * a); const c = R - x; const cap = (Math.PI * c * c * (3 * R - c)) / 3; const all = (4 * Math.PI * R ** 3) / 3; const V = all - cap; const F = 9810 * (Math.PI * a * a * H - V); return { x, c, cap: 1000 * cap, all: 1000 * all, V: 1000 * V, F, W: 9810 * s * all, P: F + 9810 * s * all };
}
