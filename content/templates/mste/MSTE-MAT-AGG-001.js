// MSTE-MAT-AGG-001 — aggregates and their tests: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-AGG-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.aggregates',
  archetype: 'Aggregates and their tests',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which test measures the resistance of coarse aggregate to wear?',
      'Los Angeles abrasion test', ['Sodium sulfate soundness test', 'Washed sieve analysis', 'Sand equivalent test'],
      'The stones tumble in a steel drum with steel balls. The loss through the 1.70 mm sieve, in percent, shows how well the stone resists abrasion and impact.'],
    ['Which test uses repeated soaking in sodium or magnesium sulfate and drying?',
      'Soundness test', ['Abrasion test', 'Specific gravity test', 'Flakiness test'],
      'Salt crystals grow in the pores and act like freezing water. The loss shows how well the aggregate resists weathering.'],
    ['Which test shows the amount of clay-like fines in sand by letting them settle in a clear cylinder?',
      'Sand equivalent test', ['Los Angeles abrasion test', 'Soundness test', 'Vicat test'],
      'The height of the sand is compared with the height of the clay above it. A high value means clean sand.'],
    ['What does a larger fineness modulus of sand mean?',
      'The sand is coarser', ['The sand is cleaner', 'The sand is heavier', 'The sand is wetter'],
      'The modulus adds the cumulative percentages kept on the standard sieves, so coarser sand gives a larger number.'],
    ['Aggregate particles have their pores full of water, but no film of water on the surface. What is this moisture condition?',
      'Saturated surface-dry', ['Oven-dry', 'Air-dry', 'Damp, with free surface water'],
      'In this condition the aggregate neither takes water from the mix nor adds to it, so mix designs use it as the reference.'],
    ['Dry, porous aggregates are batched without any correction for moisture. What happens to the mix?',
      'They absorb mixing water, and the slump drops', ['They release water into the mix, and the slump rises', 'They absorb cement paste, and the yield rises', 'They swell in the mixer, and the unit weight drops'],
      'The aggregates fill their pores first. The batch water must be raised by the absorption that is still open.'],
    ['What does it mean when an aggregate is well graded?',
      'Its sizes vary, so that small particles fill the gaps', ['Its particles are nearly all of one size, with even voids', 'Its particles are all larger than the No. 4 sieve', 'Its particles have the same shape and surface texture'],
      'Fewer voids remain, so less paste is needed. A single-sized aggregate is called uniform.'],
    ['Why does a larger maximum size of aggregate lower the water needed for a given slump?',
      'There is less surface area to wet', ['Large stones hold more air', 'Large stones absorb more water', 'Large stones are always rounder'],
      'For the same mass, larger particles have less surface. With less water at the same water-cement ratio, less cement is needed too.'],
    ['Which sieve separates fine aggregate from coarse aggregate in concrete work?',
      '4.75 mm (No. 4)', ['0.075 mm (No. 200)', '0.425 mm (No. 40)', '19 mm (3/4 in)'],
      'Material that mostly passes the No. 4 sieve is fine aggregate. The No. 200 sieve marks off silt and clay.'],
    ['Certain silica-bearing aggregates swell when they react with the alkalis of the cement. What is seen on the concrete?',
      'Map-like cracking', ['Powdery salt deposits only', 'Honeycombs near the bottom', 'Straight cracks above each bar'],
      'The alkali-silica gel takes in water and expands. Low-alkali cement or a suitable pozzolan reduces the risk.'],
  ],

  refs: ['ASTM C131, Los Angeles abrasion', 'ASTM C88, soundness', 'ASTM D2419, sand equivalent', 'ASTM C136, sieve analysis', 'ASTM C33, concrete aggregates'],
  status: 'verified',
});
