// Plane slip surface through the toe of a cut: the plane with the smallest factor of safety.
//   H  height, m;  beta  slope of the cut, phi  friction angle, degrees;  c  cohesion, kPa;  g  unit weight, kN/m^3
// Pure function. Searches all planes flatter than the face, since with cohesion the weakest can be flatter than phi; returns the angle in degrees and its factor of safety.
import { planeSlide } from './planeSlide.js';

export function weakestPlane({ H, beta, c, phi, g }) {
  const FS = (theta) => planeSlide({ H, beta, theta, c, phi, g }).FS; const q = (Math.sqrt(5) - 1) / 2;
  let lo = 0.5; let hi = beta - 1e-6;
  while (hi - lo > 1e-6) { const a = hi - q * (hi - lo); const b = lo + q * (hi - lo); if (FS(a) < FS(b)) hi = b; else lo = a; }
  const theta = (lo + hi) / 2; return { theta, FS: FS(theta) };
}
