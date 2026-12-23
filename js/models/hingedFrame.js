// Rectangular frame with hinges at both feet and in the middle of the beam.
//   L  span, m;  h  height, m;  w  load on the beam, kN/m;  P  horizontal load at the top of the left column, to the right, kN
// Pure function. Va, Vb, vertical, Ha, Hb, horizontal reactions, kN, both pointing inward when positive;  Mb, moment at the right knee, Ma, at the left knee, kN m, tension outside positive.
export function hingedFrame({ L, h, w, P }) {
  if (!([L, h, w].every((x) => Number.isFinite(x) && x > 0) && P >= 0)) throw new RangeError('inputs out of range');
  const Vb = (w * L) / 2 + (P * h) / L; const Va = w * L - Vb; const Hb = ((Vb * L) / 2 - (w * L * L) / 8) / h; const Ha = Hb - P; return { Va, Vb, Ha, Hb, Ma: Ha * h, Mb: Hb * h };
}
