// Water supply of a housing area when a part of the water is lost before it reaches the houses.
//   n  houses;  p  people in each;  q  use, L per person a day;  w  water lost, percent of the water produced;  kd  maximum day over average day;  t  hours of pumping;  H  total head of the pump, m
// Pure function. use, m^3/day;  avg, production on the average day, m^3;  day, on the maximum day;  Q, flow of the pump on the maximum day, L/s;  P, power given to the water, kW.
export function leakySystem({ n, p, q, w, kd, t, H }) {
  if (!([n, p, q, kd, t, H].every((x) => Number.isFinite(x) && x > 0) && w >= 0 && w < 100 && t <= 24)) throw new RangeError('inputs out of range');
  const use = (n * p * q) / 1000; const avg = use / (1 - w / 100); const day = kd * avg; const Q = day / (3.6 * t); return { use, avg, day, Q, P: (9.81 * Q * H) / 1000 };
}
