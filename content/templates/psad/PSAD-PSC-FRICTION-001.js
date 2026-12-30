// PSAD-PSC-FRICTION-001 — friction along a draped tendon: change of angle, stress at the far end, elongation.
// Situation. Original scenario and wording (ROADMAP §3).
import { tendonFriction } from '../../../js/models/tendonFriction.js';
import { figDrapedTendon } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-FRICTION-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.prestress-losses',
  archetype: 'Friction along a draped tendon: change of angle, stress at the far end, elongation',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    fj: { min: 1200, max: 1450, step: 25, unit: 'MPa' },
    e: { min: 250, max: 800, step: 25, unit: 'mm' },
    L: { min: 16, max: 36, step: 2, unit: 'm' },
    mu: { min: 0.15, max: 0.25, step: 0.01, unit: '' },
    K: { min: 1, max: 4, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the sag is 1/60 to 1/30 of the length', test: (v) => v.e >= (1000 * v.L) / 60 && v.e <= (1000 * v.L) / 30 },
    { rule: 'the loss is 6 to 18%', test: (v) => { let r; try { r = tendonFriction(v); } catch { return false; } return r.loss >= 6 && r.loss <= 18; } },
  ],

  stem: 'A post-tensioned beam {L} m long has a parabolic tendon that sags {e} mm at midspan below its level at the two ends. A jack at one end pulls the tendon to {fj} MPa while the other end is anchored. The coefficient of friction is {mu} per radian and the wobble coefficient is {K} × 10⁻³ per meter. The strands have a modulus of elasticity of 197 GPa. Take the length of the tendon as equal to that of the beam, and neglect the slip at the anchors.',

  figure: figDrapedTendon,
  model: tendonFriction,
  live: null,

  items: [
    {
      ask: 'Determine the total change of angle of the tendon from end to end.',
      pick: 'a', unit: 'rad', sig: 3,
      distractors: [
        { name: 'usedOneHalf', value: (v, r) => r.a / 2 },
        { name: 'usedChordSlope', value: (v, r) => r.a / 4 },
        { name: 'doubledIt', value: (v, r) => 2 * r.a },
        { name: 'usedSixForEight', value: (v, r) => (1.5 * r.a) / 2 },
        { name: 'usedTwelve', value: (v, r) => 1.5 * r.a },
      ],
    },
    {
      ask: 'Determine the stress in the tendon at the anchored end, just after the pull.',
      pick: 'fx', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWobble', value: (v, r) => v.fj * Math.exp(-v.mu * r.a) },
        { name: 'leftOutCurvature', value: (v, r) => v.fj * Math.exp((-v.K * v.L) / 1000) },
        { name: 'gaveMidspan', value: (v, r) => v.fj * Math.exp(-(v.mu * r.a + (v.K * v.L) / 1000) / 2) },
        { name: 'doubledExponent', value: (v, r) => (r.fx * r.fx) / v.fj },
        { name: 'leftOutCoefficient', value: (v, r) => v.fj * Math.exp(-r.a - (v.K * v.L) / 1000) },
        { name: 'gaveAverage', value: (v, r) => (v.fj + r.fx) / 2 },
      ],
    },
    {
      ask: 'Determine the elongation of the tendon, from the mean of the stresses at its two ends.',
      pick: 'el', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedJackStress', value: (v, r) => (v.fj * 1000 * v.L) / 197000 },
        { name: 'usedFarStress', value: (v, r) => (r.fx * 1000 * v.L) / 197000 },
        { name: 'usedHalfLength', value: (v, r) => r.el / 2 },
        { name: 'usedStressLoss', value: (v, r) => ((v.fj - r.fx) * 1000 * v.L) / 197000 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.el },
      ],
    },
  ],

  solution: (v, r) => [
    `Slope of the parabola at each end: 4(${v.e / 1000})/${v.L} = ${g(r.a / 2)} rad. The slope is reversed at the other end, so the whole change is 2(${g(r.a / 2)}) = ${say(r.a)} rad.`,
    `Exponent: μα + Kx = ${v.mu}(${g(r.a)}) + ${v.K / 1000}(${v.L}) = ${g(v.mu * r.a + (v.K * v.L) / 1000)}.`,
    `Stress at the anchored end: ${v.fj}e<sup>−${g(v.mu * r.a + (v.K * v.L) / 1000)}</sup> = ${say(r.fx)} MPa, a loss of ${say(r.loss)}%.`,
    `Mean stress: (${v.fj} + ${g(r.fx)})/2 = ${g((v.fj + r.fx) / 2)} MPa.`,
    `Elongation: ${g((v.fj + r.fx) / 2)}(${1000 * v.L})/197 000 = ${say(r.el)} mm. The crew compares it with the elongation read at the jack.`,
  ],

  refs: ['Prestressed concrete: friction loss, P = P<sub>j</sub>e<sup>−(μα + Kx)</sup>'],

  // Hand-solved: 8(0.4)/20 = 0.16; 1300e^(−0.072) = 1210; 1254.8(20 000)/197 000 = 127.
  reference_instance: { vars: { fj: 1300, e: 400, L: 20, mu: 0.2, K: 2 }, answers: ['0.160', '1210', '127'] },

  status: 'verified',
  bank_version: null,
};
