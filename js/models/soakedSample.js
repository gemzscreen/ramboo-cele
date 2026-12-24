// Saturated soil from below the water table: unit weight and water content give the rest.
//   G  saturated unit weight, kN/m^3;  w  water content, %
// Pure function. gd, dry unit weight, kN/m^3;  Gs, specific gravity of solids;  e, void ratio.
export function soakedSample({ G, w }) {
  if (!([G, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const gd = G / (1 + w / 100); const k = 9.81 - (w / 100) * gd; if (!(k > 0)) throw new RangeError('no room for solids'); const Gs = gd / k; return { gd, Gs, e: (w / 100) * Gs };
}
