// HGE-BUOY-INCLINE-001 — inclining test of a barge: metacentric height, center of gravity, shift for another heel.
// Situation. Original scenario and wording (ROADMAP §3).
import { incliningTest } from '../../../js/models/incliningTest.js';
import { figIncliningTest } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-INCLINE-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Inclining test of a barge: metacentric height, center of gravity, shift for another heel',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 7, max: 14, step: 1, unit: 'm' },
    L: { min: 18, max: 40, step: 2, unit: 'm' },
    d: { min: 1, max: 2.2, step: 0.1, unit: 'm' },
    w: { min: 20, max: 80, step: 5, unit: 'kN' },
    x: { min: 3, max: 6, step: 0.5, unit: 'm' },
    q: { min: 0.5, max: 2, step: 0.1, unit: '°' },
    q2: { min: 1, max: 4, step: 0.5, unit: '°' },
  },
  constraints: [
    { rule: 'the metacentric height is 0.8 to 5 m', test: (v) => { let r; try { r = incliningTest(v); } catch { return false; } return r.GM >= 0.8 && r.GM <= 5; } },
    { rule: 'the center of gravity is above the center of buoyancy', test: (v) => { let r; try { r = incliningTest(v); } catch { return false; } return r.KG >= 0.7 * v.d && r.KG <= 2 * v.d + 0.5; } },
    { rule: 'the weight stays on the deck', test: (v) => { let r; try { r = incliningTest(v); } catch { return false; } return r.x2 <= 0.9 * v.B && Math.abs(r.x2 - v.x) >= 0.5; } },
    { rule: 'the first move stays on the deck', test: (v) => v.x <= 0.7 * v.B },
  ],

  stem: 'A box-shaped barge {B} m wide and {L} m long floats level in fresh water with a draft of {d} m, counted with a weight of {w} kN that stands on its deck. To test its stability, the crew moves this weight {x} m straight across the deck. A plumb line then shows a heel of {q}°. Later the crew wants a heel of {q2}°. Take the metacenter as fixed at small angles, and the unit weight of water as 9.81 kN/m³.',

  figure: figIncliningTest,
  model: incliningTest,
  live: null,

  items: [
    {
      ask: 'Determine the metacentric height of the barge.',
      pick: 'GM', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedHalfDisplacement', value: (v, r) => 2 * r.GM },
        { name: 'gaveMetacentricRadius', value: (v, r) => r.BM },
        { name: 'usedSineOfTwice', value: (v, r) => (v.w * v.x) / (r.W * Math.sin((2 * v.q * Math.PI) / 180)) },
        { name: 'tookGravityAtWaterline', value: (v, r) => r.BM - v.d / 2 },
        { name: 'gaveMetacenterAboveBottom', value: (v, r) => r.BM + v.d / 2 },
      ],
    },
    {
      ask: 'How high is the center of gravity of the loaded barge above its bottom?',
      pick: 'KG', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutBuoyancyHeight', value: (v, r) => r.BM - r.GM },
        { name: 'usedWholeDraft', value: (v, r) => v.d + r.BM - r.GM },
        { name: 'gaveMetacenter', value: (v, r) => v.d / 2 + r.BM },
        { name: 'subtractedHalfDraft', value: (v, r) => Math.abs(r.BM - r.GM - v.d / 2) },
        { name: 'tookItAtWaterline', value: (v, r) => v.d },
        { name: 'addedMetacentricHeight', value: (v, r) => v.d / 2 + r.GM },
      ],
    },
    {
      ask: 'From its first position, how far must the weight be moved for the heel that the crew wants later?',
      pick: 'x2', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedInverseRatio', value: (v, r) => (v.x * v.x) / r.x2 },
        { name: 'gaveExtraMove', value: (v, r) => Math.abs(r.x2 - v.x) },
        { name: 'addedMoves', value: (v, r) => r.x2 + v.x },
        { name: 'usedSquares', value: (v, r) => (r.x2 * r.x2) / v.x },
        { name: 'usedRoot', value: (v, r) => Math.sqrt(r.x2 * v.x) },
      ],
    },
  ],

  solution: (v, r) => [
    `Displacement: 9.81(${v.B})(${v.L})(${v.d}) = ${g(r.W)} kN.`,
    `Moving the weight shifts the center of gravity sideways by wx/W, and the barge heels until it is again right below the metacenter: wx = W(GM) tan θ.`,
    `GM = ${v.w}(${v.x})/[${g(r.W)} tan ${v.q}°] = ${say(r.GM)} m.`,
    `Metacenter above the bottom: ${v.d}/2 + ${v.B}²/[12(${v.d})] = ${g(v.d / 2 + r.BM)} m. Center of gravity: ${g(v.d / 2 + r.BM)} − ${g(r.GM)} = ${say(r.KG)} m.`,
    `For ${v.q2}°: x = ${v.x} tan ${v.q2}°/tan ${v.q}° = ${say(r.x2)} m.`,
  ],

  refs: ['Fluid mechanics: metacentric height and the inclining test'],

  // Hand-solved: 200/[2354.4(0.026186)] = 3.244; 0.75 + 3.556 − 3.244 = 1.06; 5(0.034921)/0.026186 = 6.67.
  reference_instance: { vars: { B: 8, L: 20, d: 1.5, w: 40, x: 5, q: 1.5, q2: 2 }, answers: ['3.24', '1.06', '6.67'] },

  status: 'verified',
  bank_version: null,
};
