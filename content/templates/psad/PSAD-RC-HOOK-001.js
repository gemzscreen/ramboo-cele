// PSAD-RC-HOOK-001 — standard hook in an end column: development length, column depth, straight bar.
// Situation. Original scenario and wording (ROADMAP §3).
import { hookedBar } from '../../../js/models/hookedBar.js';
import { figHookedBar } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-HOOK-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.development-splices',
  archetype: 'Standard hook in an end column: development length, column depth, straight bar',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    db: { min: 20, max: 32, step: 4, unit: 'mm' },
    fc: { min: 21, max: 35, step: 3.5, unit: 'MPa' },
    c: { min: 50, max: 75, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'bars that are made', test: (v) => v.db !== 24 },
    { rule: 'the formula governs the hook', test: (v) => { let r; try { r = hookedBar(v); } catch { return false; } return 0.7 * r.base >= 8 * v.db && 0.7 * r.base >= 150; } },
  ],

  stem: 'The top bars of a beam end in an exterior column with standard 90° hooks. The bars are {db} mm in diameter, Grade 420 and uncoated. The concrete is normal weight, with a strength of {fc} MPa. The side cover of the hooks is 70 mm, and {c} mm of concrete is left behind the tail of the hook, so the cover factor is ψ<sub>c</sub> = 0.7. No ties are counted. NSCP 2015 gives ℓ<sub>dh</sub> = 0.24f<sub>y</sub>ψ<sub>e</sub>ψ<sub>c</sub>ψ<sub>r</sub>d<sub>b</sub>/(λ√f′<sub>c</sub>), but not less than 8d<sub>b</sub> or 150 mm. The column is not part of a special moment frame.',

  figure: figHookedBar,
  model: hookedBar,
  live: null,

  items: [
    {
      ask: 'Determine the development length of the hooked bar.',
      pick: 'ldh', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutCoverFactor', value: (v, r) => r.base },
        { name: 'gaveLeast', value: (v, r) => 8 * v.db },
        { name: 'usedTwelveDiameters', value: (v, r) => 12 * v.db },
        { name: 'alsoCountedTies', value: (v, r) => 0.8 * r.ldh },
        { name: 'usedTopBarFactor', value: (v, r) => 1.3 * r.ldh },
      ],
    },
    {
      ask: 'Determine the least depth of the column, parallel to the beam, that fits this hook.',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutCover', value: (v, r) => r.ldh },
        { name: 'addedTailDiameter', value: (v, r) => r.h + v.db },
        { name: 'addedBothCovers', value: (v, r) => r.h + v.c },
        { name: 'leftOutCoverFactor', value: (v, r) => r.base + v.c },
        { name: 'subtractedCover', value: (v, r) => r.ldh - v.c },
        { name: 'addedTail', value: (v, r) => r.h + 12 * v.db },
      ],
    },
    {
      ask: 'If the bar were straight, it would need ℓ<sub>d</sub> = f<sub>y</sub>ψ<sub>t</sub>ψ<sub>e</sub>d<sub>b</sub>/(Kλ√f′<sub>c</sub>), with K = 2.1 for bars up to 20 mm and K = 1.7 for larger bars. The spacing and the cover of the bars allow these values. Determine this length, with ψ<sub>t</sub> = 1.3 for top bars.',
      pick: 'ldt', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOtherConstant', value: (v, r) => (r.ldt * r.k) / (v.db >= 22 ? 2.1 : 1.7) },
        { name: 'usedOtherCases', value: (v, r) => (r.ldt * r.k) / (v.db >= 22 ? 1.1 : 1.4) },
        { name: 'leftOutTopBarFactor', value: (v, r) => r.ld },
        { name: 'usedCompression', value: (v, r) => (0.24 * 420 * v.db) / r.sq },
        { name: 'usedCoverFactor', value: (v, r) => 0.7 * r.ldt },
        { name: 'usedTopBarFactorTwice', value: (v, r) => 1.3 * r.ldt },
      ],
    },
  ],

  solution: (v, r) => [
    `ψ<sub>e</sub> = 1.0 for uncoated bars, ψ<sub>r</sub> = 1.0 because no ties are counted, and λ = 1.0 for normal weight. Without the cover factor: 0.24(420)(${v.db})/√${v.fc} = ${g(r.base)} mm.`,
    `With ψ<sub>c</sub> = 0.7: ℓ<sub>dh</sub> = 0.7(${g(r.base)}) = ${say(r.ldh)} mm. This is more than 8d<sub>b</sub> = ${8 * v.db} mm and 150 mm.`,
    `The length runs from the face of the column to the outside of the hook. Depth: ${g(r.ldh)} + ${v.c} = ${say(r.h)} mm.`,
    `Straight top bar: 420(1.3)(${v.db})/(${r.k}√${v.fc}) = ${say(r.ldt)} mm. The hook needs far less room.`,
  ],

  refs: ['NSCP 2015 Section 425.4.3: standard hooks in tension', 'NSCP 2015 Section 425.4.2: deformed bars in tension'],

  // Hand-solved: 0.7(476.2) = 333; + 60 = 393; 1.3(10 500)/8.996 = 1517.
  reference_instance: { vars: { db: 25, fc: 28, c: 60 }, answers: ['333', '393', '1520'] },

  status: 'verified',
  bank_version: null,
};
