// Hydraulic ram: much water falling a little lifts a little water high.
//   Q  water led to the ram, L/min;  h  fall to the ram, H  lift above the ram, m;  e  efficiency qH/(Qh), ep  efficiency of an electric pump, percent
// Pure function. q, water lifted, w, water that runs off, L/min;  E, electric energy for the same work in 30 days, kWh.
export function ramPump({ Q, h, H, e, ep }) {
  if (!([Q, h, H, e, ep].every((x) => Number.isFinite(x) && x > 0) && H > h && e <= 100 && ep <= 100)) throw new RangeError('inputs out of range');
  const q = ((e / 100) * Q * h) / H; const W = (9.81 * (q / 60) * H) / (ep / 100); return { q, w: Q - q, W, E: (W * 720) / 1000 };
}
