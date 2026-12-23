// HGE-LEP-TIEBACK-001 — grouted anchor for a cut: stress at the middle of the bond, capacity, spacing along the wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { groundAnchor } from '../../../js/models/groundAnchor.js';
import { figGroundAnchor } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-TIEBACK-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.braced-cuts',
  archetype: 'Grouted anchor for a cut: stress at the middle of the bond, capacity, spacing along the wall',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    a: { min: 15, max: 30, step: 5, unit: '°' },
    Lf: { min: 5, max: 9, step: 0.5, unit: 'm' },
    Lb: { min: 4, max: 8, step: 0.5, unit: 'm' },
    d: { min: 100, max: 200, step: 25, unit: 'mm' },
    y: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
    q: { min: 30, max: 38, step: 1, unit: '°' },
    K: { min: 0.8, max: 1.4, step: 0.1, unit: '' },
    FS: { min: 2, max: 3, step: 0.25, unit: '' },
    p: { min: 40, max: 140, step: 10, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the middle of the bond is 4.5 m deep or more', test: (v) => { let r; try { r = groundAnchor(v); } catch { return false; } return r.z >= 4.5; } },
    { rule: 'the spacing is 1.2 to 4 m', test: (v) => { let r; try { r = groundAnchor(v); } catch { return false; } return r.s >= 1.2 && r.s <= 4; } },
  ],

  stem: 'The vertical wall of a cut in dry sand is held by a row of grouted anchors. Each anchor starts {h} m below the ground surface and slopes {a}° below the horizontal. Its first {Lf} m is free, and the next {Lb} m is bonded to the sand by grout in a hole {d} mm in diameter. The sand weighs {y} kN/m³ and its friction angle is {q}°. Take the pressure of the sand on the grout as K = {K} times the vertical stress at the middle of the bonded length, with the full friction angle between grout and sand.',

  figure: figGroundAnchor,
  model: groundAnchor,
  live: null,

  items: [
    {
      ask: 'Determine the vertical stress in the sand at the middle of the bonded length.',
      pick: 'sv', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedLengthAsDepth', value: (v, r) => v.y * (v.h + v.Lf + v.Lb / 2) },
        { name: 'usedCosine', value: (v, r) => v.y * (v.h + (v.Lf + v.Lb / 2) * Math.cos((v.a * Math.PI) / 180)) },
        { name: 'leftOutHeadDepth', value: (v, r) => v.y * (r.z - v.h) },
        { name: 'usedEndOfBond', value: (v, r) => v.y * (v.h + (v.Lf + v.Lb) * Math.sin((v.a * Math.PI) / 180)) },
        { name: 'usedStartOfBond', value: (v, r) => v.y * (v.h + v.Lf * Math.sin((v.a * Math.PI) / 180)) },
        { name: 'usedHeadDepth', value: (v, r) => v.y * v.h },
      ],
    },
    {
      ask: 'Determine the largest force that the bond can carry along the anchor.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPressureFactor', value: (v, r) => r.T / v.K },
        { name: 'usedRadius', value: (v, r) => r.T / 2 },
        { name: 'usedWholeLength', value: (v, r) => (r.T * (v.Lf + v.Lb)) / v.Lb },
        { name: 'leftOutFriction', value: (v, r) => r.T / Math.tan((v.q * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => r.T * Math.cos((v.q * Math.PI) / 180) },
        { name: 'leftOutPi', value: (v, r) => r.T / Math.PI },
        { name: 'usedFreeLength', value: (v, r) => (r.T * v.Lf) / v.Lb },
      ],
    },
    {
      ask: 'The wall needs a horizontal force of {p} kN from the anchors for each meter of its length. What spacing of the anchors along the wall gives a factor of safety of {FS} on the bond?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutSlope', value: (v, r) => r.T / (v.FS * v.p) },
        { name: 'leftOutSafety', value: (v, r) => r.s * v.FS },
        { name: 'usedSine', value: (v, r) => r.s * Math.tan((v.a * Math.PI) / 180) },
        { name: 'dividedByCosine', value: (v, r) => r.s / Math.cos((v.a * Math.PI) / 180) ** 2 },
        { name: 'usedSafetyTwice', value: (v, r) => r.s / v.FS },
      ],
      valid: (x) => x > 0.2,
    },
  ],

  solution: (v, r) => [
    `Depth of the middle of the bond: ${v.h} + (${v.Lf} + ${v.Lb / 2}) sin ${v.a}° = ${g(r.z)} m.`,
    `σ<sub>v</sub> = ${v.y}(${g(r.z)}) = ${say(r.sv)} kPa.`,
    `Side of the grout: π(${v.d / 1000})(${v.Lb}) = ${g(r.area)} m².`,
    `T = ${g(r.area)}(${v.K})(${g(r.sv)}) tan ${v.q}° = ${say(r.T)} kN.`,
    `Horizontal part of the safe force: ${g(r.T)} cos ${v.a}°/${v.FS} = ${g(r.s * v.p)} kN.`,
    `Spacing: ${g(r.s * v.p)}/${v.p} = ${say(r.s)} m.`,
  ],

  refs: ['Foundation engineering: ground anchors in sand'],

  // Hand-solved: 17(2 + 8.5 sin 30°) = 106; 2.3562(1.2)(106.25) tan 35° = 210; 210.35 cos 30°/2/60 = 1.52.
  reference_instance: { vars: { h: 2, a: 30, Lf: 6, Lb: 5, d: 150, y: 17, q: 35, K: 1.2, FS: 2, p: 60 }, answers: ['106', '210', '1.52'] },

  status: 'verified',
  bank_version: null,
};
