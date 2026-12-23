// Interior beam of a concrete floor, as a T-beam with the slab in compression. fy = 420 MPa.
//   hf  slab, mm;  bw  web, mm;  sw  clear distance between webs, m;  ln  clear span, m;  d  effective depth, mm;  n, db  bars, mm;  fc  MPa
// Pure function. over, overhang on each side, mm;  bf, effective flange width, mm;  a, stress block, mm;  Md, design moment, kN.m. Only for a within the slab and tension control.
export function floorTee({ hf, bw, sw, ln, d, n, db, fc }) {
  if (!([hf, bw, sw, ln, d, n, db, fc].every((x) => Number.isFinite(x) && x > 0) && fc <= 28)) throw new RangeError('inputs out of range');
  const over = Math.min(8 * hf, 500 * sw, 125 * ln); const bf = bw + 2 * over; const As = (n * Math.PI * db * db) / 4; const a = (As * 420) / (0.85 * fc * bf); if (a > hf || (0.003 * (d - a / 0.85)) / (a / 0.85) < 0.005) throw new RangeError('outside the assumptions');
  return { over, bf, As, a, Md: (0.9 * As * 420 * (d - a / 2)) / 1e6 };
}
