// Pressure tank with an air cushion between a pump and the taps (Boyle's law).
//   U  use, L/min;  VT  whole tank, L;  p1  pressure that starts the pump, kPa gauge; it stops at p1 + 140;  t  minutes after the tank was full;  q  pump, L/min
//   The air is charged to 14 kPa below p1 when the tank holds no water.
// Pure function. Vd  water given between the two pressures, L;  tDown, tUp  min;  starts  per hour;  water  L now;  p  kPa gauge now;  on  pump running now.
export function airCushionTank({ U, VT, p1, t, q = 50 }) {
  if (!([U, VT, p1, t, q].every((x) => Number.isFinite(x) && x >= 0) && U > 0 && VT > 0 && q > U)) throw new RangeError('inputs out of range');
  const abs = (p) => p + 101.3; const p2 = p1 + 140; const K = VT * abs(p1 - 14); const hi = VT - K / abs(p2); const lo = VT - K / abs(p1); const Vd = hi - lo;
  const tDown = Vd / U; const tUp = Vd / (q - U); const cycle = tDown + tUp; const s = t % cycle; const on = s > tDown; const water = on ? lo + (q - U) * (s - tDown) : hi - U * s;
  return { p2, Vd, tDown, tUp, cycle, starts: 60 / cycle, water, p: K / (VT - water) - 101.3, on, hi, lo };
}
