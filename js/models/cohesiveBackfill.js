// Active pressure of a backfill with cohesion on a smooth vertical wall (Rankine), level ground.
//   H  height, m;  c  cohesion, kPa;  phi  friction angle, degrees;  gamma  kN/m^3
// Pure function. zc is the depth of the tension zone; P leaves the tension out, kN per metre of wall.
export function cohesiveBackfill({ H, c, phi, gamma }) {
  if (![H, c, phi, gamma].every((x) => Number.isFinite(x) && x > 0) || !(phi < 90)) throw new RangeError('inputs must be positive and phi below 90');
  const Ka = Math.tan(((45 - phi / 2) * Math.PI) / 180) ** 2; const root = Math.sqrt(Ka);
  const zc = (2 * c) / (gamma * root);
  if (!(zc < H)) throw new RangeError('the tension zone covers the whole wall');
  const base = gamma * H * Ka - 2 * c * root;
  return { Ka, root, zc, base, P: (base * (H - zc)) / 2 };
}
