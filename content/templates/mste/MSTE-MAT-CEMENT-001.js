// MSTE-MAT-CEMENT-001 — portland cement: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-CEMENT-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Portland cement',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which type of portland cement is made for high early strength?',
      'Type III', ['Type I', 'Type II', 'Type V'],
      'Type III is ground finer and gains strength quickly, which allows early stripping of forms.'],
    ['A foundation will stand in soil with a severe sulfate content. Which type of portland cement is the right choice?',
      'Type V', ['Type I', 'Type III', 'Type IV'],
      'Type V has a very low tricalcium aluminate content, which is the compound that sulfates attack. Type II gives only moderate resistance.'],
    ['Which type of portland cement was developed for massive dams, where the heat must be kept low?',
      'Type IV', ['Type III', 'Type V', 'Type I'],
      'Type IV gives off its heat slowly. Today, moderate-heat or blended cements are often used instead, because Type IV is rarely made.'],
    ['Which compound in portland cement gives most of the strength in the first weeks?',
      'Tricalcium silicate', ['Dicalcium silicate', 'Tricalcium aluminate', 'Tetracalcium aluminoferrite'],
      'Tricalcium silicate hydrates quickly and governs early strength. Dicalcium silicate reacts slowly and adds strength at later ages.'],
    ['Why is gypsum ground together with the cement clinker?',
      'To delay setting', ['To raise the final strength', 'To make the cement whiter', 'To lower the sulfate content'],
      'Without gypsum, the aluminate would react at once and the paste would stiffen within minutes. This is called flash set.'],
    ['Which laboratory apparatus is used to find the initial and final setting times of cement?',
      'Vicat needle', ['Slump cone', 'Los Angeles machine', 'Proctor hammer'],
      'The penetration of the needle in the paste is measured as it stiffens. The slump cone is for fresh concrete, and the other two are for aggregates and soil.'],
    ['What happens when cement is ground finer, all else being equal?',
      'It hydrates faster and gains strength sooner', ['It sets more slowly and gives off less heat', 'It needs less water for the same workability', 'It loses its strength at later ages'],
      'Finer grains expose more surface to the water. The early heat rises as well.'],
    ['Fly ash is added to concrete as a pozzolan. With what does it react to form more binder?',
      'Calcium hydroxide from the cement', ['Oxygen and moisture from the air', 'Tricalcium aluminate in the clinker', 'Quartz grains of the fine aggregate'],
      'The silica in the fly ash turns the weak calcium hydroxide into calcium silicate hydrate, which makes the concrete denser at later ages.'],
    ['Bags of cement were stored for months in a damp shed and now hold hard lumps that cannot be crushed by hand. What should be done?',
      'Reject the cement', ['Use it with extra water', 'Use it for the columns only', 'Sieve it and use it at the same strength'],
      'Hard lumps show that the cement has already hydrated with moisture. Bags are stored dry, off the floor and away from the walls.'],
    ['What is the reaction between cement and water called?',
      'Hydration', ['Polymerization', 'Carbonation', 'Calcination'],
      'Hydration gives off heat and forms the gel that binds the aggregates. Concrete hardens by this reaction, not by drying.'],
  ],

  refs: ['ASTM C150, types of portland cement', 'ASTM C191, time of setting by Vicat needle'],
  status: 'verified',
});
