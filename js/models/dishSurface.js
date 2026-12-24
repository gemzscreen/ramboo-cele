// Area of a dish made by turning a parabola about its axis.
//   D  width at the rim, h  depth, m
// Pure function. S, area of the surface, m^2;  flat, area of the opening, m^2.
export function dishSurface({ D, h }) {
  if (!([D, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = D / 2; return { R, S: ((Math.PI * R) / (6 * h * h)) * ((R * R + 4 * h * h) ** 1.5 - R ** 3), flat: Math.PI * R * R };
}
