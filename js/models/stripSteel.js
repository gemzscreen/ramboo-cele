// Bars for a factored moment in a rectangular section with tension steel only, fy = 420 MPa, phi = 0.90 (tension-controlled, NSCP 2015, Section 421.2.2).
//   Mu  kN.m;  b, d  width and effective depth, mm;  fc  MPa
// Pure function. need, steel for the moment, mm^2, null when the section would no longer be tension-controlled (strain below 0.005);  most, the largest such steel, mm^2;  top, its design moment, kN.m.
export function stripSteel({ Mu, b, d, fc }) {
  if (!([Mu, b, d, fc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const beta = Math.min(0.85, Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7)); const a = beta * 0.375 * d; const most = (0.85 * fc * a * b) / 420; const top = (0.9 * most * 420 * (d - a / 2)) / 1e6;
  const s = 1 - (2 * Mu * 1e6) / (0.9 * b * d * d * 0.85 * fc);
  return { need: Mu <= top ? ((0.85 * fc * b * d) / 420) * (1 - Math.sqrt(s)) : null, most, top, beta };
}
