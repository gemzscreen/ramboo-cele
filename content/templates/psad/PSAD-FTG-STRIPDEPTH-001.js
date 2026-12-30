// PSAD-FTG-STRIPDEPTH-001 — strip footing: factored pressure, effective depth that needs no stirrups, shear there.
// Situation. Original scenario and wording (ROADMAP §3).
import { wallFootingDepth } from '../../../js/models/wallFootingDepth.js';
import { figWallOnStrip } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-STRIPDEPTH-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.wall-footings',
  archetype: 'Strip footing: factored pressure, effective depth that needs no stirrups, shear there',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    t: { min: 0.2, max: 0.4, step: 0.05, unit: 'm' },
    B: { min: 1.6, max: 3.6, step: 0.1, unit: 'm' },
    D: { min: 100, max: 300, step: 10, unit: 'kN/m' },
    Lv: { min: 50, max: 220, step: 10, unit: 'kN/m' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the pressure at service is 90 to 220 kPa', test: (v) => (v.D + v.Lv) / v.B >= 90 && (v.D + v.Lv) / v.B <= 220 },
    { rule: 'the depth is 150 mm or more', test: (v) => { let r; try { r = wallFootingDepth(v); } catch { return false; } return r.d >= 150 && r.d <= 450; } },
    { rule: 'the live load is not over the dead load', test: (v) => v.Lv <= v.D },
  ],

  stem: 'A reinforced concrete wall {t} m thick stands on the middle of a strip footing {B} m wide. It brings a dead load of {D} kN/m and a live load of {Lv} kN/m. Use 1.2D + 1.6L for strength, and neglect the weight of the footing and of the soil on it, which the soil below carries directly. f′<sub>c</sub> = {fc} MPa, normal weight. The footing has no stirrups, so the design shear strength of the concrete for a strip 1 m long is 0.75(0.17√f′<sub>c</sub>)b<sub>w</sub>d.',

  figure: figWallOnStrip,
  model: wallFootingDepth,
  live: null,

  items: [
    {
      ask: 'Determine the factored soil pressure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutFactors', value: (v, r) => (v.D + v.Lv) / v.B },
        { name: 'usedOneFactor', value: (v, r) => (1.4 * (v.D + v.Lv)) / v.B },
        { name: 'swappedFactors', value: (v, r) => (1.6 * v.D + 1.2 * v.Lv) / v.B },
        { name: 'usedOverhangs', value: (v, r) => (1.2 * v.D + 1.6 * v.Lv) / (v.B - v.t) },
        { name: 'usedDeadFactorOnly', value: (v, r) => (1.2 * (v.D + v.Lv)) / v.B },
        { name: 'usedLiveFactorOnly', value: (v, r) => (1.6 * (v.D + v.Lv)) / v.B },
      ],
    },
    {
      ask: 'Determine the least effective depth for one-way shear.',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookShearAtFace', value: (v, r) => (1000 * r.q * r.x) / r.vc },
        { name: 'leftOutPhi', value: (v, r) => (1000 * r.q * r.x) / (r.q + r.vc / 0.75) },
        { name: 'measuredFromCenter', value: (v, r) => (1000 * r.q * v.B) / 2 / (r.q + r.vc) },
        { name: 'usedPunchingStress', value: (v, r) => (1000 * r.q * r.x) / (r.q + r.vc / 0.17 * 0.33) },
        { name: 'usedServiceLoads', value: (v, r) => (1000 * ((v.D + v.Lv) / v.B) * r.x) / ((v.D + v.Lv) / v.B + r.vc) },
        { name: 'usedHalfDepth', value: (v, r) => (1000 * r.q * r.x) / (r.q / 2 + r.vc) },
      ],
    },
    {
      ask: 'With that depth, determine the factored shear at the critical section for one-way shear.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookShearAtFace', value: (v, r) => r.q * r.x },
        { name: 'tookHalfDepth', value: (v, r) => r.q * (r.x - r.d / 2000) },
        { name: 'usedNominalStrength', value: (v, r) => r.V / 0.75 },
        { name: 'measuredFromCenter', value: (v, r) => r.q * (v.B / 2 - r.d / 1000) },
        { name: 'usedShearInsideSection', value: (v, r) => (r.q * r.d) / 1000 },
        { name: 'usedServiceLoads', value: (v, r) => ((v.D + v.Lv) / v.B) * (r.x - r.d / 1000) },
      ],
      valid: (x) => x > 5,
    },
  ],

  solution: (v, r) => [
    `Pressure: [1.2(${v.D}) + 1.6(${v.Lv})]/${v.B} = ${say(r.q)} kPa.`,
    `The footing sticks out (${v.B} − ${v.t})/2 = ${g(r.x)} m on each side. The critical section is at a distance d from the face of the wall.`,
    `Shear for 1 m: ${g(r.q)}(${g(r.x)} − d). Strength: 0.75(0.17)√${v.fc}(1000)d = ${g(r.vc)}d, both in kN with d in m.`,
    `Equal: d = ${g(r.q)}(${g(r.x)})/(${g(r.q)} + ${g(r.vc)}) = ${g(r.d / 1000)} m, or ${say(r.d)} mm.`,
    `Shear there: ${g(r.q)}(${g(r.x)} − ${g(r.d / 1000)}) = ${say(r.V)} kN, the same as ${g(r.vc)}(${g(r.d / 1000)}).`,
  ],

  refs: ['NSCP 2015 Section 422.5.5.1 (one-way shear strength of concrete)', 'NSCP 2015 Section 413.2.7 (critical sections of footings)'],

  // Hand-solved: (180 + 160)/2 = 170; 170(0.85)/(170 + 584.27) = 0.1916 m; 170(0.6584) = 111.9.
  reference_instance: { vars: { t: 0.3, B: 2, D: 150, Lv: 100, fc: 21 }, answers: ['170', '192', '112'] },

  status: 'verified',
  bank_version: null,
};
