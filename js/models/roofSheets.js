// Rolls of roofing sheet with laps on two sides.
//   A  roof, m^2;  w  width, l  length of a roll, m;  s  side lap, e  end lap, mm;  p  allowance for cutting, %
// Pure function. a, area that a roll covers, m^2;  n, rolls (whole number).
export function roofSheets({ A, w, l, s, e, p }) {
  if (!([A, w, l, s, e].every((x) => Number.isFinite(x) && x > 0) && p >= 0 && s < 1000 * w && e < 1000 * l)) throw new RangeError('inputs out of range');
  const a = (w - s / 1000) * (l - e / 1000); const x = (A * (1 + p / 100)) / a; return { a, x, n: Math.ceil(x - 1e-9), plain: Math.ceil(A / (w * l) - 1e-9) };
}
