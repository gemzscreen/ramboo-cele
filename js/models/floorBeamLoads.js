// Loads that a floor and a wall bring to an interior beam.
//   t  slab, mm;  x  finishes, ceiling and partitions, kPa;  s  spacing of the beams, m;  b, h  beam width and whole depth, mm;  q  weight of the wall, kPa of its face;  H  its height, m;  LL  live load, kPa;  concrete 24 kN/m^3
// Pure function. d, dead load of the floor, kPa;  wD, wL, on the beam, kN/m;  wu = 1.2wD + 1.6wL.
export function floorBeamLoads({ t, x, s, b, h, q, H, LL }) {
  if (!([t, x, s, b, h, q, H, LL].every((x) => Number.isFinite(x) && x > 0) && h > t && s * 1000 > b)) throw new RangeError('inputs out of range');
  const d = (24 * t) / 1000 + x; const rib = (24 * b * (h - t)) / 1e6; const wall = q * H; const wD = d * s + rib + wall; const wL = LL * s; return { d, rib, wall, wD, wL, wu: 1.2 * wD + 1.6 * wL };
}
