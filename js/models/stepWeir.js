// Sharp-crested weir with a narrow notch below and a wide opening above (Francis, 1.84, ends without contraction).
//   b1, b2  widths, p  height of the notch, h  small head, H  flood head above the bottom of the notch, m
// Pure function. Q1, Q2, m^3/s;  Qn, part through the width of the notch;  He, head on a plain weir as wide as the opening, m.
export function stepWeir({ b1, b2, p, h, H }) {
  if (!([b1, b2, p, h, H].every((x) => Number.isFinite(x) && x > 0) && b1 < b2 && h <= p && H > p)) throw new RangeError('inputs out of range');
  const Q1 = 1.84 * b1 * h ** 1.5; const Qn = 1.84 * b1 * H ** 1.5; const Qs = 1.84 * (b2 - b1) * (H - p) ** 1.5; return { Q1, Qn, Qs, Q2: Qn + Qs, He: ((Qn + Qs) / (1.84 * b2)) ** (2 / 3) };
}
