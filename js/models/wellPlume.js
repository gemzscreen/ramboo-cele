// Germs that travel with the ground water from a septic tank to a well.
//   t  days since the leak began;  x  well from the tank, m;  K  permeability, m/day;  i  fall of the water table, m per km.  Porosity 0.25; nine of ten germs die every 10 days.
// Pure function. v  speed of the water, m/day;  front  how far it has come, m;  days  time to the well;  left  share of the germs alive at the well.
export function wellPlume({ t, x, K, i }) {
  if (!([t, x, K, i].every((x) => Number.isFinite(x) && x >= 0) && x > 0 && K > 0 && i > 0)) throw new RangeError('inputs out of range');
  const v = (K * i) / 1000 / 0.25; const days = x / v; return { v, front: v * t, days, left: 10 ** (-days / 10) };
}
