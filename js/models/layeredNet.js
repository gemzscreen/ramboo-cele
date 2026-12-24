// Seepage below a dam in soil that lets water through more easily along its layers: flow net on a section with shorter level lengths.
//   B  base of the dam, h  head, m;  kh, kv  permeability along and across the layers, m/day;  Nf, Nd  flow channels and drops
// Pure function. b, length at which the base is drawn, m;  k, equal permeability, m/day;  q, m^3/day for 1 m of dam.
export function layeredNet({ B, h, kh, kv, Nf, Nd }) {
  if (!([B, h, kh, kv, Nf, Nd].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = Math.sqrt(kh * kv); return { b: B * Math.sqrt(kv / kh), k, q: (k * h * Nf) / Nd };
}
