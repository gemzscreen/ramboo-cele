// Rigid floor on four walls: earthquake to the north on walls 1 (west edge) and 2 (east edge), with 5% accidental eccentricity.
//   L  east to west, B  north to south, m;  k1, k2  stiffness of walls 1 and 2, kx  of each wall on the south and north edges, kN/mm;  V  storey shear at the middle of the floor, kN
// Pure function. xr, center of rigidity from wall 1, m;  e, m;  M, torsional moment, kN.m;  J, kN.m^2/mm;  F2, kN, direct share d2 plus torsion t2.
export function wallShare({ L, B, k1, k2, kx, V }) {
  if (!([L, B, k1, k2, kx, V].every((x) => Number.isFinite(x) && x > 0) && k1 > k2)) throw new RangeError('inputs out of range');
  const xr = (k2 * L) / (k1 + k2); const e = L / 2 - xr + 0.05 * L; const M = V * e; const J = k1 * xr ** 2 + k2 * (L - xr) ** 2 + (kx * B * B) / 2; const d2 = (V * k2) / (k1 + k2); const t2 = (M * k2 * (L - xr)) / J; return { xr, e, M, J, d2, t2, F2: d2 + t2 };
}
