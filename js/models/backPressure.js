// Drained triaxial test on a soil without cohesion, with water pressure kept in the pores.
//   s3  cell pressure, u  back pressure, q  added axial stress at failure, t  another cell pressure, kPa
// Pure function. e3, e1, effective principal stresses at failure, kPa;  f, friction angle, degrees;  q2, added stress at failure with the cell pressure t, kPa.
export function backPressure({ s3, u, q, t }) {
  if (!([s3, u, q, t].every((x) => Number.isFinite(x) && x > 0) && u < s3 && u < t)) throw new RangeError('inputs out of range');
  const e3 = s3 - u; const e1 = e3 + q; return { e3, e1, f: (Math.asin(q / (e1 + e3)) * 180) / Math.PI, q2: (q * (t - u)) / e3 };
}
