// Glued joint that crosses a pulled timber at an angle with its length.
//   P  kN;  b, h  mm;  q  angle of the joint with the length, degrees;  ta, sa  allowable shear and tension of the glue, MPa
// Pure function. t, shear, s, tension on the joint, MPa;  Pt, Ps, loads for each limit, Pa, the smaller, kN.
export function slantJoint({ P, b, h, q, ta, sa }) {
  if (!([P, b, h, q, ta, sa].every((x) => Number.isFinite(x) && x > 0) && q < 90)) throw new RangeError('inputs out of range');
  const f = (q * Math.PI) / 180; const p = (1000 * P) / (b * h); const n = Math.sin(f) ** 2; const c = Math.sin(f) * Math.cos(f); const Pt = (ta * b * h) / (1000 * c); const Ps = (sa * b * h) / (1000 * n); return { p, t: p * c, s: p * n, Pt, Ps, Pa: Math.min(Pt, Ps) };
}
