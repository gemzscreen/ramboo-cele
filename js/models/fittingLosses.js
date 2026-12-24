// Short pipe between two tanks with losses at the fittings.
//   H  difference of the water levels, L  length, m;  D  mm;  f  Darcy friction factor;  kv  valve;  kb  each of two bends;  0.5 at the entrance, 1 at the exit;  g = 9.81
// Pure function. K, sum of all losses in velocity heads;  v, m/s;  Q, L/s;  hv, head lost at the valve, m.
export function fittingLosses({ H, L, D, f, kv, kb }) {
  if (!([H, L, D, f, kv, kb].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const kf = (f * L * 1000) / D; const K = kf + 0.5 + kv + 2 * kb + 1; const v = Math.sqrt((2 * 9.81 * H) / K); return { kf, K, v, Q: (1000 * v * Math.PI * D * D) / 4e6, hv: (kv * H) / K };
}
