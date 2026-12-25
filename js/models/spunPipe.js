// Fresh concrete (2400 kg/m^3) as a liquid in a turning steel form, gravity neglected.
//   D  inside diameter, s  thickness of the form, t  thickness of the concrete, mm;  n  speed, rpm
// Pure function. w, rad/s;  a, acceleration at the form over 9.81 m/s^2;  p, pressure on the form, kPa;  f, stress in the form, MPa.
export function spunPipe({ D, t, n, s }) {
  if (!([D, t, n, s].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D)) throw new RangeError('inputs out of range');
  const w = (n * Math.PI) / 30; const R = D / 2000; const p = (2.4 * w * w * (R * R - (R - t / 1000) ** 2)) / 2; return { w, a: (w * w * R) / 9.81, p, f: (p * D) / (2000 * s) };
}
