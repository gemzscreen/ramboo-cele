// Water heater behind a check valve, with an expansion tank and a relief valve set at 1,000 kPa.
//   T  water, °C, heated from 20 °C;  V  heater, L;  C  expansion tank, L, charged to the pressure of the line;  p0  pressure of the line, kPa gauge
//   The steel does not stretch and the water does not shrink under pressure. The air follows Boyle's law.
// Pure function. dV  growth of the water, L;  p  pressure now, kPa;  lost  water through the relief valve, L;  need  tank that keeps the pressure at 700 kPa, L.
const density = (T) => 1000 * (1 - ((T + 288.9414) / (508929.2 * (T + 68.12963))) * (T - 3.9863) ** 2);
export function heaterExpansion({ T, V, C, p0 }) {
  if (!([T, V, C, p0].every((x) => Number.isFinite(x) && x >= 0) && T >= 20 && T <= 100 && V > 0 && p0 < 700)) throw new RangeError('inputs out of range');
  const dV = V * (density(20) / density(T) - 1); const P = p0 + 101.3; const room = C * (1 - P / 1101.3); const lost = Math.max(0, dV - room);
  return { dV, lost, p: dV <= 0 ? p0 : lost > 0 || C === 0 ? 1000 : (P * C) / (C - dV) - 101.3, need: dV / (1 - P / 801.3) };
}
