// Closed tank with air under pressure above oil above water.
//   pa  gauge pressure of the air (kPa)   s  specific gravity of the oil   h1, h2  depths of oil and water (m)
// Pure function. hp is the height of water in an open tube tapped at the bottom.
export function layeredTank({ pa, s, h1, h2 }) {
  if (![pa, s, h1, h2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid tank input');
  const oil = 9.81 * s * h1; const water = 9.81 * h2; const p1 = pa + oil; const p2 = p1 + water;
  return { oil, water, p1, p2, hp: p2 / 9.81 };
}
