// Flat roof with a parapet, a round drain that leaves may clog, and an overflow scupper.
//   i  rain, mm/h;  A  roof, m²;  c  clogged part of the drain, %;  s  1 with a scupper, 0 without;  t  minutes of steady rain, up to 120
//   Drain 100 mm (weir 1.7, orifice 0.6). Scupper 300 mm wide, its sill 50 mm above the roof (weir 1.7). Parapet 300 mm high and taken as a long weir above that. Steps of 2 s.
// Pure function. y  water on the roof, mm;  load  kPa;  drain, scupper, spill  L/s;  series  [min, mm].
export function flatRoof({ i, A, c, s, t }) {
  if (!([i, A, c, s, t].every((x) => Number.isFinite(x) && x >= 0) && A > 0 && c <= 100 && t <= 120)) throw new RangeError('inputs out of range');
  const open = 1 - c / 100; const drain = (y) => open * Math.min(1.7 * Math.PI * 0.1 * y ** 1.5, 0.6 * Math.PI * 0.0025 * Math.sqrt(19.62 * y)); const weir = (y, sill, b) => (y > sill ? 1.7 * b * (y - sill) ** 1.5 : 0); const scupper = (y) => (s ? weir(y, 0.05, 0.3) : 0); const spill = (y) => weir(y, 0.3, 2 * Math.sqrt(A));
  const rain = i / 3.6e6; let y = 0; const series = [[0, 0]]; for (let k = 1; k <= 3600; k++) { y = Math.max(0, y + 2 * (rain - (drain(y) + scupper(y) + spill(y)) / A)); if (k % 3 === 0) series.push([k / 30, 1000 * y]); }
  const now = series[Math.round(t * 10)][1] / 1000; return { y: 1000 * now, load: 9.81 * now, drain: 1000 * drain(now), scupper: 1000 * scupper(now), spill: 1000 * spill(now), series, rain: 1000 * rain * A };
}
