// Pipe between two tanks: least diameter for a wanted flow, and the flow of the pipe that is bought. Friction only.
//   Q  wanted flow, L/s;  L  length, h  difference of the water levels, m;  f  Darcy friction factor;  B  diameter bought, mm
// Pure function. D, least diameter, mm;  q, flow of the pipe bought, L/s;  v, its speed, m/s;  n, head lost in it at the wanted flow, m.
export function pipeToChoose({ Q, L, h, f, B }) {
  if (!([Q, L, h, f, B].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = 1000 * ((8 * f * L * (Q / 1000) ** 2) / (Math.PI ** 2 * 9.81 * h)) ** 0.2; const v = Math.sqrt((2 * 9.81 * h * B) / (1000 * f * L)); const q = (1000 * v * Math.PI * (B / 1000) ** 2) / 4; const w = Q / 1000 / ((Math.PI * (B / 1000) ** 2) / 4); return { D, v, q, n: (f * L * w * w) / ((2 * 9.81 * B) / 1000) };
}
