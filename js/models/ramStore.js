// Store of pressure water: a loaded ram that stands on the water of a cylinder.
//   D  diameter of the ram, mm;  W  load with the ram, kN;  s  stroke, m;  t  time to sink through the stroke, s;  E  efficiency of the machine that is driven, percent
// Pure function. p, pressure, kPa;  h, the same as a height of water, m;  J, energy stored, kJ;  P, useful power, kW.
export function ramStore({ D, W, s, t, E }) {
  if (!([D, W, s, t, E].every((x) => Number.isFinite(x) && x > 0) && E <= 100)) throw new RangeError('inputs out of range');
  const p = W / ((Math.PI * (D / 1000) ** 2) / 4); return { p, h: p / 9.81, J: W * s, P: (W * s * E) / (100 * t) };
}
