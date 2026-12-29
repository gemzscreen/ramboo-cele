// Building on a raft of 15 by 20 m, with a basement, over soft clay that was never loaded more than now. Water table at the ground. One layer, pressure spread 2 to 1 to its middle.
//   n  storeys;  D  depth of the basement, H  clay below the raft, m;  C  compression index Cc.  12 kPa a storey, raft and ground floor 15 kPa, clay 18 kN/m³, e0 = 1.0.
// Pure function. q, pressure under the raft, net, pressure added to the clay, uplift of the water, kPa;  s0, ds, effective stress before and added at the middle of the clay, kPa;  S, settlement, mm;  D0, basement for no added pressure, m;  lift, the building floats.
export function buildingOnClay({ n, D, H, C }) {
  if (!([n, H, C].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(D) && D >= 0)) throw new RangeError('inputs out of range');
  const q = 12 * n + 15; const net = q - 18 * D; const uplift = 9.81 * D; const s0 = 8.19 * (D + H / 2); const ds = (Math.max(0, net) * 300) / ((15 + H / 2) * (20 + H / 2)); return { q, net, uplift, s0, ds, S: ((1000 * C * H) / 2) * Math.log10((s0 + ds) / s0), D0: q / 18, lift: uplift > q };
}
