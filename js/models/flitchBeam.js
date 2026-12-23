// Timber beam with a full-depth steel plate bolted to each side, simply supported, uniform load.
//   b, h  timber, mm;  t  thickness of each plate, mm;  L  span, m;  w  load, kN/m;  n  Es/Ew
// Pure function. I, of the section turned into timber, in 10^6 mm^4; M in kN.m; stresses in MPa.
export function flitchBeam({ b, h, t, L, w, n = 20 }) {
  if (![b, h, t, L, w, n].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const width = b + 2 * n * t; const I = (width * h ** 3) / 12 / 1e6; const M = (w * L * L) / 8; const timber = (M * (h / 2)) / I;
  return { width, I, M, timber, steel: n * timber };
}
