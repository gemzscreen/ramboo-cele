// Continuous beam of three or more nearly equal spans by the approximate moments and shears of NSCP 2015 (406.5), ends cast with columns.
//   D, L  dead and live load, kN/m;  s  clear span, m
// Pure function. w, factored load, kN/m;  Mp, moment within the end span, Mn, at the outer face of the first inner support, kN m;  V, shear there, kN.
export function coefficientBeam({ D, L, s }) {
  if (!([D, L, s].every((x) => Number.isFinite(x) && x > 0) && L <= 3 * D)) throw new RangeError('inputs out of range');
  const w = 1.2 * D + 1.6 * L; return { w, Mp: (w * s * s) / 14, Mn: (w * s * s) / 10, V: (1.15 * w * s) / 2 };
}
