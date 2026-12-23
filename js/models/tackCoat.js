// Asphalt emulsion sprayed on a road before an overlay.
//   W  width, m;  L  length, km;  q  residue wanted, L/m^2;  s  residue in the emulsion, percent;  k  water added for each part of emulsion
// Pure function. E, emulsion, L;  mix, diluted emulsion to spray, L;  rate, L/m^2 of the diluted emulsion.
export function tackCoat({ W, L, q, s, k }) {
  if (!([W, L, q, s].every((x) => Number.isFinite(x) && x > 0) && k >= 0 && s < 100)) throw new RangeError('inputs out of range');
  const E = (1000 * W * L * q) / (s / 100); return { E, mix: E * (1 + k), rate: (q / (s / 100)) * (1 + k) };
}
