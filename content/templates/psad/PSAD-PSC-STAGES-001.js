// PSAD-PSC-STAGES-001 — precast prestressed member: bottom stress at transfer and in service, added load to the tension limit.
// Situation. Original scenario and wording (ROADMAP §3).
import { stagedPrestress } from '../../../js/models/stagedPrestress.js';
import { figDoubleTee } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-STAGES-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'Precast prestressed member: bottom stress at transfer and in service, added load to the tension limit',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 200, max: 280, step: 20, unit: '10³ mm²' },
    I: { min: 6500, max: 9500, step: 250, unit: '10⁶ mm⁴' },
    yb: { min: 400, max: 440, step: 10, unit: 'mm' },
    e: { min: 250, max: 350, step: 25, unit: 'mm' },
    Pi: { min: 600, max: 1100, step: 50, unit: 'kN' },
    L: { min: 10, max: 14, step: 1, unit: 'm' },
    w: { min: 5, max: 15, step: 1, unit: 'kN/m' },
    fc: { min: 35, max: 42, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the section is one that a 600 mm double tee can have', test: (v) => { const q = (v.I * 1000) / (v.A * v.yb * (600 - v.yb)); return q >= 0.4 && q <= 0.56; } },
    { rule: 'at transfer the bottom stress is 6 to 15 MPa and the top is not in more tension than 1 MPa', test: (v) => { let r; try { r = stagedPrestress(v); } catch { return false; } return r.f1 >= 6 && r.f1 <= 15 && v.Pi / v.A - ((v.Pi * v.e) / 1000 - r.M0) * ((600 - v.yb) / v.I) >= -1; } },
    { rule: 'with the added load the bottom keeps at least 0.6 MPa of compression', test: (v) => { let r; try { r = stagedPrestress(v); } catch { return false; } return r.f2 >= 0.6; } },
    { rule: 'the top is under 0.45f′c in service', test: (v) => { let r; try { r = stagedPrestress(v); } catch { return false; } return (0.82 * v.Pi) / v.A - ((0.82 * v.Pi * v.e) / 1000 - r.M0 - (r.wmax * v.L * v.L) / 8) * ((600 - v.yb) / v.I) <= 0.45 * v.fc; } },
  ],

  stem: 'A precast double-tee floor unit 600 mm deep spans {L} m between simple supports. Its section has an area of {A} × 10³ mm² and a moment of inertia of {I} × 10⁶ mm⁴ about the level centroidal axis, which is {yb} mm above the bottom. The tendons are draped, and at midspan they are {e} mm below that axis. The prestressing force is {Pi} kN at transfer and 18% of it is lost with time. Concrete weighs 24 kN/m³ and f′<sub>c</sub> = {fc} MPa. In service the unit also carries an added uniform load of {w} kN/m.',

  figure: figDoubleTee,
  model: stagedPrestress,
  live: null,

  items: [
    {
      ask: 'Determine the compressive stress at the bottom of the midspan section just after transfer.',
      pick: 'f1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.p1 },
        { name: 'leftOutEccentricity', value: (v, r) => Math.abs(v.Pi / v.A - r.M0 / r.S) },
        { name: 'usedTopDistance', value: (v, r) => v.Pi / v.A + ((v.Pi * v.e) / 1000 - r.M0) * ((600 - v.yb) / v.I) },
        { name: 'tookLossesAtOnce', value: (v, r) => r.p2 - r.M0 / r.S },
        { name: 'addedWeight', value: (v, r) => r.p1 + r.M0 / r.S },
      ],
    },
    {
      ask: 'Determine the compressive stress at the bottom of the midspan section in service, after all losses.',
      pick: 'f2', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => r.p1 - ((r.self + v.w) * v.L ** 2) / 8 / r.S },
        { name: 'leftOutWeight', value: (v, r) => r.p2 - (v.w * v.L ** 2) / 8 / r.S },
        { name: 'leftOutAddedLoad', value: (v, r) => r.p2 - r.M0 / r.S },
        { name: 'reducedEverything', value: (v, r) => 0.82 * (r.p1 - ((r.self + v.w) * v.L ** 2) / 8 / r.S) },
      ],
    },
    {
      ask: 'What added uniform load, after all losses, brings the bottom of the midspan section to a tension of 0.62√f′<sub>c</sub>?',
      pick: 'wmax', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'keptWeight', value: (v, r) => r.wmax + r.self },
        { name: 'stoppedAtZero', value: (v, r) => (8 * r.p2 * r.S) / v.L ** 2 - r.self },
        { name: 'leftOutLosses', value: (v, r) => (8 * (r.p1 + r.limit) * r.S) / v.L ** 2 - r.self },
        { name: 'subtractedTension', value: (v, r) => (8 * (r.p2 - r.limit) * r.S) / v.L ** 2 - r.self },
      ],
    },
  ],

  solution: (v, r) => [
    `S<sub>b</sub> = I/y<sub>b</sub> = ${v.I} × 10⁶/${v.yb} = ${g(r.S)} × 10⁶ mm³. Weight of the unit: 24(${v.A / 1000}) = ${g(r.self)} kN/m, and its moment is ${g(r.self)}(${v.L})²/8 = ${g(r.M0)} kN·m.`,
    `Prestress at transfer: P/A + Pe/S<sub>b</sub> = ${v.Pi}/${v.A} + ${v.Pi}(${v.e / 1000})/${g(r.S)} = ${g(r.p1)} MPa.`,
    `At transfer: ${g(r.p1)} − ${g(r.M0)}/${g(r.S)} = ${say(r.f1)} MPa of compression.`,
    `After the losses the prestress gives 0.82(${g(r.p1)}) = ${g(r.p2)} MPa. The full moment is (${g(r.self)} + ${v.w})(${v.L})²/8 = ${g(((r.self + v.w) * v.L * v.L) / 8)} kN·m.`,
    `In service: ${g(r.p2)} − ${g(((r.self + v.w) * v.L * v.L) / 8)}/${g(r.S)} = ${say(r.f2)} MPa of compression.`,
    `Limit: 0.62√${v.fc} = ${g(r.limit)} MPa of tension. The moment may reach (${g(r.p2)} + ${g(r.limit)})(${g(r.S)}) = ${g((r.p2 + r.limit) * r.S)} kN·m, that is ${g(r.wmax + r.self)} kN/m in all.`,
    `Added load: ${g(r.wmax + r.self)} − ${g(r.self)} = ${say(r.wmax)} kN/m.`,
  ],

  refs: ['Prestressed concrete: f = P/A ± Pe/S ± M/S on the uncracked section', 'NSCP 2015 Section 424.5.2.1: Class U members, tension not over 0.62√f′<sub>c</sub>'],

  // Hand-solved: S 19.318; 3.462 + 16.306 = 19.767; − 5.814 = 13.95; 16.209 − 15.132 = 1.08; 19.877(19.318)/18 − 6.24 = 15.1.
  reference_instance: { vars: { A: 260, I: 8500, yb: 440, e: 350, Pi: 900, L: 12, w: 10, fc: 35 }, answers: ['14.0', '1.08', '15.1'] },

  status: 'verified',
  bank_version: null,
};
