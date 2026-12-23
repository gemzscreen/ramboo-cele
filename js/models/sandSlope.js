// Long slope of clean sand, without cohesion, dry and with water seeping along it up to the surface.
//   b  slope, degrees;  phi  friction, degrees;  gs  saturated unit weight, kN/m^3;  F  factor of safety wanted
// Pure function. Fd, dry;  k, buoyant over saturated unit weight;  Fw, with seepage;  bmax, steepest slope with seepage for the factor F, degrees.
export function sandSlope({ b, phi, gs, F }) {
  if (!([b, phi, F].every((x) => Number.isFinite(x) && x > 0) && gs > 9.81)) throw new RangeError('inputs out of range');
  const q = Math.PI / 180; const Fd = Math.tan(phi * q) / Math.tan(b * q); const k = (gs - 9.81) / gs; return { Fd, k, Fw: k * Fd, bmax: Math.atan((k * Math.tan(phi * q)) / F) / q };
}
