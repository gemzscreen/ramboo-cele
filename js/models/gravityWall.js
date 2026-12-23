// Concrete gravity wall with a vertical back against level dry sand (Rankine), front face sloping. Unit length, concrete 23.5 kN/m^3.
//   b, B  widths at the top and at the base, m;  H  height, m;  g  unit weight of the sand, kN/m^3;  phi  its friction angle, degrees;  mu  friction coefficient at the base
// Pure function. FSo, FSs against overturning about the toe and sliding; e in m; qmax in kPa. Earth in front is neglected.
export function gravityWall({ b, B, H, g, phi, mu }) {
  if (!([b, B, H, g, phi, mu].every((x) => Number.isFinite(x) && x > 0) && B > b && phi < 50)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - phi / 2) * Math.PI) / 180) ** 2; const Pa = 0.5 * Ka * g * H * H; const W1 = 23.5 * b * H; const W2 = (23.5 * (B - b) * H) / 2; const W = W1 + W2;
  const RM = W1 * (B - b / 2) + (W2 * 2 * (B - b)) / 3; const OM = (Pa * H) / 3; const x = (RM - OM) / W; const e = B / 2 - x; if (!(Math.abs(e) < B / 6)) throw new RangeError('resultant outside the middle third');
  return { Ka, Pa, W1, W2, W, RM, OM, FSo: RM / OM, FSs: (mu * W) / Pa, x, e, qmax: (W / B) * (1 + (6 * Math.abs(e)) / B) };
}
