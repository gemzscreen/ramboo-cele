// HGE-COMP-THEORY-001 — Compaction: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-COMP-THEORY-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.proctor',
  archetype: 'Compaction: theory',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['Proctor tests are run on soil from a borrow pit for a road embankment.', [
      ['What two quantities are plotted in a compaction curve?',
        'Dry unit weight and water content', ['Void ratio and effective stress', 'Shear strength and normal stress', 'Percent finer and grain size'],
        'The peak of the curve gives the maximum dry unit weight and the optimum water content.'],
      ['The modified test is used in place of the standard test. How do the results change?',
        'Higher maximum density, lower optimum water content', ['Higher maximum density, higher optimum water content', 'Lower maximum density, lower optimum water content', 'Lower maximum density, higher optimum water content'],
        'The modified test uses more energy, so the soil packs closer with less water to help it.'],
      ['Which line can no point of the compaction curve cross?',
        'Zero air voids line', ['A-line', 'Virgin compression line', 'Failure line'],
        'It shows the dry unit weight when the voids are full of water. Compaction cannot push out all the air.'],
    ]],
    ['The compaction of the embankment is checked in the field.', [
      ['What is the ratio of the field dry unit weight to the laboratory maximum called?',
        'Relative compaction', ['Relative density', 'Degree of saturation', 'Degree of consolidation'],
        'It is given in percent. Relative density compares void ratios and is used for clean sand and gravel.'],
      ['Which field density test finds the volume of a small dug hole by filling it with a dry material of known density?',
        'Sand cone test', ['Nuclear gauge test', 'Rubber balloon test', 'Core cutter test'],
        'The volume of the hole is found from the weight of clean sand needed to fill it. The rubber balloon test uses water behind a membrane.'],
      ['The soil in the fill is much drier than its optimum. What should be done before it is rolled again?',
        'Sprinkle water and mix the layer', ['Make the layer thicker', 'Use fewer passes of the roller', 'Place the next layer at once'],
        'Water lets the grains slide into a denser packing. Past the optimum, more water takes the place of solids.'],
    ]],
    ['The engineer explains to the site crew why the fill is compacted in thin layers.', [
      ['What does compaction remove from the voids of the soil?',
        'Air', ['Water, over a long time', 'Solid grains', 'Dissolved salts'],
        'Compaction is quick and mechanical. Consolidation is slow and drives out water.'],
      ['What goes wrong when a layer is too thick for the roller?',
        'Its lower part stays loose', ['Its top stays loose while its bottom is dense', 'It becomes saturated at once', 'Its grains are crushed all through the layer'],
        'The effect of the roller fades with depth.'],
      ['Which benefit is expected from good compaction of a fill?',
        'Higher strength and less settlement', ['Higher permeability and more voids', 'A higher void ratio and faster drainage', 'A higher water content at saturation'],
        'Denser soil has fewer voids. It also lets less water through.'],
    ]],
  ],

  refs: ['Soil mechanics: compaction', 'ASTM D698 and D1557 (Proctor tests); ASTM D1556 (sand cone)'],
  status: 'verified',
});
