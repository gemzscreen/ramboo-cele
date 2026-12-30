// One cubic metre of moist soil that takes up water until its voids are full, without a change of volume.
//   g  moist unit weight, kN/m^3;  w  water content, percent;  G  specific gravity of the grains
// Pure function. gd, dry unit weight, gs, saturated unit weight, kN/m^3;  e, void ratio;  S, degree of saturation before, percent;  A, water to add, kg.
export function addWater({ g, w, G }) {
  if (!([g, w, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const gd = g / (1 + w / 100); const e = (9.81 * G) / gd - 1; if (!(e > 0)) throw new RangeError('no voids'); const S = (w * G) / e; if (S > 100) throw new RangeError('more water than voids'); const gs = (9.81 * (G + e)) / (1 + e); return { gd, e, S, gs, A: (1000 * (gs - g)) / 9.81 };
}
