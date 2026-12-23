// Normally consolidated clay (no cohesion) in a consolidated-undrained triaxial test, from its drained friction angle.
//   s3  cell pressure, kPa;  q  effective friction angle, degrees;  A  pore pressure over deviator stress at failure
// Pure function. Kp;  dev, deviator stress at failure, u, pore pressure, kPa;  qt, friction angle in total stresses, degrees.
export function poreAtFailure({ s3, q, A }) {
  if (!([s3, q, A].every((x) => Number.isFinite(x) && x > 0) && q < 50)) throw new RangeError('inputs out of range');
  const Kp = Math.tan(((45 + q / 2) * Math.PI) / 180) ** 2; const dev = (s3 * (Kp - 1)) / (1 + A * (Kp - 1)); return { Kp, dev, u: A * dev, e3: s3 - A * dev, qt: (Math.asin(dev / (dev + 2 * s3)) * 180) / Math.PI };
}
