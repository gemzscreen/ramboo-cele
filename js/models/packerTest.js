// Packer (Lugeon) test in a hole below the groundwater level; friction in the pipe neglected.
//   Q  L/min;  p  gauge pressure, kPa;  hw  gauge above the groundwater, L  length tested, m;  d  hole, mm
// Pure function. H, head that drives the water into the rock, m;  k  10^-6 m/s;  Lu, Lugeon value, L/min for each meter at 1000 kPa.
export function packerTest({ Q, p, hw, L, d }) {
  if (!([Q, p, hw, L, d].every((x) => Number.isFinite(x) && x > 0) && L >= d / 200)) throw new RangeError('inputs out of range');
  const H = p / 9.81 + hw; const ln = Math.log((2000 * L) / d); return { H, ln, k: ((Q / 60000) * ln * 1e6) / (2 * Math.PI * L * H), Lu: (1000 * Q) / (L * 9.81 * H) };
}
