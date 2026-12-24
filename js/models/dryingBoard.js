// Width of a board that dries: wood shrinks only below the fiber saturation point of 30%.
//   W  width, mm;  M1, M2  water content before and after, %;  S  shrinkage from 30% to bone dry, %
// Pure function. M, drop that counts, %;  d, loss of width, W2, new width, mm.
export function dryingBoard({ W, M1, M2, S }) {
  if (!([W, M1, M2, S].every((x) => Number.isFinite(x) && x > 0) && M2 < 30 && M2 < M1)) throw new RangeError('inputs out of range');
  const M = Math.min(M1, 30) - M2; const d = (W * S * M) / 3000; return { M, d, W2: W - d };
}
