// Square plate sliding at constant speed down an incline on a thin oil film.
//   b  side (m)   W  weight (N)   theta  slope (deg)   t  film (mm)   mu  viscosity (Pa.s)
// Pure function. Linear velocity profile across the film.
export function plateOnFilm({ b, W, theta, t, mu }) {
  if (![b, W, theta, t, mu].every((x) => Number.isFinite(x) && x > 0) || theta >= 90) throw new RangeError('invalid plate input');
  const a = (theta * Math.PI) / 180;
  const area = b * b; const drive = W * Math.sin(a);
  const tau = drive / area; const V = (tau * (t / 1000)) / mu;
  return { area, drive, tau, V, power: drive * V, sin: Math.sin(a), cos: Math.cos(a) };
}
