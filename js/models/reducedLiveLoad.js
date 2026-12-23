// Axial load on an interior column from equal floors, with the live load reduced for area.
//   s1, s2  bay sizes, m;  n  floors carried;  D, Lo  dead load and unreduced live load, kPa
// NSCP 2015 Section 205.6 (alternate reduction): L = Lo (0.25 + 4.57/sqrt(AI)), AI = 4 x tributary area, at least 0.40 Lo (0.50 Lo for one floor).
// Pure function. Areas in m^2, loads in kPa and kN.
export function reducedLiveLoad({ s1, s2, n, D, Lo }) {
  if (![s1, s2, D, Lo].every((x) => Number.isFinite(x) && x > 0) || !Number.isInteger(n) || n < 1) throw new RangeError('inputs must be positive, with a whole number of floors');
  const floor = s1 * s2; const At = n * floor; const AI = 4 * At; const formula = 0.25 + 4.57 / Math.sqrt(AI);
  const factor = Math.min(1, Math.max(n > 1 ? 0.4 : 0.5, formula)); const L = factor * Lo;
  return { floor, At, AI, formula, factor, L, P: (D + L) * At, Pu: (1.2 * D + 1.6 * L) * At };
}
