// Flat steel bar bent around an obstacle: its middle part stands off the line of the pull.
//   b  depth of the bar in the plane of the bend, t  thickness, e  offset between the centers, mm;  P  pull, kN;  fa  allowable stress, MPa
// Pure function. f0, pull alone, fb, bending, f1, largest tension, f2, compression on the other side, MPa;  Pa, largest pull, kN.
export function openLink({ b, t, e, P, fa }) {
  if (!([b, t, e, P, fa].every((x) => Number.isFinite(x) && x > 0) && e > b / 6)) throw new RangeError('inputs out of range');
  const f0 = (1000 * P) / (b * t); const fb = (6000 * P * e) / (t * b * b); return { f0, fb, f1: f0 + fb, f2: fb - f0, Pa: (P * fa) / (f0 + fb) };
}
