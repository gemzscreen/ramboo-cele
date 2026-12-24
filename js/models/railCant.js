// Rise of the outer rail on a curve, with part of the side push left unbalanced.
//   V  km/h;  R  radius, m;  G  distance between the rail centers, D  allowed shortage of rise, mm
// Pure function. E, rise for full balance, e, rise to build, mm.
export function railCant({ V, R, G, D }) {
  if (!([V, R, G].every((x) => Number.isFinite(x) && x > 0) && D >= 0)) throw new RangeError('inputs out of range');
  const v = V / 3.6; const E = (G * v * v) / (9.81 * R); if (E <= D) throw new RangeError('no rise is needed'); return { v, E, e: E - D };
}
