// Solar panel and battery for lamps at a site.
//   P  lamps, W;  t  hours a night;  h  hours of full sun a day;  n  part of the energy that reaches the lamps, %;  d  nights without sun;  u  part of the battery that may be used, %
// Pure function. E, energy of the lamps a night, B, battery, Wh;  W, panel, W.
export function solarLamp({ P, t, h, n, d, u }) {
  if (!([P, t, h, n, d, u].every((x) => Number.isFinite(x) && x > 0) && n <= 100 && u <= 100)) throw new RangeError('inputs out of range');
  const E = P * t; return { E, W: (100 * E) / (h * n), B: (100 * E * d) / u };
}
