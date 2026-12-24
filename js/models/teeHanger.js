// Flange of a tee hanger with four bolts in tension: bending and prying.
//   P  factored pull, kN;  b  bolt line to the face of the stem, a  bolt line to the edge, p  length of flange per bolt, t  flange, db  bolt, mm;  Fu  MPa
// Pure function. tn, flange that needs no prying, mm;  B, force in a bolt with prying, kN;  Pm, largest pull with full moments at the stem and at the bolt line, kN. phi = 0.90.
export function teeHanger({ P, b, a, p, t, db, Fu }) {
  if (!([P, b, a, p, t, db, Fu].every((x) => Number.isFinite(x) && x > 0) && b > db / 2 && p > db + 2)) throw new RangeError('inputs out of range');
  const T = P / 4; const b1 = b - db / 2; const a1 = a + db / 2; const M1 = (0.9 * p * t * t * Fu) / 4000; const net = 1 - (db + 2) / p; const Q = (T * b1 - M1) / a1; if (Q <= 0 || T * b1 > M1 * (1 + net)) throw new RangeError('no prying, or the flange is too thin');
  return { T, b1, a1, M1, net, Q, B: T + Q, tn: Math.sqrt((4000 * T * b1) / (0.9 * p * Fu)), Pm: (4 * M1 * (1 + net)) / b1 };
}
