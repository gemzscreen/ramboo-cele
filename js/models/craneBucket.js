// Concrete lifted by a crane with a bucket.
//   H  height, m;  up, dn  speeds of the hook, m/min;  f  fixed time of a cycle, min;  q  concrete in the bucket, V  concrete to place, m^3;  m  working minutes in an hour
// Pure function. cyc, min;  N, buckets, the last one may be part full;  T, hours.
export function craneBucket({ H, up, dn, f, q, V, m }) {
  if (!([H, up, dn, f, q, V, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const cyc = H / up + H / dn + f; const N = Math.ceil(V / q - 1e-9); return { cyc, N, T: (N * cyc) / m };
}
