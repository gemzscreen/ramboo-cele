// Long anchor block in dry sand from the ground surface down, Rankine pressures on its two faces.
//   H  height, m;  y  kN/m^3;  q  friction angle, degrees;  FS;  T  load of one tie rod, kN
// Pure function. Ka, Kp;  Pa, Pp, kN/m;  safe, pull per meter, kN/m;  s, largest spacing of the rods, m.
export function anchorBlock({ H, y, q, FS, T }) {
  if (!([H, y, q, FS, T].every((x) => Number.isFinite(x) && x > 0) && q < 50)) throw new RangeError('inputs out of range');
  const Kp = Math.tan(((45 + q / 2) * Math.PI) / 180) ** 2; const Ka = 1 / Kp; const Pp = (Kp * y * H * H) / 2; const Pa = (Ka * y * H * H) / 2; const safe = (Pp - Pa) / FS; return { Ka, Kp, Pa, Pp, safe, s: T / safe };
}
