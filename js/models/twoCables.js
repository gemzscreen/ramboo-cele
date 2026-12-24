// Load that hangs from two cables tied to a ceiling.
//   W  kN;  a, b  angles of the left and the right cable with the level, degrees;  c  strength of each cable, kN
// Pure function. T1, left, T2, right, kN;  Wm, largest load, kN.
export function twoCables({ W, a, b, c }) {
  if (!([W, a, b, c].every((x) => Number.isFinite(x) && x > 0) && a < 90 && b < 90)) throw new RangeError('inputs out of range');
  const f = Math.PI / 180; const s = Math.sin((a + b) * f); const T1 = (W * Math.cos(b * f)) / s; const T2 = (W * Math.cos(a * f)) / s; return { T1, T2, Wm: (W * c) / Math.max(T1, T2) };
}
