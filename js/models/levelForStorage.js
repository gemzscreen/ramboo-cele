// Level for a wanted storage by inverse interpolation: parabola through three equal steps of level.
//   h  step, m;  S0, S1, S2  storage at the levels 0, h, 2h;  S  wanted storage, thousand m^3
// Pure function. a, first difference, b, second difference;  s, steps from the lowest level;  z, height above it, m.
export function levelForStorage({ h, S0, S1, S2, S }) {
  if (!([h, S0, S1, S2, S].every((x) => Number.isFinite(x) && x > 0) && S0 < S1 && S1 < S && S < S2 && S2 - 2 * S1 + S0 > 0)) throw new RangeError('inputs out of range');
  const a = S1 - S0; const b = S2 - 2 * S1 + S0; const p = b / 2; const q = a - b / 2; const s = (-q + Math.sqrt(q * q + 4 * p * (S - S0))) / (2 * p); return { a, b, p, q, s, z: s * h };
}
