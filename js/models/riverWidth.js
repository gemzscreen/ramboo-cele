// Width of a river from a base line on one bank and the angles to a mark on the other bank.
//   b  base, m;  A, B  angles at its ends, degrees
// Pure function. C, degrees;  AC, BC, m;  w, distance of the mark from the base line, m.
export function riverWidth({ b, A, B }) {
  if (!([b, A, B].every((x) => Number.isFinite(x) && x > 0) && A + B < 180)) throw new RangeError('inputs out of range');
  const s = (x) => Math.sin((x * Math.PI) / 180); const C = 180 - A - B; const AC = (b * s(B)) / s(C); return { C, AC, BC: (b * s(A)) / s(C), w: AC * s(A) };
}
