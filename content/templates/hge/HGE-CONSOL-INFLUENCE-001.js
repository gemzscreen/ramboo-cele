// HGE-CONSOL-INFLUENCE-001 — square footing on sand by the strain influence diagram: depth factor, first settlement, settlement after some years.
// Situation. Original scenario and wording (ROADMAP §3).
import { strainInfluence } from '../../../js/models/strainInfluence.js';
import { figStrainInfluence } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-INFLUENCE-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Square footing on sand by the strain influence diagram: depth factor, first settlement, settlement after some years',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 1.5, max: 3.5, step: 0.1, unit: 'm' },
    D: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    y: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 150, max: 320, step: 10, unit: 'kPa' },
    E1: { min: 6, max: 20, step: 1, unit: 'MPa' },
    E2: { min: 8, max: 40, step: 1, unit: 'MPa' },
    t: { min: 2, max: 40, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the lower sand is stiffer', test: (v) => v.E2 >= 1.3 * v.E1 && v.E2 <= 3 * v.E1 },
    { rule: 'the depth factor is 0.8 to 0.97', test: (v) => { let r; try { r = strainInfluence(v); } catch { return false; } return r.C1 >= 0.8 && r.C1 <= 0.97; } },
    { rule: 'the first settlement is 6 to 40 mm', test: (v) => { let r; try { r = strainInfluence(v); } catch { return false; } return r.S0 >= 6 && r.S0 <= 40; } },
  ],

  stem: 'A square footing {B} m wide rests {D} m below the surface of a dry sand that weighs {y} kN/m³. The pressure of the footing on the sand is {q} kPa, footing and soil above it included. The modulus of the sand is {E1} MPa from the base down to half the footing width, and {E2} MPa below that. Use the strain influence method (Schmertmann, 1970): S = C<sub>1</sub>C<sub>2</sub>Δq Σ(I<sub>z</sub>Δz/E), where Δq is the net pressure, C<sub>1</sub> = 1 − 0.5q<sub>0</sub>/Δq, q<sub>0</sub> is the pressure of the soil at the level of the base, and C<sub>2</sub> = 1 + 0.2 log(t/0.1), with t in years. I<sub>z</sub> varies linearly from 0 at the base to 0.6 at a depth of B/2, then back to 0 at a depth of 2B.',

  figure: figStrainInfluence,
  model: strainInfluence,
  live: null,

  items: [
    {
      ask: 'Determine the depth factor C<sub>1</sub>.',
      pick: 'C1', unit: '', sig: 3,
      distractors: [
        { name: 'usedGrossPressure', value: (v, r) => 1 - (0.5 * r.q0) / v.q },
        { name: 'leftOutHalf', value: (v, r) => 1 - r.q0 / r.qn },
        { name: 'gaveRatio', value: (v, r) => r.qn / v.q },
        { name: 'squaredFactor', value: (v, r) => r.C1 ** 2 },
        { name: 'addedPart', value: (v, r) => 1 + (0.5 * r.q0) / r.qn },
        { name: 'usedQuarter', value: (v, r) => 1 - (0.25 * r.q0) / r.qn },
        { name: 'usedOneAndAHalf', value: (v, r) => 1 - (1.5 * r.q0) / r.qn },
      ],
      valid: (x) => x > 0.3,
    },
    {
      ask: 'Determine the settlement just after loading, with C<sub>2</sub> = 1.',
      pick: 'S0', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedGrossPressure', value: (v, r) => r.C1 * v.q * r.sum },
        { name: 'leftOutDepthFactor', value: (v, r) => r.qn * r.sum },
        { name: 'usedUpperModulus', value: (v, r) => (r.C1 * r.qn * 0.6 * v.B) / v.E1 },
        { name: 'usedLowerModulus', value: (v, r) => (r.C1 * r.qn * 0.6 * v.B) / v.E2 },
        { name: 'usedPeakAsMean', value: (v, r) => 2 * r.S0 },
        { name: 'upperLayerOnly', value: (v, r) => (r.C1 * r.qn * r.a1) / v.E1 },
        { name: 'lowerLayerOnly', value: (v, r) => (r.C1 * r.qn * r.a2) / v.E2 },
      ],
    },
    {
      ask: 'Determine the settlement {t} years after loading.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedNaturalLog', value: (v, r) => r.S0 * (1 + 0.2 * Math.log(v.t / 0.1)) },
        { name: 'leftOutTenth', value: (v, r) => r.S0 * (1 + 0.2 * Math.log10(v.t)) },
        { name: 'leftOutDepthFactor', value: (v, r) => (r.S0 * r.C2) / r.C1 },
        { name: 'usedGrossPressure', value: (v, r) => (r.S * v.q) / r.qn },
        { name: 'usedOneTenth', value: (v, r) => r.S0 * (1 + 0.1 * Math.log10(v.t / 0.1)) },
      ],
    },
  ],

  solution: (v, r) => [
    `q<sub>0</sub> = ${v.y}(${v.D}) = ${g(r.q0)} kPa, so Δq = ${v.q} − ${g(r.q0)} = ${g(r.qn)} kPa.`,
    `C<sub>1</sub> = 1 − 0.5(${g(r.q0)})/${g(r.qn)} = ${say(r.C1)}.`,
    `Areas of the diagram: ½(0.6)(${g(v.B / 2)}) = ${g(r.a1)} m in the upper layer and ½(0.6)(${g(1.5 * v.B)}) = ${g(r.a2)} m in the lower one.`,
    `Σ = ${g(r.a1)}/${v.E1} + ${g(r.a2)}/${v.E2} = ${g(r.sum)} m/MPa.`,
    `S = ${g(r.C1)}(${g(r.qn)})(${g(r.sum)}) = ${say(r.S0)} mm. The kPa and the MPa leave the answer in millimeters.`,
    `C<sub>2</sub> = 1 + 0.2 log(${v.t}/0.1) = ${g(r.C2)}, so S = ${g(r.C2)}(${g(r.S0)}) = ${say(r.S)} mm.`,
  ],

  refs: ['Foundation engineering: settlement of footings on sand, strain influence method (Schmertmann, 1970)'],

  // Hand-solved: 1 − 9/180 = 0.950; 0.95(180)(0.03 + 0.045) = 12.8; 12.825(1.3398) = 17.2.
  reference_instance: { vars: { B: 2, D: 1, y: 18, q: 198, E1: 10, E2: 20, t: 5 }, answers: ['0.950', '12.8', '17.2'] },

  status: 'verified',
  bank_version: null,
};
