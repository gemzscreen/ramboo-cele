// Round gate in a vertical wall, on a horizontal shaft across its middle, with water on one side.
//   D  diameter, m;  y  depth of the shaft, m
// Pure function. F in kN;  e, center of pressure below the shaft, mm;  M, moment on the shaft, kN·m.
export function roundGate({ D, y }) {
  if (!([D, y].every((x) => Number.isFinite(x) && x > 0) && y >= D / 2)) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const F = 9.81 * y * A; const e = (1000 * D * D) / (16 * y); return { A, F, e, M: (F * e) / 1000 };
}
