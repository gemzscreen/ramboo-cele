// Three reservoirs joined at J: water from A goes to B and to C. One Darcy factor f, velocity heads and small losses neglected.
//   zA, zB  water levels, HJ  level to which water rises in a tube at J, m;  L1, L2, L3  m;  D1, D2, D3  mm
// Pure function. Q1, Q2, Q3, L/s;  h3, head lost to C, zC, m.
export function threeReservoirs({ zA, HJ, zB, L1, D1, L2, D2, L3, D3, f }) {
  if (!([L1, D1, L2, D2, L3, D3, f].every((x) => Number.isFinite(x) && x > 0) && zA > HJ && HJ > zB)) throw new RangeError('inputs out of range');
  const flow = (h, L, D) => 1000 * Math.sqrt((h * Math.PI ** 2 * 9.81 * (D / 1000) ** 5) / (8 * f * L)); const Q1 = flow(zA - HJ, L1, D1); const Q2 = flow(HJ - zB, L2, D2); const Q3 = Q1 - Q2; if (!(Q3 > 0)) throw new RangeError('no flow to C'); const h3 = (8 * f * L3 * (Q3 / 1000) ** 2) / (Math.PI ** 2 * 9.81 * (D3 / 1000) ** 5); return { Q1, Q2, Q3, h3, zC: HJ - h3 };
}
