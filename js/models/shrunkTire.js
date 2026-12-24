// Thin steel tire shrunk on a wheel that does not give way. E = 200 GPa, 11.7e-6 per degree C.
//   D  diameter of the wheel, d  by how much the tire is smaller, t  thickness of the tire, mm
// Pure function. dT, warming that lets the tire just slip on, degrees C;  s, stress in the tire after cooling, p, pressure on the wheel, MPa.
export function shrunkTire({ D, d, t }) {
  if (!([D, d, t].every((x) => Number.isFinite(x) && x > 0) && d < 0.01 * D && t < 0.1 * D)) throw new RangeError('inputs out of range');
  const Di = D - d; const e = d / Di; const s = 200000 * e; return { Di, dT: e / 11.7e-6, s, p: (2 * s * t) / D };
}
