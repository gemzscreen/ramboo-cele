// Pressure under a rigid rectangular footing whose load is off centre along L.
// Inside the middle third the whole base presses on the soil; outside it, part
// of the base lifts, since soil takes no tension.
//   B, L  m;  P  kN;  e  distance of the load from the centre, m (positive to the right)
// Pure function. Pressures in kPa.
export function footingPressure({ B, L, P, e }) {
  if (![B, L, P].every((x) => Number.isFinite(x) && x > 0) || !Number.isFinite(e)) throw new RangeError('B, L and P must be positive');
  const off = Math.abs(e);
  if (!(off < L / 2)) throw new RangeError('the load must be on the footing');
  const avg = P / (B * L); const kern = L / 6;
  if (off <= kern) return { avg, kern, qmax: avg * (1 + (6 * off) / L), qmin: avg * (1 - (6 * off) / L), contact: L };
  const contact = 3 * (L / 2 - off);
  return { avg, kern, qmax: (2 * P) / (B * contact), qmin: 0, contact };
}
