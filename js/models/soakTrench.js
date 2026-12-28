// Drain field: a trench of gravel, 0.6 m wide, that lets the water of a septic tank into the soil.
//   Q  water, L a day;  s  what the soil takes, L/m² a day;  L  length of the trenches, m;  g  ground water below the bottom of the trench, m
// Pure function. need  length that takes the water with its bottom alone, m;  wet  share of the bottom in use;  h  water that stands in the trench, m (the sides then help).
export function soakTrench({ Q, s, L, g }) {
  if (!([Q, s, L, g].every((x) => Number.isFinite(x) && x >= 0) && Q > 0 && s > 0 && L > 0)) throw new RangeError('inputs out of range');
  const need = Q / s / 0.6; const width = Q / s / L; return { need, wet: Math.min(1, need / L), h: Math.max(0, (width - 0.6) / 2), g };
}
