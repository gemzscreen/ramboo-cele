// Pump that lifts water: power given to the water, electric power, cost of a 30-day month.
//   Q  discharge, L/s;  z  static lift, m;  hf  head lost in the pipes, m;  ep, em  efficiencies of pump and motor, %
//   t  hours a day;  rate  pesos for each kW.h
// Pure function. Powers in kW, cost in pesos.
export function pumpPower({ Q, z, hf, ep, em, t, rate, gw = 9.81 }) {
  if (![Q, z, hf, ep, em, t, rate, gw].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(ep <= 100 && em <= 100 && t <= 24)) throw new RangeError('efficiency or hours out of range');
  const H = z + hf; const water = (gw * Q * H) / 1000; const elec = water / ((ep / 100) * (em / 100));
  return { H, water, shaft: water / (ep / 100), elec, energy: elec * t * 30, cost: elec * t * 30 * rate };
}
