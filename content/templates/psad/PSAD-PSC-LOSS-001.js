// PSAD-PSC-LOSS-001 — pretensioned beam: concrete stress at the tendon at transfer, elastic shortening loss, stress left after all losses.
// Situation. Original scenario and wording (ROADMAP §3).
import { elasticShortening } from '../../../js/models/elasticShortening.js';
import { figPretensioned } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-PSC-LOSS-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.prestress-losses',
  archetype: 'Pretensioned beam: concrete stress at the tendon at transfer, elastic shortening loss, stress left after all losses',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 500, max: 700, step: 50, unit: 'mm' },
    e: { min: 120, max: 240, step: 20, unit: 'mm' },
    Aps: { min: 500, max: 1100, step: 50, unit: 'mm²' },
    fpi: { min: 1200, max: 1350, step: 25, unit: 'MPa' },
    Mg: { min: 30, max: 80, step: 5, unit: 'kN·m' },
    n: { min: 6, max: 8, step: 0.5, unit: '' },
    later: { min: 120, max: 200, step: 10, unit: 'MPa' },
  },
  constraints: [
    { rule: 'tendon at 20% to 38% of the depth below the centroid', test: (v) => v.e / v.h >= 0.2 && v.e / v.h <= 0.38 },
    { rule: 'concrete stress at the tendon between 6 and 16 MPa', test: (v) => { const A = v.b * v.h; const I = (v.b * v.h ** 3) / 12; const P = v.Aps * v.fpi; const s = P / A + (P * v.e * v.e) / I - (v.Mg * 1e6 * v.e) / I; return s >= 6 && s <= 16; } },
    { rule: 'own weight takes away at least 1 MPa at the tendon', test: (v) => elasticShortening(v).weight >= 1 },
  ],

  stem: 'A pretensioned beam has a rectangular section {b} mm wide and {h} mm deep, with {Aps} mm² of straight tendons {e} mm below the centroid. The tendons are at {fpi} MPa just before transfer. At transfer the beam cambers and carries only its own weight, which gives a moment of {Mg} kN·m at the section studied. The modular ratio of the tendons to the concrete at transfer is {n}. As an approximation, use the gross section and the force just before transfer. Creep, shrinkage and relaxation later take away another {later} MPa.',

  figure: figPretensioned,
  model: elasticShortening,
  live: null,

  items: [
    {
      ask: 'Determine the compressive stress in the concrete at the level of the tendons just after transfer.',
      pick: 'fcs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => r.axial + r.ecc },
        { name: 'leftOutEccentricity', value: (v, r) => r.axial },
        { name: 'addedOwnWeight', value: (v, r) => r.axial + r.ecc + r.weight },
        { name: 'gaveBottomFiber', value: (v, r) => r.axial + ((r.ecc - r.weight) * v.h) / (2 * v.e) },
        { name: 'leftOutAxialPart', value: (v, r) => Math.abs(r.ecc - r.weight) },
      ],
    },
    {
      ask: 'Determine the loss of stress in the tendons from elastic shortening.',
      pick: 'ES', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => v.n * (r.axial + r.ecc) },
        { name: 'leftOutEccentricity', value: (v, r) => v.n * r.axial },
        { name: 'tookHalfAsInPostTensioning', value: (v, r) => r.ES / 2 },
        { name: 'gaveConcreteStress', value: (v, r) => r.fcs },
        { name: 'addedOwnWeight', value: (v, r) => v.n * (r.axial + r.ecc + r.weight) },
      ],
    },
    {
      ask: 'Determine the total loss as a percentage of the stress just before transfer.',
      pick: 'loss', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutElasticShortening', value: (v, r) => (100 * v.later) / v.fpi },
        { name: 'leftOutLaterLosses', value: (v, r) => (100 * r.ES) / v.fpi },
        { name: 'dividedByStressLeft', value: (v, r) => (100 * (r.ES + v.later)) / r.fse },
        { name: 'gaveStressLeft', value: (v, r) => 100 - r.loss },
        { name: 'leftOutOwnWeight', value: (v, r) => (100 * (v.n * (r.axial + r.ecc) + v.later)) / v.fpi },
      ],
    },
  ],

  solution: (v, r) => [
    `Force just before transfer: P = ${v.Aps}(${v.fpi})/1000 = ${g(r.Pi)} kN. A = ${g(r.A)} mm² and I = ${v.b}(${v.h})³/12 = ${g(r.I / 1e9)}×10⁹ mm⁴.`,
    `At the tendons: P/A = ${g(r.axial)} MPa, and Pe²/I = ${g(r.ecc)} MPa from the eccentricity. The weight of the beam bends the other way: Me/I = ${g(r.weight)} MPa.`,
    `Concrete stress: ${g(r.axial)} + ${g(r.ecc)} − ${g(r.weight)} = ${f(r.fcs)} MPa compression. The force really drops a little at transfer, so this value is slightly high.`,
    `The bonded tendons shorten with the concrete, so the loss is n times this stress: ${v.n}(${g(r.fcs)}) = ${f(r.ES)} MPa.`,
    `Total loss: ${g(r.ES)} + ${v.later} = ${g(r.ES + v.later)} MPa, or ${f(r.loss)}% of ${v.fpi} MPa. The stress left is ${g(r.fse)} MPa.`,
  ],

  refs: ['Prestressed concrete, elastic shortening at transfer: Δfs = n·fcs with fcs = P/A + Pe²/I − Me/I', 'NSCP 2015 Section 420.3.2.6 — prestress losses'],

  // Hand-solved: Pi = 1040 kN; 5.778 + 7.704 - 2.000 = 11.48 MPa; ES = 7(11.4815) = 80.37; loss = 240.37/1300 = 18.49%.
  reference_instance: { vars: { b: 300, h: 600, e: 200, Aps: 800, fpi: 1300, Mg: 54, n: 7, later: 160 }, answers: ['11.5', '80.4', '18.5'] },

  status: 'verified',
  bank_version: null,
};
