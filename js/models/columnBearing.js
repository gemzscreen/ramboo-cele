// Column that stands on a footing: bearing of the concrete (NSCP 2015 section 422.8) and dowels.
//   c  side of the square column, mm;  B  side of the square footing, mm;  h  its depth, mm;  fc, ff  strength of column and footing, MPa;  fy  MPa;  P  factored load, kN
// Pure function. col, foot, design bearing strengths, kN;  k = sqrt(A2/A1), not over 2, A2 spreads 2 across to 1 down;  As, dowel area, mm^2: for the load beyond the weaker one, and at least 0.005 Ag.
export function columnBearing({ c, B, h, fc, ff, fy, P }) {
  if (!([c, B, h, fc, ff, fy, P].every((x) => Number.isFinite(x) && x > 0) && B >= c)) throw new RangeError('inputs out of range');
  const A1 = c * c; const side = Math.min(B, c + 4 * h); const k = Math.min(2, side / c); const col = (0.65 * 0.85 * fc * A1) / 1000; const foot = (0.65 * 0.85 * ff * A1 * k) / 1000; const weak = Math.min(col, foot); const need = Math.max(0, ((P - weak) * 1000) / (0.65 * fy)); return { A1, k, col, foot, weak, need, least: 0.005 * A1, As: Math.max(need, 0.005 * A1) };
}
