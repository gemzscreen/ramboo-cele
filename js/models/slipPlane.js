// Triaxial sample whose slip plane was measured.
//   s  cell pressure, q  added axial stress, kPa;  o  angle of the plane with the horizontal, degrees
// Pure function. f, friction angle, degrees;  c, cohesion, T, shear stress and N, normal stress on the plane, kPa.
export function slipPlane({ s, q, o }) {
  if (!([s, q, o].every((x) => Number.isFinite(x)) && s > 0 && q > 0 && o > 45 && o < 80)) throw new RangeError('inputs out of range');
  const a = (o * Math.PI) / 180; const f = 2 * o - 90; const k = Math.tan(a); const c = (s + q - s * k * k) / (2 * k); if (c < 0) throw new RangeError('no cohesion left'); return { f, c, T: (q / 2) * Math.sin(2 * a), N: s + q * Math.cos(a) ** 2 };
}
