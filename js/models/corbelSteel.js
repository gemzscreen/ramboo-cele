// Corbel cast with its column, normal-weight concrete (NSCP 2015 section 416.5, phi = 0.75).
//   V  factored load, N  factored outward pull, kN;  a  load from the column, d  effective depth, h  depth, b  width, mm;  fc, fy  MPa
// Pure function. Vmax, largest design shear allowed, kN;  Avf, shear-friction steel, An, steel for the pull, Af, steel for the moment with an arm of 0.9d, As1, As2, As3, the three demands, Asc, main steel, mm^2.
export function corbelSteel({ V, N, a, d, h, b, fc, fy }) {
  if (!([V, N, a, d, h, b, fc, fy].every((x) => Number.isFinite(x) && x > 0) && d < h && a <= d && N <= V)) throw new RangeError('inputs out of range');
  const A = b * d; const Vmax = (0.75 * Math.min(0.2 * fc, 3.3 + 0.08 * fc, 11) * A) / 1000; const Avf = (1000 * V) / (0.75 * 1.4 * fy); const An = (1000 * N) / (0.75 * fy); const Mu = (V * a + N * (h - d)) / 1000; const Af = (1e6 * Mu) / (0.75 * fy * 0.9 * d); const As1 = Af + An; const As2 = (2 * Avf) / 3 + An; const As3 = (0.04 * fc * A) / fy; return { Vmax, Avf, An, Mu, Af, As1, As2, As3, Asc: Math.max(As1, As2, As3) };
}
