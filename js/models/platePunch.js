// Flat plate around an inner square column: two-way (punching) shear, NSCP 2015, Section 422.6, without shear steel and without moment between slab and column.
//   l  column spacing each way, m;  h  slab, mm;  c  column, mm;  q  live load, kPa.  Finishes 1.5 kPa, 28 MPa concrete, d = h − 36.
// Pure function. wu, kPa;  bo, perimeter at d/2, mm;  Vu, kN;  vc, MPa;  strength, 0.75 vc bo d, kN;  used;  least, thickness l_n/33 of an inner panel without drop panels, mm.
export function platePunch({ l, h, c, q }) {
  if (!([l, h, c, q].every((x) => Number.isFinite(x) && x > 0) && h > 60 && c + h < 1000 * l)) throw new RangeError('inputs out of range');
  const d = h - 36; const wu = 1.2 * (0.024 * h + 1.5) + 1.6 * q; const bo = 4 * (c + d); const Vu = wu * (l * l - ((c + d) / 1000) ** 2); const vc = Math.min(0.33, 0.083 * (2 + (40 * d) / bo)) * Math.sqrt(28); const strength = (0.75 * vc * bo * d) / 1000;
  return { d, wu, bo, Vu, vc, strength, used: Vu / strength, least: (1000 * l - c) / 33 };
}
