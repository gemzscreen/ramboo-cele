// Steel pipeline on the sea bed held down by concrete weights. Steel 77, concrete 24, seawater 10.06 kN/m^3.
//   D  outer diameter, t  wall, mm;  Vc  volume of a weight, m^3;  k  factor against floating;  s  specific gravity of the oil
// Pure function. w, weight, B, buoyancy, u, net uplift of the empty pipe, net, downward force when full of oil, kN/m;  S, spacing of the weights, m.
export function seabedPipe({ D, t, Vc, k, s }) {
  if (!([D, t, Vc, k, s].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D)) throw new RangeError('inputs out of range');
  const d = (D - 2 * t) / 1000; const Ai = (Math.PI * d * d) / 4; const Ao = (Math.PI * D * D) / 4e6; const w = 77 * (Ao - Ai); const B = 10.06 * Ao; const u = B - w; if (u <= 0) throw new RangeError('the empty pipe sinks'); return { Ao, Ai, w, B, u, S: (Vc * 13.94) / (k * u), oil: 9.81 * s * Ai, net: 9.81 * s * Ai - u };
}
