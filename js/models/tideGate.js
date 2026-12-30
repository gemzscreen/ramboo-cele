// Upright gate with its hinge at the top, fresh water inside, salt water (10.05 kN/m^3) outside.
//   H  height, b  width of the gate, y  depth of the fresh water, s  depth of the salt water, m
// Pure function. F, net push from the sea, kN;  M, net moment about the hinge that keeps the gate shut, kN m;  P, level force at the lower edge that just holds the gate shut when the sea has left it, kN.
export function tideGate({ H, b, y, s }) {
  if (!([H, b, y, s].every((x) => Number.isFinite(x) && x > 0) && y <= H && s <= H)) throw new RangeError('inputs out of range');
  const m = (g, d) => ((g * b * d * d) / 2) * (H - d / 3); const F = (b * (10.05 * s * s - 9.81 * y * y)) / 2; const R = m(9.81, y); const S = m(10.05, s); const M = S - R; if (M <= 0) throw new RangeError('open'); return { F, R, S, M, P: R / H };
}
