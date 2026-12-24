// Light of one small lamp on level ground (inverse square law).
//   I  luminous intensity toward the spot, cd;  h  height, d  level distance, m
// Pure function. s, straight distance, m;  E, light on the ground, lux.
export function workLamp({ I, h, d }) {
  if (!([I, h, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = Math.hypot(h, d); return { s, E: (I * h) / s ** 3 };
}
