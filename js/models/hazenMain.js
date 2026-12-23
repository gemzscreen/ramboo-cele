// Water main by the Hazen-Williams formula, hf = 10.67 L Q^1.852/(C^1.852 D^4.87).
//   D  mm;  Q  L/s;  L  m;  C  new pipe;  Co  old pipe
// Pure function. hf, ho  head lost new and old at the flow Q, m;  Qo  flow of the old pipe with the head lost of the new one, L/s.
export function hazenMain({ D, Q, L, C, Co }) {
  if (!([D, Q, L, C, Co].every((x) => Number.isFinite(x) && x > 0) && Co < C)) throw new RangeError('inputs out of range');
  const at = (c) => (10.67 * L * (Q / 1000) ** 1.852) / (c ** 1.852 * (D / 1000) ** 4.87); return { hf: at(C), ho: at(Co), Qo: (Q * Co) / C };
}
