// PSAD-STEEL-BEAMSPACING-001 — floor on equal steel beams: design moment, widest spacing by strength, widest spacing by deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamSpacing } from '../../../js/models/beamSpacing.js';
import { figBeamSpacing } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BEAMSPACING-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Floor on equal steel beams: design moment, widest spacing by strength, widest spacing by deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 6, max: 12, step: 0.5, unit: 'm' },
    Z: { min: 600, max: 2800, step: 50, unit: '× 10³ mm³' },
    I: { min: 100, max: 700, step: 20, unit: '× 10⁶ mm⁴' },
    D: { min: 3, max: 6, step: 0.5, unit: 'kPa' },
    W: { min: 1.9, max: 4.8, step: 0.1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a section that can be bought', test: (v) => (1000 * v.I) / v.Z >= 150 && (1000 * v.I) / v.Z <= 260 },
    { rule: 'spacings for a usual slab', test: (v) => { let r; try { r = beamSpacing(v); } catch { return false; } return r.s >= 1.8 && r.s <= 4.5 && r.k >= 1.5 && r.k <= 5; } },
  ],

  stem: 'A concrete floor rests on parallel steel beams that all have the same distance from each other. Each beam is simply supported over {L} m. Its section is compact, with a plastic modulus of {Z} × 10³ mm³ and a moment of inertia of {I} × 10⁶ mm⁴. The slab braces the beam along its whole length, but it does not act together with it. F<sub>y</sub> = 345 MPa and E = 200 GPa. The dead load is {D} kPa, with an allowance for the weight of the beams, and the live load is {W} kPa. Use NSCP 2015 with LRFD (φ = 0.90) and the combination 1.2D + 1.6L.',

  figure: figBeamSpacing,
  model: beamSpacing,
  live: null,

  items: [
    {
      ask: 'Determine the design moment strength of a beam.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.M / 0.9 },
        { name: 'allowable', value: (v, r) => r.M / 0.9 / 1.67 },
        { name: 'yieldMoment', value: (v, r) => r.M / 1.14 },
        { name: 'mildSteel', value: (v, r) => (0.9 * 248 * v.Z) / 1000 },
        { name: 'shearPhi', value: (v, r) => r.M / 0.9 * 0.75 },
        { name: 'phiTwice', value: (v, r) => 0.9 * r.M },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'What is the widest spacing of the beams that this strength allows?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'noFactors', value: (v, r) => (8 * r.M) / ((v.D + v.W) * v.L * v.L) },
        { name: 'allFixed', value: (v, r) => (12 * r.M) / (r.q * v.L * v.L) },
        { name: 'noPhi', value: (v, r) => r.s / 0.9 },
        { name: 'liveOnly', value: (v, r) => (8 * r.M) / (1.6 * v.W * v.L * v.L) },
        { name: 'deadHeavier', value: (v, r) => (8 * r.M) / ((1.4 * v.D + 1.7 * v.W) * v.L * v.L) },
        { name: 'byDeflection', value: (v, r) => r.k },
        { name: 'half', value: (v, r) => r.s / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'What is the widest spacing if the live load shall bend the beams by no more than L/360?',
      pick: 'k', unit: 'm', sig: 3,
      distractors: [
        { name: 'allLoad', value: (v, r) => (r.k * v.W) / (v.D + v.W) },
        { name: 'factoredLive', value: (v, r) => r.k / 1.6 },
        { name: 'L240', value: (v, r) => 1.5 * r.k },
        { name: 'byStrength', value: (v, r) => r.s },
        { name: 'factoredAll', value: (v, r) => (r.k * v.W) / r.q },
        { name: 'L300', value: (v, r) => 1.2 * r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
  ],

  solution: (v, r) => [
    `φM<sub>p</sub> = 0.9(345)(${v.Z} × 10³)/10⁶ = ${say(r.M)} kN·m.`,
    `Factored load: 1.2(${v.D}) + 1.6(${v.W}) = ${g(r.q)} kPa. A beam with the spacing s carries ${g(r.q)}s per meter, so ${g(r.q)}s(${v.L})²/8 = ${g(r.M)} and s = ${say(r.s)} m.`,
    `5(${v.W}s)L⁴/(384EI) = L/360. With EI = 200(${v.I}) = ${g(200 * v.I)} kN·m²: s = 384(${g(200 * v.I)})/[5(360)(${v.W})(${v.L})³] = ${say(r.k)} m. The ${r.k < r.s ? 'deflection' : 'strength'} decides here, with the smaller of the two spacings.`,
  ],

  refs: ['NSCP 2015 Section 506.2 and load combination 203.3: beams of a floor'],

  // Hand-solved: 8 m, 1100, 200, 4.5 and 4 kPa: 341.6; 3.618; 4.167.
  reference_instance: { vars: { L: 8, Z: 1100, I: 200, D: 4.5, W: 4 }, answers: ['342', '3.62', '4.17'] },

  status: 'verified',
  bank_version: null,
};
