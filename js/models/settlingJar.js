// Grains of five sizes settling in still water, Stokes' law, Gs 2.65. Viscosity of water from its temperature: 2.414e-5 * 10^(247.8/(T + 133.15)) Pa.s, T in C.
//   t  time, minutes;  T  temperature, C;  L  depth where a sample is taken, mm
// Pure function. mu, 10^-3 Pa.s;  fall, mm, for grains of 40, 20, 10, 5 and 2 thousandths of a mm;  d, largest grain at the depth L, 10^-3 mm, or null at the start;  v20, speed of the 20 grain, mm/min.
export function settlingJar({ t, T, L }) {
  if (!([T, L].every((x) => Number.isFinite(x) && x > 0) && t >= 0)) throw new RangeError('inputs out of range');
  const mu = 0.02414 * 10 ** (247.8 / (T + 133.15)); const k = (9810 * 1.65) / (18 * mu * 1e-3); const speed = (d) => k * (d * 1e-6) ** 2 * 60000;
  return { mu, fall: [40, 20, 10, 5, 2].map((d) => speed(d) * t), d: t > 0 ? 1e6 * Math.sqrt(L / 60000 / t / k) : null, v20: speed(20) };
}
