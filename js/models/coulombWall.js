// Active thrust on a wall with a vertical back, level backfill of dry sand and friction on the wall (Coulomb).
//   H  height, m;  g  unit weight, kN/m^3;  phi, delta  friction angles of the sand and of the wall, degrees
// Pure function. P and its horizontal part PH in kN for each meter of wall.
export function coulombWall({ H, g, phi, delta }) {
  if (!([H, g, phi].every((x) => Number.isFinite(x) && x > 0) && phi < 50 && delta >= 0 && delta < phi)) throw new RangeError('inputs out of range');
  const r = Math.PI / 180; const root = Math.sqrt((Math.sin((phi + delta) * r) * Math.sin(phi * r)) / Math.cos(delta * r));
  const Ka = Math.cos(phi * r) ** 2 / (Math.cos(delta * r) * (1 + root) ** 2); const P = 0.5 * Ka * g * H * H; return { root, Ka, P, PH: P * Math.cos(delta * r), rankine: Math.tan((45 - phi / 2) * r) ** 2 };
}
