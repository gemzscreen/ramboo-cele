// Building on a raft at the bottom of a basement. The soil dug out takes back a part of the load.
//   Q  whole load, kN;  B, L  raft, D  depth of the basement, z  depth below the raft, m;  G  soil, kN/m^3
// Pure function. q, pressure, net, net pressure, s, stress increase at z by the 2:1 method, kPa;  D0, depth that takes back the whole load, m.
export function basementRaft({ Q, B, L, D, G, z }) {
  if (!([Q, B, L, D, G, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Q / (B * L); const net = q - G * D; if (!(net > 0)) throw new RangeError('nothing is added'); return { q, net, s: (net * B * L) / ((B + z) * (L + z)), D0: q / G };
}
