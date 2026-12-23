// Two axles a fixed distance apart crossing a simple span.
//   L  span (m)   P1  heavier axle   P2  lighter axle (kN)   s  distance between them (m)
// Pure function. The largest moment is under the heavier axle when midspan lies halfway between it and the resultant.
export function movingAxles({ L, P1, P2, s }) {
  if (![L, P1, P2, s].every((x) => Number.isFinite(x) && x > 0) || P2 >= P1 || s >= L) throw new RangeError('invalid axle input');
  const R = P1 + P2; const e = (P2 * s) / R; const x = L / 2 - e / 2;
  if (x + s > L) throw new RangeError('the second axle would be off the span');
  return { R, e, x, Vmax: P1 + (P2 * (L - s)) / L, M: (R * (L - e) ** 2) / (4 * L), Msingle: (P1 * L) / 4 };
}
