// Rope passed over a fixed round pipe with a load on one end (belt friction).
//   W  load, N;  mu  friction coefficient;  a  angle of contact, degrees;  H  pull available, N
// Pure function. hold and lift, least and largest pull without the load moving, N;  need, angle of contact for H to hold the load, degrees.
export function ropeOnPost({ W, mu, a, H }) {
  if (!([W, mu, a, H].every((x) => Number.isFinite(x) && x > 0) && H < W)) throw new RangeError('inputs out of range');
  const k = Math.exp((mu * a * Math.PI) / 180); return { k, hold: W / k, lift: W * k, need: (Math.log(W / H) / mu) * (180 / Math.PI) };
}
