// Rain water that enters dry soil behind a sharp wetting front (Green-Ampt), with a very thin sheet of water on the ground.
//   K  permeability, mm/h;  p  suction at the front, mm;  d  part of the volume that fills with water;  L  depth of the front, mm
// Pure function. F, water that has entered, mm;  f, rate at that moment, mm/h;  t, time to get there, h.
export function wetFront({ K, p, d, L }) {
  if (!([K, p, d, L].every((x) => Number.isFinite(x) && x > 0) && d < 1)) throw new RangeError('inputs out of range');
  const F = d * L; return { F, f: (K * (p + L)) / L, t: (d * (L - p * Math.log(1 + L / p))) / K };
}
