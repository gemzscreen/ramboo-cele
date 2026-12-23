// Tension test of a reinforcing bar.
//   db  nominal diameter, mm;  Py, Pm  loads at yield and at the maximum, kN;  Lf  gauge length after the break, mm;  Lo  gauge length before, mm
// Pure function. Area in mm^2, stresses on the nominal area in MPa, elongation in percent.
export function barTension({ db, Py, Pm, Lf, Lo = 200 }) {
  if (![db, Py, Pm, Lf, Lo].every((x) => Number.isFinite(x) && x > 0) || Pm < Py || Lf < Lo) throw new RangeError('inputs must be positive and in order');
  const A = (Math.PI * db * db) / 4;
  return { A, fy: (Py * 1000) / A, fu: (Pm * 1000) / A, ratio: Pm / Py, elongation: (100 * (Lf - Lo)) / Lo };
}
