// Cut slope with a plane slip surface through the toe (Culmann).
//   H  height, m;  beta  slope of the cut, theta  slope of the plane studied, degrees
//   c  cohesion, kPa;  phi  friction angle, degrees;  g  unit weight, kN/m^3
// Pure function. W weight of the wedge, kN/m; FS on the plane studied; Hcr critical height on the worst plane, m.
export function planeSlide({ H, beta, theta, c, phi, g }) {
  if (![H, beta, theta, c, phi, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(theta < beta && phi < beta && beta <= 90)) throw new RangeError('the plane and the friction angle must be flatter than the face');
  const r = Math.PI / 180; const sb = Math.sin(beta * r); const st = Math.sin(theta * r);
  const W = (0.5 * g * H * H * Math.sin((beta - theta) * r)) / (sb * st); const L = H / st; const N = W * Math.cos(theta * r); const T = W * st;
  return { W, L, N, T, FS: (c * L + N * Math.tan(phi * r)) / T, worst: (beta + phi) / 2, Hcr: (4 * c * sb * Math.cos(phi * r)) / (g * (1 - Math.cos((beta - phi) * r))) };
}
