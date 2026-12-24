// Hydraulic jack worked by a lever.
//   W  load on the large piston, kN;  D, d  piston diameters, mm;  c  pin of the small piston to the pivot, L  hand to the pivot, mm;  n  strokes of s mm
// Pure function. p, oil pressure, kPa;  f, force on the small piston, N;  P, force of the hand, N;  up, rise of the load in n strokes, mm.
export function leverJack({ W, D, d, c, L, n, s }) {
  if (!([W, D, d, c, L, n, s].every((x) => Number.isFinite(x) && x > 0) && D > d && L > c)) throw new RangeError('inputs out of range');
  const k = (d / D) ** 2; const f = 1000 * W * k; return { p: W / ((Math.PI / 4) * (D / 1000) ** 2), k, f, P: (f * c) / L, up: n * s * k };
}
