// Wide fill placed quickly on clay with the water table at the ground.
//   H  clay, m;  gc  its saturated unit weight, kN/m^3;  hf, gf  fill, m and kN/m^3;  U  share of the extra pore pressure that has gone at midheight, %
// Pure function, all in kPa at the middle of the clay. s0, effective stress before;  q, load of the fill;  u, pore pressure right after filling;  s, effective stress at U.
export function fillOnClay({ H, gc, hf, gf, U }) {
  if (!([H, gc, hf, gf, U].every((x) => Number.isFinite(x) && x > 0) && U <= 100 && gc > 9.81)) throw new RangeError('inputs out of range');
  const s0 = ((gc - 9.81) * H) / 2; const q = hf * gf; const w = (9.81 * H) / 2; return { s0, q, w, u: w + q, s: s0 + (U / 100) * q };
}
