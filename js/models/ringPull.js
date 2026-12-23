// Thin wire ring lifted out of a liquid: the film pulls along the inside and the outside of the ring. Water 0.0728 N/m.
//   D  mean diameter of the ring, mm;  m  its mass, g;  F  force when the film of the second liquid breaks, mN;  d  bore of a glass tube, mm (same unit weight as water)
// Pure function. W, weight, film, pull of the water film, Fw, force in water, mN;  s, surface tension of the second liquid, mN/m;  h, its rise in the tube, mm.
export function ringPull({ D, m, F, d }) {
  if (!([D, m, F, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = 9.81 * m; const len = (2 * Math.PI * D) / 1000; const film = 72.8 * len; if (!(F > W)) throw new RangeError('no pull'); const s = (F - W) / len; return { W, len, film, Fw: W + film, s, h: (4 * s) / (9.81 * d) };
}
