// Rod reading on the invert of a sewer pipe that is laid down a slope from a manhole.
//   BM  benchmark, bs  reading on it, E  invert at the manhole, m;  s  slope, %;  d  distance from the manhole, m
// Pure function. HI, inv, rod, m.
export function pipeGrade({ BM, bs, E, s, d }) {
  if (!([BM, bs, E, s, d].every((x) => Number.isFinite(x) && x > 0) && BM + bs > E)) throw new RangeError('inputs out of range');
  const HI = BM + bs; const inv = E - (s * d) / 100; return { HI, inv, rod: HI - inv };
}
