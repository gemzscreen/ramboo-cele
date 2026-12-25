// Rectangular prestressed beam with ordinary bars (fy = 415 MPa) 50 mm below the strands, phi = 0.90.
//   b  width, p  depth of the strands, mm;  S  strands, A  bars, mm^2;  f  stress in the strands at strength, c  strength of the concrete, MPa
// Pure function. a, stress block with both, a0, with the strands only, mm;  M, design moment with both, O, with the strands only, kN m.
export function mixedSteel({ b, p, S, f, A, c }) {
  if (!([b, p, S, f, A, c].every((x) => Number.isFinite(x) && x > 0) && S * f + 415 * A < 0.85 * c * b * p)) throw new RangeError('inputs out of range');
  const P = S * f; const B = 415 * A; const a = (P + B) / (0.85 * c * b); const a0 = P / (0.85 * c * b); return { a, a0, M: (0.9 * (P * (p - a / 2) + B * (p + 50 - a / 2))) / 1e6, O: (0.9 * P * (p - a0 / 2)) / 1e6 };
}
