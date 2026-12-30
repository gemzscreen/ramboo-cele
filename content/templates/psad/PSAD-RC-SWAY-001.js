// PSAD-RC-SWAY-001 — story that can sway: stability index, magnifier, design moment of a column.
// Situation. Original scenario and wording (ROADMAP §3).
import { swayColumn } from '../../../js/models/swayColumn.js';
import { figSwayStory } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SWAY-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.slender-columns',
  archetype: 'Story that can sway: stability index, magnifier, design moment of a column',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 5000, max: 14000, step: 200, unit: 'kN' },
    d: { min: 6, max: 20, step: 1, unit: 'mm' },
    V: { min: 200, max: 700, step: 10, unit: 'kN' },
    l: { min: 3, max: 4.5, step: 0.1, unit: 'm' },
    Mns: { min: 15, max: 60, step: 5, unit: 'kN·m' },
    Ms: { min: 60, max: 180, step: 5, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the story sways, but the simple magnifier may still be used', test: (v) => { let r; try { r = swayColumn(v); } catch { return false; } return r.Q >= 0.06 && r.Q <= 0.32; } },
    { rule: 'the second-order moment stays within 1.4 times the first', test: (v) => { let r; try { r = swayColumn(v); } catch { return false; } return r.M <= 1.4 * (v.Mns + v.Ms); } },
  ],

  stem: 'A concrete building has no shear walls, so its frames can sway. In one story the factored vertical loads of all the columns add up to {P:comma} kN and the factored story shear is {V} kN. A first-order elastic analysis with cracked sections, for the same load combination, gives a sideways movement of {d} mm between the bottom and the top of the story. The story is {l} m high between the centers of the joints. At one end of a certain column the factored moments are {Mns} kN·m from loads that cause no sway and {Ms} kN·m from loads that cause sway, and both turn in the same direction.',

  figure: figSwayStory,
  model: swayColumn,
  live: null,

  items: [
    {
      ask: 'Determine the stability index Q of the story.',
      pick: 'Q', unit: '', sig: 3,
      distractors: [
        { name: 'countedMovementTwice', value: (v, r) => 2 * r.Q },
        { name: 'leftOutHeight', value: (v, r) => (v.P * v.d) / (v.V * 1000) },
        { name: 'tookHalf', value: (v, r) => r.Q / 2 },
        { name: 'usedPartOfHeight', value: (v, r) => r.Q / 0.75 },
        { name: 'usedOnePlusQ', value: (v, r) => r.Q / (1 + r.Q) },
        { name: 'gaveMagnifiedIndex', value: (v, r) => r.Q / (1 - r.Q) },
      ],
      valid: (x) => x < 2,
    },
    {
      ask: 'Determine the sway moment magnifier δ<sub>s</sub> = 1/(1 − Q).',
      pick: 'ds', unit: '', sig: 3,
      distractors: [
        { name: 'addedIndex', value: (v, r) => 1 + r.Q },
        { name: 'usedThreeQuarters', value: (v, r) => 1 / (1 - r.Q / 0.75) },
        { name: 'tookInverse', value: (v, r) => 1 - r.Q },
        { name: 'usedHalfOfIndex', value: (v, r) => 1 / (1 - r.Q / 2) },
        { name: 'squaredIt', value: (v, r) => r.ds * r.ds },
        { name: 'tookRoot', value: (v, r) => Math.sqrt(r.ds) },
      ],
      valid: (x) => x > 0,
    },
    {
      ask: 'Determine the magnified moment at that end of the column.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'magnifiedBoth', value: (v, r) => r.ds * (v.Mns + v.Ms) },
        { name: 'magnifiedOtherMoment', value: (v, r) => r.ds * v.Mns + v.Ms },
        { name: 'leftOutMagnifier', value: (v, r) => v.Mns + v.Ms },
        { name: 'leftOutNonsway', value: (v, r) => r.ds * v.Ms },
        { name: 'subtractedNonsway', value: (v, r) => Math.abs(r.ds * v.Ms - v.Mns) },
        { name: 'combinedBySquares', value: (v, r) => Math.hypot(v.Mns, r.ds * v.Ms) },
      ],
    },
  ],

  solution: (v, r) => [
    `Q = ΣP<sub>u</sub>Δ<sub>o</sub>/(V<sub>us</sub>ℓ<sub>c</sub>) = ${v.P}(${v.d})/[${v.V}(${g(1000 * v.l)})] = ${say(r.Q)}. It is more than 0.05, so the story counts as a sway story.`,
    `δ<sub>s</sub> = 1/(1 − ${g(r.Q)}) = ${say(r.ds)}. It is not more than 1.5, so this simple method is allowed.`,
    `Only the sway moment is magnified: M = M<sub>ns</sub> + δ<sub>s</sub>M<sub>s</sub> = ${v.Mns} + ${g(r.ds)}(${v.Ms}) = ${say(r.M)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 406.6.4: moment magnification in sway frames'],

  // Hand-solved: 9000(12)/[225(4000)] = 0.120; 1/0.88 = 1.14; 60 + 1.13636(110) = 185.
  reference_instance: { vars: { P: 9000, d: 12, V: 225, l: 4, Mns: 60, Ms: 110 }, answers: ['0.120', '1.14', '185'] },

  status: 'verified',
  bank_version: null,
};
