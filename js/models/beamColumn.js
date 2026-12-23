// Steel member under axial compression and bending about one axis, NSCP 2015 Section 508.1 (LRFD).
//   Pu, Mu  factored load and second-order moment   Pc, Mc  design strengths phi Pn and phi Mn (kN, kN·m)
// Pure function, for Pu/Pc of at least 0.2: Pu/Pc + (8/9)(Mu/Mc) <= 1.
export function beamColumn({ Pu, Pc, Mu, Mc }) {
  if (![Pu, Pc, Mu, Mc].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid member input');
  const rp = Pu / Pc; const rm = Mu / Mc;
  if (rp < 0.2) throw new RangeError('the other interaction equation applies');
  return { rp, rm, ratio: rp + (8 * rm) / 9, Mmax: (9 / 8) * (1 - rp) * Mc, Pmax: Pc * (1 - (8 * rm) / 9) };
}
