// PSAD-CODE-THEORY-001 — Governing codes: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'PSAD-CODE-THEORY-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.design-loads',
  archetype: 'Governing codes: theory',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['An engineer lists the loads on a new office building under the NSCP 2015.', [
      ['Under which load do the weights of the slabs, beams and permanent partitions fall?',
        'Dead load', ['Live load', 'Roof live load', 'Environmental load'],
        'Dead load is the weight of all materials and fixed equipment that stay in place.'],
      ['Why does the code allow a smaller live load for a member that supports a large floor area?',
        'The full load is unlikely over the whole area at once', ['Large members weigh less for each square meter', 'Large areas are always better supervised', 'The dead load already covers the difference'],
        'This is the live load reduction. It is limited, and it does not apply to every occupancy.'],
      ['In strength design, why is the live load factor larger than the dead load factor in the basic gravity combination?',
        'Live load is less certain', ['Live load always exceeds dead load', 'Live load acts only sideways', 'Live load does not cause bending'],
        'The factors are 1.2 for dead load and 1.6 for live load. The weight of the structure can be estimated more closely.'],
    ]],
    ['A hospital is to be designed for earthquake under the static force procedure of the NSCP 2015.', [
      ['Under which occupancy category does a hospital with surgery and emergency areas fall?',
        'Essential facilities', ['Standard occupancy', 'Hazardous facilities', 'Special occupancy'],
        'It must stay in use after a disaster, so its importance factor is higher than that of an ordinary building.'],
      ['Which factor stands for the ability of the framing system to deform beyond yield without collapse?',
        'R', ['Z', 'I', 'Ca'],
        'A ductile system has a larger R, which gives a smaller design base shear. Z is for the seismic zone, I for importance, and Ca for the ground.'],
      ['Most of the country lies in seismic zone 4. What is the zone factor Z there?',
        '0.40', ['0.20', '0.30', '0.15'],
        'Zone 2, with Z = 0.20, covers Sulu, Tawi-Tawi and Palawan. Busuanga, although part of Palawan, is in zone 4.'],
    ]],
    ['The wind load on a tall sign is computed with the NSCP 2015.', [
      ['What does the basic wind speed of the code represent?',
        'A 3-second gust at 10 m above open ground', ['A one-hour mean at the roof level', 'A 10-minute mean at 2 m above the ground', 'The highest gust ever recorded at the site'],
        'The value is then adjusted for height, exposure, hills and direction.'],
      ['The basic wind speed doubles. How does the velocity pressure change?',
        'It becomes four times', ['It doubles', 'It stays the same', 'It becomes eight times'],
        'The velocity pressure varies with the square of the speed.'],
      ['Which site gives the highest wind pressure near the ground for the same basic speed?',
        'A flat, open shore', ['A dense city center', 'A wooded suburb', 'An area of closely spaced houses'],
        'Rough ground slows the wind near the surface. Open water and flat, open ground slow it much less.'],
    ]],
    ['A concrete designer checks the strength reduction factors of the NSCP 2015.', [
      ['Which value is used for flexure in a tension-controlled section?',
        '0.90', ['0.75', '0.65', '0.80'],
        'Such a section gives warning by large strain in the steel before it fails.'],
      ['Which value is used for shear?',
        '0.75', ['0.90', '0.65', '0.85'],
        'Shear failure is sudden and its strength is harder to predict than that of flexure. Special seismic cases may use 0.60.'],
      ['Which value is used for a tied column that is compression-controlled?',
        '0.65', ['0.75', '0.90', '0.70'],
        'A column with spirals uses 0.75, because the spiral holds the core together after the cover spalls.'],
    ]],
  ],

  refs: ['NSCP 2015 Chapter 1 (occupancy categories), Chapter 2 (loads) and Chapter 4 (structural concrete)'],
  status: 'verified',
});
