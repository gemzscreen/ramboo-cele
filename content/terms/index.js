// Terms: original definitions, written for this app. Terms that are easily
// mixed up sit in one group, and the wrong choices of an item come from its
// group. Every definition must fit its own term and no other term of the group.
// Stage 3 checks the structure; tools/originality.js checks the wording.
import { PSAD_TERMS } from './psad.js';
import { MSTE_TERMS } from './mste.js';
import { HGE_TERMS } from './hge.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const flatten = (subject, groups) => groups.flatMap(({ topic, name, terms }) =>
  Object.entries(terms).map(([term, def]) => ({
    id: `TERM-${subject}-${slug(name)}-${slug(term)}`, subject, topic_id: topic, group: `${subject}-${slug(name)}`, term, def,
  })));

export const TERMS = [...flatten('PSAD', PSAD_TERMS), ...flatten('MSTE', MSTE_TERMS), ...flatten('HGE', HGE_TERMS)];
