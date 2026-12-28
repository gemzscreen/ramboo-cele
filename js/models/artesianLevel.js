// Well into a confined aquifer that is fed in the hills.
//   x  well from the hills, km;  H  water level where the aquifer is fed, m above the sea;  i  fall of the pressure level, m per km;  w  depth to the shallow ground water, m
// Pure function. g  ground, u  water level in the deep well, table  shallow ground water, m above the sea;  over  u - g, m;  p  pressure at the ground, kPa.
export const groundAt = (x) => 25 + 85 * Math.exp(-x / 2) + 0.15 * x * x;
export function artesianLevel({ x, H, i, w }) {
  if (!([x, H, i, w].every((k) => Number.isFinite(k) && k >= 0))) throw new RangeError('inputs out of range');
  const g = groundAt(x); const u = H - i * x; return { g, u, table: g - w, over: u - g, p: 9.81 * (u - g) };
}
