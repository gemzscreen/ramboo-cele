// MSTE-SURV-THEORY-001 — Surveying: definitions and practice. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SURV-THEORY-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Surveying: definitions and practice',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['In leveling, what is a reading taken on a point of known elevation called?',
      'Backsight', ['Foresight', 'Intermediate sight', 'Side shot'],
      'The backsight added to the known elevation gives the height of the instrument.'],
    ['Why are the backsight and foresight distances kept nearly equal in leveling?',
      'To cancel the error of a tilted line of sight', ['To make the height of the instrument constant', 'To remove mistakes in reading the rod', 'To shorten the length of the survey'],
      'The errors from an inclined line of sight and from curvature and refraction are nearly the same at equal distances, so they cancel.'],
    ['What is a permanent point of known elevation called?',
      'Benchmark', ['Turning point', 'Azimuth mark', 'Backsight point'],
      'A turning point is only temporary. It carries the elevation forward while the instrument is moved.'],
    ['The curvature of the earth makes a distant rod reading too high. What does atmospheric refraction do?',
      'It cancels part of the curvature effect', ['It doubles the curvature effect', 'It cancels the whole curvature effect', 'It has no effect on a level line of sight'],
      'Refraction normally bends the line of sight down. It takes away about one-seventh of the curvature effect.'],
    ['What is the clockwise angle from north or south to a line, measured from 0° to 360°, called?',
      'Azimuth', ['Bearing', 'Deflection angle', 'Declination'],
      'A bearing is never more than 90° and is given with two letters, such as N 40° E.'],
    ['What is the angle between true north and magnetic north at a place called?',
      'Magnetic declination', ['Magnetic dip', 'Convergence of meridians', 'Local attraction'],
      'It differs from place to place and changes slowly with time, so old compass bearings must be corrected.'],
    ['A compass reads wrongly near steel bars and power lines. What is this source of error called?',
      'Local attraction', ['Magnetic declination', 'Index error', 'Parallax'],
      'It is suspected when the forward and back bearings of a line do not agree.'],
    ['The errors of a traverse are spread in proportion to the length of each side. Which rule is this?',
      'Compass rule', ['Transit rule', 'Trapezoidal rule', 'Simpson’s rule'],
      'It is also called the Bowditch rule. The transit rule uses the latitudes and departures in place of the lengths.'],
    ['A steel tape is longer than its marked length. How does the measured length of a line compare with the true length?',
      'It is too short', ['It is too long', 'It is correct', 'It depends on the slope of the ground'],
      'Each tape length covers more ground than it shows, so fewer lengths are counted. The correction is added.'],
    ['A steel tape is supported only at its ends. Which correction accounts for its hanging curve?',
      'Sag correction', ['Slope correction', 'Temperature correction', 'Standard pull correction'],
      'The hanging tape reads more than the straight distance between its ends, so the correction is subtracted when measuring.'],
    ['What are lines on a map that join points of equal elevation called?',
      'Contour lines', ['Isogonic lines', 'Traverse lines', 'Meridians'],
      'Isogonic lines join points of equal magnetic declination.'],
    ['On a contour map with a fixed interval, what do closely spaced contour lines show?',
      'A steep slope', ['A flat area', 'A river bed', 'A gentle ridge'],
      'The same change in height takes place over a shorter distance.'],
    ['What are stakes set at a known distance from the actual line, so that digging does not disturb them, called?',
      'Offset stakes', ['Center stakes', 'Hub covers', 'Guard posts'],
      'The stake shows how far away the true line is and the cut or fill needed there.'],
  ],

  refs: ['Plane surveying: leveling, traversing, curves and layout'],
  status: 'verified',
});
