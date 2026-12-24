// Siphon from a tank over a hill into the open air. The pipe is 40 m long, with the summit halfway. Friction factor 0.02, entrance loss 0.5 velocity heads.
//   z  summit above the water in the tank, h  outlet below it, m;  D  bore, mm
// Pure function, for a pipe that runs full. V, m/s;  Q, L/s;  p, pressure at the summit below the air pressure, m of water;  zm, highest summit for a pressure of 8 m below the air pressure, m.
export function siphonHill({ z, h, D }) {
  if (!([z, h, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const half = 400 / D; const H = h / (1.5 + 2 * half); const V = Math.sqrt(19.62 * H); const u = (1.5 + half) * H;
  return { V, Q: (V * Math.PI * D * D) / 4000, p: z + u, zm: 8 - u };
}
