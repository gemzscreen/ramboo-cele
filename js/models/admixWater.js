// Concrete with a liquid admixture; the water in the admixture counts as mixing water.
//   C  cement, kg/m^3;  w  water-cement ratio wanted;  a  dose, L per 100 kg of cement;  d  density of the liquid, kg/L;  s  solids in it, % by mass;  V  batch, m^3
// Pure function. La, liquid for the batch, L;  wa, water in it, kg;  W, water to add, kg.
export function admixWater({ C, w, a, d, s, V }) {
  if (!([C, w, a, d, s, V].every((x) => Number.isFinite(x) && x > 0) && s < 100)) throw new RangeError('inputs out of range');
  const La = (C * a * V) / 100; const wa = La * d * (1 - s / 100); return { La, wa, all: C * w * V, W: C * w * V - wa };
}
