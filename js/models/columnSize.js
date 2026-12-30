// Square tied column under an axial load. f'c = 28 MPa, fy = 415 MPa. NSCP 2015 Sections 405.3 and 422.4.2.
//   D, L  dead and live load, kN;  g  wanted steel ratio, percent;  h  side chosen, mm
// Pure function. P, factored load, kN;  s, least side for the ratio, mm;  A, steel area needed with the side h, mm^2;  gh, its ratio, percent.
export function columnSize({ D, L, g, h }) {
  if (!([D, L, g, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const P = Math.max(1.2 * D + 1.6 * L, 1.4 * D); const f = 0.85 * 28; const Ag = (1000 * P) / (0.52 * (f * (1 - g / 100) + (415 * g) / 100)); const A = ((1000 * P) / 0.52 - f * h * h) / (415 - f); return { P, Ag, s: Math.sqrt(Ag), A, gh: (100 * A) / (h * h) };
}
