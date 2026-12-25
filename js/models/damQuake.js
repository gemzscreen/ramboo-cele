// Extra (hydrodynamic) water pressure on the vertical face of a dam in an earthquake, by Westergaard.
//   h  depth of the water, y  depth of the point, m;  k  horizontal earthquake coefficient
// Pure function. p, extra pressure at y, kPa;  P, extra force on 1 m, kN;  Ms, moment of the still water about the base, kN m, M, of all the water, MN m.
export function damQuake({ h, k, y }) {
  if (!([h, k, y].every((x) => Number.isFinite(x) && x > 0) && y <= h)) throw new RangeError('inputs out of range');
  const P = (7 * k * 9.81 * h * h) / 12; const Ms = (9.81 * h ** 3) / 6; return { p: 0.875 * k * 9.81 * Math.sqrt(h * y), P, Ms, M: (Ms + 0.4 * P * h) / 1000 };
}
