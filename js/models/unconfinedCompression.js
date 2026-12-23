// Unconfined compression test on a clay cylinder.
//   D, H  diameter and height (mm)   dH  shortening at failure (mm)   P  axial load at failure (N)
// Pure function. The volume stays constant, so the area grows: A = A0/(1 - strain).
export function unconfinedCompression({ D, H, dH, P }) {
  if (![D, H, dH, P].every((x) => Number.isFinite(x) && x > 0) || dH >= H) throw new RangeError('invalid test input');
  const A0 = (Math.PI / 4) * D * D; const strain = dH / H; const A = A0 / (1 - strain); const qu = (P / A) * 1000;
  return { A0, strain, A, qu, cu: qu / 2 };
}
