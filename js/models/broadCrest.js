// Broad-crested weir with critical flow on its crest, no losses, still water upstream.
//   L  crest across the flow, m;  H  water level upstream above the crest, m;  Q2  another flow, m^3/s
// Pure function. yc, m;  V, m/s;  Q, m^3/s;  H2, level for the other flow, m.
export function broadCrest({ L, H, Q2 }) {
  if (!([L, H, Q2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const yc = (2 * H) / 3; const V = Math.sqrt(9.81 * yc); return { yc, V, Q: L * yc * V, H2: 1.5 * Math.cbrt((Q2 / L) ** 2 / 9.81) };
}
