// R1 in series with R2 and R3 in parallel, across a supply V.
// Pure function. Resistances in ohms, supply in volts.
export function branchCurrent({ V, R1, R2, R3 }) {
  if (![V, R1, R2, R3].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const Rp = (R2 * R3) / (R2 + R3); const Rt = R1 + Rp; const I = V / Rt; const Vp = I * Rp;
  return { Rp, Rt, I, Vp, I2: Vp / R2, I3: Vp / R3 };
}
