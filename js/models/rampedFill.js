// Settlement of clay under a fill that is raised evenly during tc months; the whole load is taken to come at tc/2.
//   S  final settlement, mm;  H  longest way of the water, m;  cv  m^2 per year;  tc  months;  t  months since the start, t > tc
// Pure function. Tv;  U, consolidation, % (T = pi U^2/4 below 60%);  d, settlement still to come, mm;  t90, months from the start to 90%.
export function rampedFill({ S, H, cv, tc, t }) {
  if (!([S, H, cv, tc, t].every((x) => Number.isFinite(x) && x > 0) && t > tc)) throw new RangeError('inputs out of range');
  const Tv = (cv * (t - tc / 2)) / 12 / (H * H); const U = 200 * Math.sqrt(Tv / Math.PI); if (U > 60) throw new RangeError('beyond 60%'); return { Tv, U, d: S * (1 - U / 100), t90: (12 * 0.848 * H * H) / cv + tc / 2 };
}
