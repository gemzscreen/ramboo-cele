// Mean thickness of the asphalt film on the aggregate of a mix.
//   b  asphalt, percent of the mix;  a  absorbed asphalt, percent of the aggregate;  G  specific gravity of the asphalt;  F  surface of the aggregate, m^2/kg
// Pure function. e, asphalt outside the pores for 1 kg of aggregate, kg;  t, film, micrometers.
export function asphaltFilm({ b, a, G, F }) {
  if (!([b, a, G, F].every((x) => Number.isFinite(x) && x > 0) && b < 100 && b / (100 - b) > a / 100)) throw new RangeError('inputs out of range');
  const e = b / (100 - b) - a / 100; return { e, w: b / (100 - b), t: (1000 * e) / (G * F) };
}
