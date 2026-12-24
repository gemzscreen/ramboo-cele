// Axle loads of a truck at rest and while braking on a level road.
//   m  mass, t;  b  wheelbase, c  distance of the center of gravity ahead of the rear axle, h  its height, m;  u  friction coefficient
// Pure function. Rr, rear axle at rest, Nf, front axle with all wheels at the limit, kN;  a, deceleration with the rear brakes alone, m/s^2.
export function brakedTruck({ m, b, c, h, u }) {
  if (!([m, b, c, h, u].every((x) => Number.isFinite(x) && x > 0) && c + u * h < b)) throw new RangeError('inputs out of range');
  const g = 9.81; const W = m * g; const Nr = (W * (b - c)) / (b + u * h); return { W, Rr: (W * (b - c)) / b, Rf: (W * c) / b, Nf: (W * (c + u * h)) / b, Nr, a: (g * u * (b - c)) / (b + u * h) };
}
