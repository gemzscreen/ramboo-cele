// Long settling basin with an even flow.
//   Q  flow, m^3 per day;  L  length, W  width, y  depth, m;  S  specific gravity of the grains;  nu  viscosity of the water, 10^-6 m^2/s
// Pure function. t, time in the basin, h;  v, slowest settling speed that is surely caught, m per day;  d, size of a round grain with that speed (Stokes), mm.
export function settlingBasin({ Q, L, W, y, S, nu }) {
  if (!([Q, L, W, y, S, nu].every((x) => Number.isFinite(x) && x > 0) && S > 1)) throw new RangeError('inputs out of range');
  const v = Q / (L * W); const d = 1000 * Math.sqrt((18 * nu * 1e-6 * (v / 86400)) / (9.81 * (S - 1))); return { t: (24 * L * W * y) / Q, v, d };
}
