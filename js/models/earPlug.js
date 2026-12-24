// Ear plugs on a noisy job: level at the ear LA - (NRR - 7)/2; allowed time 8/2^((L - 90)/5) hours (90 dBA for 8 hours, 5 dBA rule).
//   LA  noise, dBA;  R  noise reduction rating, dB
// Pure function. L, level at the ear, dBA;  t0, allowed time without plugs, t, with them, h.
export function earPlug({ LA, R }) {
  if (!([LA, R].every((x) => Number.isFinite(x) && x > 0) && R > 7)) throw new RangeError('inputs out of range');
  const f = (x) => 8 / 2 ** ((x - 90) / 5); const L = LA - (R - 7) / 2; return { L, t0: f(LA), t: f(L) };
}
