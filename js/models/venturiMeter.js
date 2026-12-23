// Horizontal Venturi meter with water.
//   D1, D2  pipe and throat diameters, mm;  dp  pressure drop to the throat, kPa;  C  discharge coefficient
// Pure function. h in m of water, V2 (no losses) in m/s, Q in L/s.
export function venturiMeter({ D1, D2, dp, C }) {
  if (!([D1, D2, dp, C].every((x) => Number.isFinite(x) && x > 0) && D2 < D1)) throw new RangeError('inputs out of range');
  const h = dp / 9.81; const beta = D2 / D1; const V2 = Math.sqrt((2 * 9.81 * h) / (1 - beta ** 4)); const A2 = (Math.PI * (D2 / 1000) ** 2) / 4;
  return { h, beta, V2, A2, ideal: 1000 * A2 * V2, Q: 1000 * C * A2 * V2 };
}
