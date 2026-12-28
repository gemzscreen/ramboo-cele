// Deep well in a confined aquifer with a submersible pump (Thiem), pumping to a tank 15 m above the ground.
//   Q  L/s;  sw  water at rest below the ground, m;  d  pump below the ground, m;  T  transmissivity of the aquifer, m²/day;  R  reach of the drawdown, rw  radius of the well, m
// Pure function. s  drawdown at the well, level  pumping level below the ground, over  water above the pump, m;  P  power at 60% efficiency, kW;  Qmax  flow that leaves 5 m of water above the pump, L/s;  at(x)  drawdown at x m.
export function deepWellPump({ Q, sw, d, T, R = 300, rw = 0.1 }) {
  if (!([Q, sw, d, T, R, rw].every((x) => Number.isFinite(x) && x > 0) && R > rw)) throw new RangeError('inputs out of range');
  const k = (86.4 * Q) / (2 * Math.PI * T); const at = (x) => k * Math.log(R / Math.min(R, Math.max(rw, x))); const s = at(rw); const level = sw + s;
  return { s, level, over: d - level, P: (9.81 * Q * (level + 15)) / 600, Qmax: Math.max(0, ((d - 5 - sw) * 2 * Math.PI * T) / (86.4 * Math.log(R / rw))), at };
}
