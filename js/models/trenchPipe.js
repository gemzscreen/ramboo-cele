// Stiff pipe in a trench (Marston): the walls of the trench carry a part of the fill.
//   B  trench at the top of the pipe, H  fill above the pipe, m;  g  fill, kN/m^3;  k  K times the friction factor on the walls;  Bf  bedding factor;  F  safety
// Pure function. C, load factor;  Wc, load on the pipe, kN/m;  p, that load in % of the whole weight of the fill;  S, strength in the test with three edges, kN/m.
export function trenchPipe({ B, H, g, k, Bf, F }) {
  if (!([B, H, g, k, Bf, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const C = (1 - Math.exp((-2 * k * H) / B)) / (2 * k); const Wc = C * g * B * B; return { C, Wc, p: (100 * Wc) / (g * B * H), S: (F * Wc) / Bf };
}
