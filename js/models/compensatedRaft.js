// Raft in clay whose excavated soil balances part or all of the building.
//   Q  total load with the raft, kN;  B, L  raft, D  depth, m;  y  unit weight, kN/m^3;  c  undrained strength, kPa
// Pure function. q, pressure at the base, qn, net pressure, kPa;  D0, depth for no net pressure, m;  Nc;  FS, on the net pressure.
export function compensatedRaft({ Q, B, L, D, y, c }) {
  if (!([Q, B, L, D, y, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Q / (B * L); const qn = q - y * D; const Nc = 5.14 * (1 + (0.2 * D) / B) * (1 + (0.2 * B) / L); return { q, qn, D0: q / y, Nc, FS: (c * Nc) / qn };
}
