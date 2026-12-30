// Beam with two bolt holes side by side in its tension flange. Steel with Fy = 248 and Fu = 400 MPa, so Yt = 1.
//   b  width, t  thickness of the flange, d  width taken out for one hole, mm;  S  section modulus of the gross section, 10^3 mm^3
// Pure function. n, net rupture, g, gross yielding of the flange, kN;  M, design moment when rupture governs, My, for first yielding with no holes, kN m;  dm, largest hole with no reduction, mm.
export function flangeHoles({ b, t, d, S }) {
  if (!([b, t, d, S].every((x) => Number.isFinite(x) && x > 0) && 2 * d < b)) throw new RangeError('inputs out of range');
  const n = (400 * (b - 2 * d) * t) / 1000; const g = (248 * b * t) / 1000; if (n >= g) throw new RangeError('the holes take nothing away'); return { n, g, k: (b - 2 * d) / b, M: (0.9 * 400 * ((b - 2 * d) / b) * S) / 1000, My: (0.9 * 248 * S) / 1000, dm: (b / 2) * (1 - 248 / 400) };
}
