// Seepage under a sheet-pile wall from a flow net.
//   k  permeability, 10^-5 m/s;  H  head lost, m;  Nf, Nd  flow channels and drops;  l  length of the last square at the exit, m;  gsat  kN/m^3
// Pure function. q in m^3/day for each meter of wall; i, exit gradient; FS against piping.
export function flowNet({ k, H, Nf, Nd, l, gsat }) {
  if (!([k, H, Nf, Nd, l, gsat].every((x) => Number.isFinite(x) && x > 0) && gsat > 9.81)) throw new RangeError('inputs out of range');
  const drop = H / Nd; const i = drop / l; const critical = (gsat - 9.81) / 9.81; return { q: (k * 1e-5 * 86400 * H * Nf) / Nd, drop, i, critical, FS: critical / i };
}
