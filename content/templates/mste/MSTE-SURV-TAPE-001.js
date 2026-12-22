// MSTE-SURV-TAPE-001 — temperature and pull corrections for a steel tape.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tapeCorrections } from '../../../js/models/tapeCorrections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => tapeCorrections({ ...v, Ts: 20, Ps: 50, E: 200000, alpha: 0.0000116 });

export default {
  id: 'MSTE-SURV-TAPE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Steel tape: combined temperature and pull correction for a measured line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 200, max: 600, step: 50, unit: 'm' },
    T: { min: 28, max: 40, step: 2, unit: '°C' },
    P: { min: 80, max: 150, step: 10, unit: 'N' },
    A: { min: 4, max: 6, step: 1, unit: 'mm²' },
  },
  constraints: [],

  stem: 'A line on a road project is measured as {D} m with a steel tape that is fully supported on the ground. The tape has its nominal length at 20 °C under a '
    + 'pull of 50 N. During the measurement the tape is at {T} °C and the pull is {P} N. The tape has a cross-section of {A} mm², '
    + 'a modulus of elasticity of 200 000 MPa and a coefficient of expansion of 0.0000116 per °C.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the total correction to be added to the measured length for temperature and pull.',
      pick: 'total', unit: 'mm', sig: 3,
      distractors: [
        { name: 'temperatureOnly', value: (v, r) => r.ct },
        { name: 'pullOnly', value: (v, r) => r.cp },
        { name: 'subtractedPullCorrection', value: (v, r) => Math.abs(r.ct - r.cp) },
        { name: 'usedFullTemperatureInsteadOfChange', value: (v, r) => 0.0116 * v.T * v.D + r.cp },
        { name: 'usedFullPullInsteadOfChange', value: (v, r) => r.ct + (v.P * v.D * 1000) / (v.A * 200000) },
      ],
    },
  ],

  solution: (v, r) => [
    'Heat and extra pull both make the tape longer than its nominal length, so it reads short and both corrections are added.',
    `Temperature: C<sub>t</sub> = α(T − T<sub>s</sub>)D = 0.0000116(${v.T} − 20)(${v.D}) = ${g(r.ct / 1000)} m = ${g(r.ct)} mm.`,
    `Pull: C<sub>p</sub> = (P − P<sub>s</sub>)D/(AE) = (${v.P} − 50)(${v.D})/[(${v.A})(200 000)] = ${g(r.cp / 1000)} m = ${g(r.cp)} mm.`,
    `Total correction = ${g(r.ct)} + ${g(r.cp)} = ${f(r.total)} mm, added to the measured ${v.D} m.`,
  ],

  refs: ['Surveying: tape corrections Ct = α(T − Ts)L and Cp = (P − Ps)L/(AE)'],

  // Hand-solved: Ct = 0.0000116(12)(300) = 0.04176 m; Cp = 50(300)/(5 x 200000) = 0.015 m; total 56.76 mm.
  reference_instance: { vars: { D: 300, T: 32, P: 100, A: 5 }, answers: ['56.8'] },

  status: 'verified',
  bank_version: null,
};
