// Concrete block on the sea bottom lifted by a bag of air (Boyle). The weight of the bag and of the air is left out.
//   M  mass of the block, kg;  r  density of the concrete, kg/m^3;  h  depth of the bag, m.  Sea water 1025 kg/m^3, air pressure 101.3 kPa.
// Pure function. W, pull that lifts the block, kN;  V, air in the bag, m^3;  p, pressure of it, kPa;  Vs, the same air at the surface, m^3.
export function liftBag({ M, r, h }) {
  if (!([M, r, h].every((x) => Number.isFinite(x) && x > 0) && r > 1025)) throw new RangeError('inputs out of range');
  const V = M / 1025 - M / r; const p = 101.3 + 1.025 * 9.81 * h; return { W: (9.81 * M * (1 - 1025 / r)) / 1000, V, p, Vs: (V * p) / 101.3 };
}
