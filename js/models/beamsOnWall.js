// Concrete wall that carries beams, by the simplified method (NSCP 2015, Section 411.5.3), with the least horizontal bars.
//   h  wall, B  width of the beam seat, mm;  s  beams apart, H  height between supports, m;  k  effective length factor;  fc  MPa
// Pure function. b, length of wall for each beam, mm;  P, design strength of this length, kN (phi = 0.65);  sb, spacing of 12 mm bars for 0.0020 of the section, mm.
export function beamsOnWall({ h, B, s, H, k, fc }) {
  if (!([h, B, s, H, k, fc].every((x) => Number.isFinite(x) && x > 0) && (1000 * k * H) / (32 * h) < 1)) throw new RangeError('inputs out of range');
  const b = Math.min(B + 4 * h, 1000 * s); const c = 1 - ((1000 * k * H) / (32 * h)) ** 2; return { b, c, P: (0.55 * 0.65 * fc * b * h * c) / 1000, sb: (36 * Math.PI) / (0.002 * h) };
}
