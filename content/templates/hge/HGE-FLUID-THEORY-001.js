// HGE-FLUID-THEORY-001 — Fluid properties: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-FLUID-THEORY-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.viscosity',
  archetype: 'Fluid properties: theory',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['Oil and water are compared in a hydraulics laboratory.', [
      ['Which property is the resistance of a fluid to shearing motion?',
        'Viscosity', ['Density', 'Surface tension', 'Compressibility'],
        'Thick oil resists shear more than water, even though it may be lighter.'],
      ['How do you get the kinematic viscosity from the dynamic viscosity?',
        'Divide it by the density', ['Multiply it by the density', 'Divide it by the unit weight', 'Multiply it by the velocity'],
        'Its SI unit is m²/s. It appears in the Reynolds number.'],
      ['What happens to the viscosity of a liquid as it warms up?',
        'It decreases', ['It increases', 'It stays the same', 'It rises at first, then falls'],
        'Cohesion between the molecules weakens with heat. In a gas the viscosity goes up instead.'],
    ]],
    ['A thin glass tube is dipped first in water and then in mercury.', [
      ['Which property makes the water rise in the tube?',
        'Surface tension, with adhesion to the glass', ['Viscosity, with the weight of the water', 'Compressibility of the water', 'Vapor pressure of the water'],
        'Water wets the glass, so the surface pulls the column up until its weight balances the pull.'],
      ['What does the mercury do in the tube?',
        'It is pushed down below the outside level', ['It rises higher than the water did', 'It stays exactly at the outside level', 'It rises until it fills the tube'],
        'Mercury does not wet glass, because its cohesion is stronger than its adhesion. Its surface curves the other way.'],
      ['The tube is replaced by one with half the diameter. How does the rise of water change?',
        'It doubles', ['It becomes half', 'It stays the same', 'It becomes four times'],
        'The rise varies inversely with the diameter.'],
    ]],
    ['The basic properties of liquids are reviewed before a design.', [
      ['What does the specific gravity of a liquid compare?',
        'Its density with that of water', ['Its viscosity with that of water', 'Its weight with its volume', 'Its density with that of air'],
        'It has no unit. A liquid with a specific gravity below 1 floats on water, if the two do not mix.'],
      ['Which property measures the pressure needed for a given relative decrease in the volume of a liquid?',
        'Bulk modulus', ['Modulus of rigidity', 'Dynamic viscosity', 'Section modulus'],
        'For water it is about 2.2 GPa, which is why water is treated as incompressible in most problems.'],
      ['For a Newtonian fluid, how is the shear stress related to the rate of shear?',
        'Directly proportional', ['Inversely proportional', 'Independent of it', 'Proportional to its square'],
        'The constant of proportion is the viscosity. Paint, mud and fresh cement paste do not follow this law.'],
    ]],
    ['Water in a closed tank is warmed while the pressure above it is lowered.', [
      ['At which pressure does the water boil at its given temperature?',
        'Its vapor pressure', ['Its gauge pressure', 'Its bulk modulus', 'The standard atmospheric pressure'],
        'Water boils when the pressure on it falls to its vapor pressure, which can happen at room temperature.'],
      ['How does the vapor pressure change as the water gets warmer?',
        'It increases', ['It decreases', 'It stays constant', 'It drops to zero at 100°C'],
        'At 100°C it reaches the standard atmospheric pressure, so water boils there in an open pan at sea level.'],
      ['At about which temperature is water densest at normal pressure?',
        '4°C', ['0°C', '20°C', '100°C'],
        'That is why ice forms at the top of a lake and why the reference unit weight, 9.81 kN/m³, is taken near this temperature.'],
    ]],
  ],

  refs: ['Fluid mechanics: density, viscosity, surface tension, compressibility'],
  status: 'verified',
});
