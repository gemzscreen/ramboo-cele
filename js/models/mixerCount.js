// Site mixers for a pour that must end in time.
//   V  concrete, m^3;  H  hours;  b  mixed concrete of one batch, L;  c  minutes for a batch;  e  working minutes, percent
// Pure function. o, output of one mixer, m^3/h;  N, mixers needed.
export function mixerCount({ V, H, b, c, e }) {
  if (!([V, H, b, c, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const o = ((b / 1000) * 60 * e) / (100 * c); const x = V / (o * H); return { o, x, N: Math.ceil(x - 1e-9) };
}
