// Thin channel loaded across its web: flange forces, shear center, stress from twisting.
//   b  flange from the middle of the web, h  between the middles of the flanges, tf, tw  thicknesses, mm;  V  shear, kN
// Pure function. I, 10^6 mm^4;  H, force along each flange, kN;  e, distance of the shear center from the middle of the web, mm;  T, torque when the load acts in the web, N m;  J, 10^3 mm^4;  q, largest shear stress from this torque, MPa.
export function channelTwist({ b, h, tf, tw, V }) {
  if (!([b, h, tf, tw, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const I = (tw * h ** 3) / 12 + (b * tf * h * h) / 2; const H = (V * b * b * tf * h) / (4 * I); const e = (H * h) / V; const T = V * e; const J = (2 * b * tf ** 3 + h * tw ** 3) / 3; return { I: I / 1e6, H, e, T, J: J / 1000, q: (1000 * T * Math.max(tf, tw)) / J };
}
