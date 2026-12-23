// Flow net for soil that lets water through more easily along its beds than across them.
//   kh, kv  permeability along and across the beds, 1e-6 m/s;  B  width of the base, m;  H  head lost, m;  Nf, Nd  flow channels and drops;  j  drops passed to reach a point;  z  depth of the point below the tail water, m
// Pure function. a, factor for horizontal lengths;  Bt, drawn width, m;  k, equivalent permeability, m/s;  q, m^3 per day per meter;  p, water pressure at the point, kPa.
export function squeezedNet({ kh, kv, B, H, Nf, Nd, j, z }) {
  if (!([kh, kv, B, H, Nf, Nd, z].every((x) => Number.isFinite(x) && x > 0) && j >= 0 && j <= Nd)) throw new RangeError('inputs out of range');
  const a = Math.sqrt(kv / kh); const k = Math.sqrt(kh * kv) * 1e-6; return { a, Bt: a * B, k, q: (86400 * k * H * Nf) / Nd, p: 9.81 * (H * (1 - j / Nd) + z) };
}
