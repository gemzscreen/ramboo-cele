// Soil in a flask of 500 mL without air: specific gravity from a dry sample, water content from a wet one. Water: 1 g/mL.
//   Ms  dry sample, g;  V1  water that fills the flask with it, mL;  W  wet sample, g;  V2  water that fills the flask with it, mL
// Pure function. Vs, volume of the dry grains, mL;  G, specific gravity;  Md, dry mass of the wet sample, g;  w, its water content, %.
export function soilInFlask({ Ms, V1, W, V2 }) {
  if (!([Ms, V1, W, V2].every((x) => Number.isFinite(x) && x > 0) && V1 < 500 && V2 < 500)) throw new RangeError('inputs out of range');
  const Vs = 500 - V1; const G = Ms / Vs; const Vt = 500 - V2; const Md = ((W - Vt) * G) / (G - 1); if (!(G > 1 && Md > 0 && Md < W)) throw new RangeError('no such soil'); return { Vs, G, Vt, Md, w: (100 * (W - Md)) / Md };
}
