// Upright gate held by three level beams that must carry equal loads. Water stands at the top edge.
//   H  height, b  width, m;  water at 9.81 kN/m^3
// Pure function. F, load of each beam, kN;  d1, d2, depths that share the pressure in three equal parts;  y1, y2, y3, depths of the beams, m.
export function threeBeamGate({ H, b }) {
  if (!([H, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = (9.81 * H * H * b) / 6; const d = [0, 1, 2, 3].map((k) => H * Math.sqrt(k / 3)); const [y1, y2, y3] = [1, 2, 3].map((k) => ((2 / 3) * (d[k] ** 3 - d[k - 1] ** 3)) / (d[k] ** 2 - d[k - 1] ** 2)); return { F, d1: d[1], d2: d[2], y1, y2, y3 };
}
