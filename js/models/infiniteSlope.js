// Infinite slope of c-phi soil over rock, failure plane along the rock surface.
//   H  vertical thickness (m)   beta  slope (deg)   c  cohesion (kPa)   phi  friction angle (deg)
//   gamma, gsat  moist and saturated unit weight (kN/m3); water 9.81 kN/m3
// Pure function. Seepage case: flow parallel to the slope, water table at the surface.
export function infiniteSlope({ H, beta, c, phi, gamma, gsat }) {
  if (![H, beta, c, phi, gamma, gsat].every((x) => Number.isFinite(x) && x > 0) || beta <= phi || beta >= 90 || gsat <= 9.81) throw new RangeError('invalid slope input (the slope must be steeper than phi)');
  const rad = Math.PI / 180; const sb = Math.sin(beta * rad); const cb = Math.cos(beta * rad);
  const tb = Math.tan(beta * rad); const tp = Math.tan(phi * rad);
  const sigma = gamma * H * cb * cb; const tau = gamma * H * sb * cb; const strength = c + sigma * tp;
  const Hcr = c / (gamma * cb * cb * (tb - tp));
  const sigmaW = (gsat - 9.81) * H * cb * cb; const tauW = gsat * H * sb * cb; const strengthW = c + sigmaW * tp;
  return { cb, tb, tp, sigma, tau, strength, FS: strength / tau, Hcr, sigmaW, tauW, strengthW, FSw: strengthW / tauW };
}
