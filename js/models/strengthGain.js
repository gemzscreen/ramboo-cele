// Undrained strength of clay from its stress history: su = 0.22 s OCR^0.8.
//   p0  effective stress now, pc  largest effective stress of the past, dq  pressure of a wide fill, kPa
// Pure function. O, overconsolidation ratio;  su, strength now, su2, after full consolidation under the fill, kPa;  O2, ratio then;  gain, %.
export function strengthGain({ p0, pc, dq }) {
  if (!([p0, pc, dq].every((x) => Number.isFinite(x) && x > 0) && pc >= p0)) throw new RangeError('inputs out of range');
  const f = (s) => { const O = Math.max(pc / s, 1); return [O, 0.22 * s * O ** 0.8]; }; const [O, su] = f(p0); const [O2, su2] = f(p0 + dq); return { O, su, O2, su2, gain: 100 * (su2 / su - 1) };
}
