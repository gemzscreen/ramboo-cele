// Largest open tank with a rectangular plan that a given area of plate can make.
//   A  area of the bottom and the four sides, m^2
// Pure function. x, both sides of the plan, m;  h, height, m;  V, m^3.
export function openTankShape({ A }) {
  if (!([A].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = Math.sqrt(A / 3); return { x, h: x / 2, V: (x * x * x) / 2 };
}
