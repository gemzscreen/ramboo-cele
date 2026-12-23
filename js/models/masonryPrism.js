// Compression test of a hollow-block prism, and absorption of one block.
//   P  crushing load, kN;  t, L  thickness and length, mm;  net  net area, percent of gross;  k  height-to-thickness correction
//   Wd, Ws  oven-dry and soaked mass of a block, kg
// Pure function. Strengths in MPa, absorption in percent of the dry mass.
export function masonryPrism({ P, t = 200, L = 400, net, k, Wd, Ws }) {
  if (!([P, t, L, net, k, Wd, Ws].every((x) => Number.isFinite(x) && x > 0) && net <= 100 && Ws >= Wd)) throw new RangeError('inputs out of range');
  const gross = t * L; const An = (gross * net) / 100; return { gross, An, fg: (1000 * P) / gross, fn: (1000 * P) / An, fm: (1000 * P * k) / An, absorption: (100 * (Ws - Wd)) / Wd };
}
