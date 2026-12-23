// Volume of a lump of soil sealed in wax and weighed in water (1 g/cm^3).
//   M  moist lump, Mw  with its wax, Mi  waxed lump in water, g;  s  specific gravity of the wax;  w  water content, percent;  G  specific gravity of solids
// Pure function. V, cm^3;  Md, dry mass, g;  y, dry unit weight, kN/m^3;  e, void ratio.
export function waxLump({ M, Mw, Mi, s, w, G }) {
  if (!([M, Mw, Mi, s, w, G].every((x) => Number.isFinite(x) && x > 0) && Mw > M && Mi < Mw)) throw new RangeError('inputs out of range');
  const all = Mw - Mi; const wax = (Mw - M) / s; const V = all - wax; if (!(V > 0)) throw new RangeError('no soil'); const Md = M / (1 + w / 100); const e = (G * V) / Md - 1; if (!(e > 0)) throw new RangeError('no voids'); return { all, wax, V, Md, y: (9.81 * Md) / V, e };
}
