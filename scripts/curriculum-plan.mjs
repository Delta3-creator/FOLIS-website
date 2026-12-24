// The term-by-term plan behind src/data/curriculum.json.
//
// This is the file to edit when a teacher wants a topic moved, renamed or added.
// Afterwards run `npm run curriculum` to rebuild the data the website shows.
//
// Sources
//  - KG: NaCCA Kindergarten Curriculum (2019), which sets the themes for each term.
//  - Basic 1-6: NaCCA curricula (2019). Terms follow the sample yearly schemes in
//    the NaCCA Teacher Resource Pack. Where NaCCA gives no sample for a class,
//    topics are spread over the year in curriculum order.
//  - JHS 1-3: Common Core Programme, with terms from the 2026/2027 annual schemes
//    of learning published for teachers at mingycomputersgh.wordpress.com.

// [topic name, pattern or strand code in the NaCCA curriculum, terms, learning points]
// Leave the learning points out to take them from the NaCCA content standards.
const ALL = [1, 2, 3];

const ENGLISH = [
  ['Songs', /^songs/i, [1]],
  ['Rhymes', /^rhymes/i, [1]],
  ['Poems', /^poems/i, [1]],
  ['Storytelling', /story ?telling/i, [1, 3]],
  ['Drama and role play', /dramati[sz]ation/i, [1]],
  ['Conversation: myself, family, people and places', /^conversation/i, ALL],
  ['Listening comprehension', /listening compre/i, ALL],
  ['Asking and answering questions', /asking and ans/i, ALL],
  ['Giving and following instructions', /^giving and/i, ALL],
  ['Presentation', /^presentation/i, [1, 3]],
  ['Pre-reading activities', /pre-reading/i, [1]],
  ['Phonics', /^phonics/i, ALL],
  ['Word families, rhyming endings and digraphs', /word famil/i, [1]],
  ['Diphthongs', /diphthong/i, [1]],
  ['Blends and consonant clusters', /^blends/i, [1, 3]],
  ['Vocabulary', /^vocab/i, [1, 2, 3]],
  ['Reading comprehension', /^comprehension/i, ALL],
  ['Silent reading', /silent/i, [2]],
  ['Reading fluency', /fluency/i, ALL],
  ['Summarising', /summari/i, [3]],
  ['Nouns', /^nouns/i, [1]],
  ['Determiners', /^determin/i, [1]],
  ['Pronouns', /^pronoun/i, [1]],
  ['Adjectives', /^adjectives/i, [1]],
  ['Verbs', /^verbs/i, [2]],
  ['Adverbs', /^adverbs/i, [2]],
  ['Idiomatic expressions', /idiom/i, [2]],
  ['Conjunctions', /^conjunc/i, [2]],
  ['Modals', /modals/i, [3]],
  ['Prepositions', /^prepos/i, [3]],
  ['Adjective phrases', /adjective phr/i, [3]],
  ['Adverb phrases', /adverb phr/i, [3]],
  ['Direct and reported speech', /reported/i, [3]],
  ['Pre-writing', /pre-writing/i, [1]],
  ['Penmanship and handwriting', /penmanship/i, [1]],
  ['Writing small and capital letters', /letters.*small/i, [1]],
  ['Labelling items', /label/i, [1]],
  ['Writing simple words and sentences', /simple words/i, [1]],
  ['Controlled writing', /controlled/i, [2]],
  ['Guided composition', /guided/i, [1]],
  ['Paragraph development', /paragraph/i, [1]],
  ['Writing as a process', /as a process/i, [2, 3]],
  ['Narrative writing', /narrative/i, [2, 3]],
  ['Creative writing', /creative/i, [2]],
  ['Descriptive writing', /descriptive/i, [2, 3]],
  ['Persuasive and argumentative writing', /persuasive/i, [3]],
  ['Informative writing', /informative/i, [3]],
  ['Letter writing', /^letter writing/i, [3]],
  ['Using capital letters', /capitali/i, [1]],
  ['Using punctuation', /punctuation/i, [1]],
  ['Using naming words', /naming words/i, [1]],
  ['Using action words', /action words/i, [1, 3]],
  ['Using adjectives', /using (qualifying words.*adj|adjectives)/i, [2]],
  ['Using adverbs', /using (qualifying words.*adv|adverbs)/i, [2]],
  ['Using prepositions', /using ?simple ?prep/i, [2]],
  ['Using conjunctions', /using conj/i, [2]],
  ['Simple, compound and complex sentences', /using simple.*(compound|sentence)/i, [3]],
  ['Spelling', /spelling/i, [3]],
  ['Building the love and culture of reading', /love and culture/i, ALL],
];

const GHANAIAN = [
  ['Songs', /^songs/i, [1]],
  ['Rhymes', /^rhymes/i, [1]],
  ['Poems', /^poems/i, [1]],
  ['Listening and storytelling', /story telling/i, [1]],
  ['Drama and role play', /dramati/i, [2]],
  ['Conversation', /^conversation/i, [2]],
  ['Talking about myself, family, people and places', /talking about/i, [2]],
  ['Listening comprehension', /listening compre/i, [2]],
  ['Asking and answering questions', /asking and/i, [3]],
  ['Giving and following instructions', /giving and foll/i, [3]],
  ['Presentation', /^presentation/i, [3]],
  ['Pre-reading activities', /pre-reading/i, [1]],
  ['Print concept', /print concept/i, [1]],
  ['Sounds of the language', /phonolog/i, [1]],
  ['Phonics: letters and sounds', /^phonics/i, [1]],
  ['Vocabulary', /^vocab/i, [1]],
  ['Reading comprehension', /^comprehension/i, [1]],
  ['Silent reading', /silent/i, [2]],
  ['Reading fluency', /fluency/i, [3]],
  ['Summarising', /summari/i, [2, 3]],
  ['Penmanship and handwriting', /penmanship/i, [1, 2]],
  ['Writing small and capital letters', /letters.?small/i, [1]],
  ['Writing simple words and names', /simple words/i, [1]],
  ['Copying and writing simple sentences', /copying/i, [2]],
  ['Narrative writing', /^narrative/i, [1]],
  ['Creative writing', /^creative/i, [1]],
  ['Descriptive writing', /^descriptive/i, [2]],
  ['Argumentative writing', /^argument/i, [2]],
  ['Persuasive writing', /^persuasive/i, [2]],
  ['Informative writing', /^informative/i, [3]],
  ['Literary writing', /^literary/i, [3]],
  ['Letter writing', /^letter writing/i, [3]],
  ['Using capital letters', /capitali/i, [1]],
  ['Using punctuation', /punctu/i, [1]],
  ['Using action words', /action/i, [2]],
  ['Using qualifying words', /qualify/i, [2]],
  ['Using postpositions', /postpos/i, [2]],
  ['Simple and compound sentences', /compound/i, [2]],
  ['Spelling', /spelling/i, [3]],
  ['Conjunctions', /conjunc/i, [3]],
  ['Building the love and culture of reading', /love and culture/i, [1]],
  ['Reading aloud', /read aloud/i, [2]],
  ['Reading texts, poems, narratives and short stories', /reading (short )?texts/i, [3]],
];

const MATHS = [
  ['Counting, representation and place value', '1.1', ALL],
  ['Number operations', '1.2', ALL],
  ['Fractions', '1.3', [2, 3]],
  ['Money', '1.4', [3]],
  ['Patterns and relationships', '2.1', ALL],
  ['2D and 3D shapes', '3.1', [1, 2]],
  ['Position and transformation', '3.2', [2]],
  ['Measurement: length, mass, capacity and time', '3.3', [3]],
  ['Collecting and presenting data', '4.1', ALL],
];
const MATHS_UPPER = {
  4: [
    ['Counting, representation and place value', '1.1', ALL],
    ['Number operations', '1.2', ALL],
    ['Fractions, decimals and percentages', ['1.3', '1.4', '1.5'], [2, 3]],
    ['Patterns and relationships', '2.1', ALL],
    ['Unknowns, expressions and equations', '2.2', [2]],
    ['2D and 3D shapes', '3.1', [1, 2]],
    ['Position and transformation', '3.2', [2]],
    ['Measurement: perimeter, area and time', '3.3', [3]],
    ['Collecting and presenting data', '4.1', ALL],
  ],
  5: [
    ['Counting, representation and place value', '1.1', ALL],
    ['Number operations', '1.2', ALL],
    ['Fractions, decimals and percentages', ['1.3', '1.4', '1.5'], [2, 3]],
    ['Patterns and relationships', '2.1', ALL],
    ['Algebraic expressions', '2.2', [2]],
    ['Variables and equations', '2.3', [3]],
    ['Lines and shapes', '3.1', [1, 2]],
    ['Position and transformation', '3.4', [2]],
    ['Measurement: perimeter, area, volume and angles', ['3.2', '3.3'], [3]],
    ['Collecting and presenting data', '4.1', ALL],
    ['Chance (probability)', '4.2', [3]],
  ],
  6: [
    ['Counting, representation and place value', '1.1', ALL],
    ['Number operations', '1.2', ALL],
    ['Fractions, decimals and percentages', ['1.3'], [2, 3]],
    ['Ratio and proportion', ['1.4', '1.5'], [3]],
    ['Patterns and relationships', '2.1', ALL],
    ['Algebraic expressions', '2.2', [2]],
    ['Variables and equations', '2.3', [3]],
    ['2D and 3D shapes', '3.1', [1, 2]],
    ['Position and transformation', '3.3', [2]],
    ['Measurement', '3.2', [3]],
    ['Collecting and presenting data', '4.1', ALL],
    ['Chance (probability)', '4.2', [3]],
  ],
};

const SCIENCE = [
  ['Living and non-living things', /living and non/i, [1]],
  ['Materials', /^materials/i, [1]],
  ['Earth science', /earth sci/i, [1, 2]],
  ['Life cycles of organisms', /life cycle/i, [2]],
  ['The human body systems', /human body/i, [2]],
  ['The solar system', /solar/i, [2]],
  ['Ecosystem', /ecosystem/i, [2]],
  ['Sources and forms of energy', /forms of energy/i, [2]],
  ['Electricity and electronics', /electricity/i, [2]],
  ['Forces and movement', /forces/i, [3]],
  ['Personal hygiene and sanitation', /hygiene/i, [3]],
  ['Diseases', /disease/i, [3]],
  ['Science and industry', /industry/i, [3]],
  ['Climate change', /climate/i, [3]],
];

const OWOP = [
  ['Nature of God', /nature of god/i, [1]],
  ['Myself', /^myself/i, [1]],
  ['My family and the community', /my family/i, [1]],
  ['Home and school', /home and/i, [1]],
  ['The environment and the weather', /environment/i, [1]],
  ['Plants and animals', /plants/i, [1]],
  ['Map making and landmarks', /map making/i, [2]],
  ['Population and settlement', /population/i, [2]],
  ['Worship', /worship/i, [2]],
  ['Festivals', /festival/i, [2]],
  ['Basic human rights', /human rights/i, [2]],
  ['Being a leader', /leader/i, [2]],
  ['Being a citizen', /citizen/i, [2]],
  ['Authority and power', /authority/i, [2]],
  ['Responsible use of resources', /resources/i, [3]],
  ['Farming in Ghana', /farming/i, [3]],
  ['Our neighbouring countries', /neighbour/i, [3]],
  ['Introduction to computing', /computing/i, [3]],
  ['Sources of information', /sources of inf/i, [3]],
  ['Technology in communication', /technology/i, [3]],
];

const RME = [
  ['God the Creator', /god the creator/i, [1]],
  ['The environment', /environment/i, [1]],
  ['Purpose of God’s creation', /purpose/i, [1]],
  ['Worship in the three major religions in Ghana', /worship/i, [1]],
  ['Festivals in the three major religions', /festival/i, [1, 2]],
  ['Birth of the religious leaders', /birth of/i, [2]],
  ['Early life of the religious leaders', /early life/i, [2]],
  ['The call of the religious leaders', /the call/i, [2]],
  ['Ministry of the religious leaders', /ministry/i, [2]],
  ['Personal safety in the community', /personal safety/i, [3]],
  ['The family and the community', /family and the comm/i, [3]],
  ['Commitment to God', /commitment/i, [3]],
  ['Authority and obedience', /authority/i, [3]],
  ['Roles, relationships and character formation', /roles.*(character|relationships$)/i, [3]],
];

const FRENCH = [
  ['Saluer et prendre congé (greetings)', /saluer/i, [1]],
  ['Se présenter (introducing myself)', /^se présenter/i, [1]],
  ['Présenter quelqu’un (introducing someone)', /^présenter/i, [1]],
  ['Décrire quelqu’un (describing someone)', /décrire ?quelqu/i, [1]],
  ['La famille (family)', /famille/i, [1]],
  ['Parler de sa maison (my home)', /maison/i, [1]],
  ['Parler de son école (my school)', /école/i, [2]],
  ['Dire ce que l’on aime (likes)', /l.on ?aime/i, [2]],
  ['Dire ce que l’on n’aime pas (dislikes)', /n.aime pas/i, [2]],
  ['Compter et calculer (counting and simple sums)', /compter/i, [2]],
  ['Demander et donner l’heure (telling the time)', /heure/i, [2]],
  ['Les jours de la semaine (days of the week)', /jours/i, [2]],
  ['Les mois et les saisons (months and seasons)', /mois/i, [3]],
  ['Entrer en contact par téléphone (phone calls)', /t[ée]l[ée]phone/i, [3]],
  ['Inviter et accepter une invitation (invitations)', /inviter/i, [3]],
  ['Les professions et les métiers (jobs)', /métiers/i, [3]],
  ['La position des personnes et des objets (positions)', /position/i, [3]],
  ['Donner et réagir à un ordre (instructions)', /ordre/i, [3]],
];

const HISTORY = [
  ['Why and how we study history', /why and how/i],
  ['Community history', /community history/i],
  ['How Ghana got its name', /got its name/i],
  ['The people of Ghana', /people of ghana/i, [1, 2]],
  ['Some selected individuals', /selected ind/i, [1, 2]],
  ['Inter-group relations', /inter-group/i, [2, 3]],
  ['Major historical locations', /historical loc/i, [3]],
  ['Arrival of Europeans', /arrival/i, [3]],
  ['International trade, including the slave trade', /slave trade/i],
  ['Missionary activities', /missionary/i],
  ['Impact of European presence', /impact of/i],
  ['Establishing British rule in Ghana', /british rule/i],
  ['Social developments under colonial rule', /^social dev/i],
  ['Economic developments under colonial rule', /^economic dev/i],
  ['Political developments under colonial rule', /^political dev/i],
  ['Early protest movements', /protest/i],
  ['The 1948 riots and after', /1948/i],
  ['Formation of political parties', /political parties/i],
  ['Ghana gains independence', /gains independence/i],
  ['The Republics', /^the republics/i],
  ['Military rule', /military/i],
];

const COMPUTING = [
  ['Generations and parts of a computer', '1.1', [1]],
  ['The MS Windows interface and desktop', '1.2', [1]],
  ['Data, sources and usage', '1.3', [1, 2]],
  ['Technology in the community', '1.4', [2]],
  ['Introduction to MS PowerPoint', '2.1', [2, 3]],
  ['Introduction to word processing', '3.1', [3]],
];
const COMPUTING_UPPER = [
  ['Generations and parts of a computer', '1.1'],
  ['The MS Windows interface and desktop', '1.2'],
  ['Data, sources and usage', '1.3'],
  ['Technology in the community', '1.4'],
  ['Introduction to MS PowerPoint', '2.1'],
  ['Introduction to word processing', '3.1'],
  ['Databases, algorithms and programming', /databases, algorithm/i],
  ['Introduction to electronic spreadsheets', /spreadsheet/i],
  ['Computer networks overview', '6.1'],
  ['Web browsers and web pages', '6.2'],
  ['Surfing the World Wide Web', '6.3'],
  ['Favourite places and search engines', '6.4'],
  ['Using online forms', '6.5'],
  ['Customising your browser', '6.6'],
  ['Electronic mail', '6.7'],
  ['Internet of Things (IoT)', '6.8'],
  ['Digital literacy', /digital literacy/i],
  ['Internet etiquette', '6.10'],
  ['Health and safety in using ICT tools', '7.1'],
];

// Creative Arts and PE keep the same skills all year; what changes is the focus.
const ART_SKILLS = ['Think about and explore ideas', 'Plan, make and compose', 'Display and share work', 'Appreciate and appraise work'];
const CREATIVE_ARTS = [
  ['Visual arts: history and culture of our people', '1.', [1], ART_SKILLS],
  ['Performing arts: history and culture of our people', '2.', [1], ART_SKILLS],
  ['Visual arts: the natural and man-made environment', '1.', [2], ART_SKILLS],
  ['Performing arts: the natural and man-made environment', '2.', [2], ART_SKILLS],
  ['Visual arts: topical issues in our community', '1.', [3], ART_SKILLS],
  ['Performing arts: topical issues in our community', '2.', [3], ART_SKILLS],
];
const PE = [
  ['Locomotor, manipulative and rhythmic skills', '1.', ALL, []],
  ['Space awareness and dynamics', '2.', [1], []],
  ['Aerobic capacity', '3.', [1], []],
  ['Fitness programme and healthy diet', '4.', [1], []],
  ['Self-responsibility', '5.', [1], []],
  ['Moving with others and with equipment', '2.', [2], []],
  ['Strength and endurance', '3.', [2], []],
  ['Safety and injuries', '4.', [2], []],
  ['Social interaction', '5.', [2], []],
  ['Body management and strategies', '2.', [3], []],
  ['Flexibility', '3.', [3], []],
  ['Body composition, and avoiding harmful substances', '4.', [3], []],
  ['Group dynamics and critical thinking', '5.', [3], []],
];

export const SAMPLE_BASIS = 'nacca-sample';
export const ORDER_BASIS = 'curriculum-order';
export const JHS_BASIS = 'jhs-scheme';
export const KG_BASIS = 'kg-official';

/** Subjects for Basic 1-6. `plan(year)` returns null when the class has no such subject. */
export const PRIMARY_SUBJECTS = [
  { name: 'English Language', source: 'English Language', plan: () => ENGLISH, basis: (y) => (y <= 3 ? SAMPLE_BASIS : ORDER_BASIS) },
  { name: 'Mathematics', source: 'Mathematics', plan: (y) => MATHS_UPPER[y] ?? MATHS, basis: (y) => (y <= 3 ? SAMPLE_BASIS : ORDER_BASIS) },
  { name: 'Science', source: 'Science', plan: () => SCIENCE, basis: () => SAMPLE_BASIS },
  { name: 'Our World and Our People', source: 'Our World and Our People', plan: () => OWOP, basis: () => SAMPLE_BASIS },
  { name: 'History', source: 'History', plan: (y) => (y === 3 ? HISTORY : HISTORY.map(([n, m]) => [n, m])), basis: (y) => (y === 3 ? SAMPLE_BASIS : ORDER_BASIS) },
  { name: 'Religious and Moral Education', source: 'Religious and Moral Education', plan: () => RME, basis: () => SAMPLE_BASIS },
  { name: 'Ghanaian Language', source: 'Ghanaian Language', plan: () => GHANAIAN, basis: () => SAMPLE_BASIS },
  { name: 'Creative Arts', source: 'Creative Arts', plan: () => CREATIVE_ARTS, basis: () => SAMPLE_BASIS },
  { name: 'Physical Education', source: 'Physical Education', plan: () => PE, basis: () => SAMPLE_BASIS },
  { name: 'Computing', source: 'Computing', plan: (y) => (y < 4 ? null : y === 4 ? COMPUTING : COMPUTING_UPPER), basis: (y) => (y === 4 ? SAMPLE_BASIS : ORDER_BASIS) },
  { name: 'French', source: 'French Language', plan: (y) => (y < 4 ? null : FRENCH.map((t) => [...t, []])), basis: () => SAMPLE_BASIS },
];

const ENGLISH_CORE = ['Conversation and everyday discourse', 'Comprehension', 'Grammar', 'Production and distribution of writing', 'Narrative, drama and poetry'];

const JHS_PE = {
  nutrition: 'Nutrition and physical activity',
  disease: 'Disease prevention and management',
  aid: 'First aid, injury prevention and management',
  games: 'Traditional rhythmic gymnastics, games and dance',
  fitness: 'Physical fitness',
  sports: 'Organised sports and physical activity participation',
};
const JHS_PE_YEARS = {
  7: [[JHS_PE.nutrition, JHS_PE.disease, JHS_PE.aid], [JHS_PE.games], [JHS_PE.fitness, JHS_PE.sports]],
  8: [[JHS_PE.nutrition, JHS_PE.disease, JHS_PE.games, JHS_PE.fitness], [JHS_PE.fitness, JHS_PE.sports], [JHS_PE.sports]],
  9: [[JHS_PE.nutrition, JHS_PE.games, JHS_PE.disease], [JHS_PE.disease, JHS_PE.sports, JHS_PE.fitness, JHS_PE.aid], []],
};

/** JHS topics whose NaCCA heading is worded too differently to be found by name. null = none. */
export const JHS_HEADINGS = {
  'Entrepreneurial skills': null,
  'Nouns and adjectives in writing': /written language.*nouns, adjectives/i,
  'Verbs and adverbs in writing': /written language.*verbs, adverbs/i,
};

/** JHS: subject -> year (7-9) -> [term 1, term 2, term 3]. BECE candidates finish the syllabus by Term 2. */
export const BECE_TOPIC = 'Revision, mock examinations and the BECE';
export const JHS_SUBJECTS = [
  { name: 'English Language', source: 'English Language', years: {
    7: [ENGLISH_CORE, ENGLISH_CORE, ['English sounds', 'Summarising', 'Grammar', 'Punctuation and capitalisation', 'Vocabulary', 'Text types and purposes', 'Building and presenting knowledge', 'Narrative, drama and poetry']],
    // The published 2026/2027 table for this class repeats JHS 3, so only Term 1
    // (from its own weekly scheme) is used; the rest follows curriculum order.
    8: [ENGLISH_CORE, ['Listening comprehension', 'Comprehension', 'Punctuation and capitalisation', 'Text types and purposes', 'Narrative, drama and poetry'], ['English sounds', 'Comprehension', 'Vocabulary', 'Building and presenting knowledge', 'Narrative, drama and poetry']],
    9: [[...ENGLISH_CORE, 'Listening comprehension', 'Text types and purposes', 'Punctuation and capitalisation'], ['Narrative, drama and poetry', 'Comprehension', 'Listening comprehension', 'Punctuation and capitalisation', 'Text types and purposes', 'Summarising', 'Building and presenting knowledge'], []],
  }, basis: { 8: ORDER_BASIS } },
  { name: 'Mathematics', source: 'Mathematics', years: {
    7: [['Number and numeration systems', 'Number operations', 'Fractions, decimals and percentages', 'Ratio and proportion'], ['Patterns and relations', 'Algebraic expressions', 'Equations and inequalities', 'Shape and space'], ['Measurement', 'Data and probability']],
    8: [['Number and numeration systems', 'Patterns and relations', 'Equations and inequalities', 'Lines and shapes'], ['Lines and shapes', 'Measurement'], ['Data handling', 'Probability']],
    9: [['Number and numeration systems', 'Number operations', 'Fractions, decimals and percentages', 'Patterns and relations', 'Measurement'], ['Ratio and proportion', 'Algebraic expressions', 'Variables and equations', 'Shapes and space', 'Position and transformation', 'Data', 'Chance or probability'], []],
  } },
  { name: 'Science', source: 'Science', years: {
    7: [['Materials', 'Living cells', 'Earth science', 'Life cycle of organisms', 'Crop production', 'Animal production', 'The human body system', 'The solar system'], ['The ecosystem', 'Farming systems', 'Energy', 'Electricity and electronics', 'Conversion and conservation of energy'], ['Force and motion', 'Agricultural tools', 'Waste management', 'Human health', 'Science and industry', 'Climate change and green economy', 'Understanding the environment']],
    8: [['Materials', 'Life cycle of organisms', 'The human body system', 'The solar system', 'Energy'], ['Earth science', 'Crop production', 'Animal production', 'The ecosystem', 'Farming systems', 'Electricity and electronics'], ['Conversion and conservation of energy', 'Force and motion', 'Agricultural tools', 'Waste management', 'Human health', 'Science and industry', 'Climate change and green economy', 'Understanding the environment']],
    9: [['Materials', 'Earth science', 'Life cycle of organisms', 'The human body system', 'Energy', 'Living cells', 'Crop production'], ['Animal production', 'The solar system', 'The ecosystem', 'Farming systems', 'Electricity and electronics', 'Waste management', 'Human health', 'Agricultural tools', 'Force and motion', 'Conversion and conservation of energy', 'Climate change and green economy', 'Understanding the environment'], []],
  } },
  { name: 'Social Studies', source: 'Social Studies', years: {
    7: [['Environmental issues', 'Mapping skills', 'Understanding our natural world', 'Adolescent reproductive health', 'Socialisation', 'Population', 'Self-identity'], ['Citizenship and human rights', 'Human resource development'], ['Tourism', 'Independent Ghana']],
    8: [['Environmental issues', 'The family', 'The individual and the community', 'Citizenship and human rights', 'Entrepreneurial skills', 'Tourism'], ['Understanding our natural world', 'Mapping skills', 'Population'], ['Conflict prevention and management', 'The Republics', 'Military rule']],
    9: [['Environmental issues', 'Our natural and human resources', 'The family', 'Culture and national identity', 'The 1992 Constitution'], ['Science and technology', 'Financial and investment issues', 'The Republics', 'Peace and security in our nation', 'Population', 'Promoting democracy and political stability'], []],
  } },
  { name: 'Religious and Moral Education', source: 'Religious and Moral Education', years: {
    7: [['God, his nature and attributes', 'Worship', 'The family systems'], ['Religious leaders', 'Manners and decency'], ['Manners and decency', 'Work and entrepreneurship']],
    8: [['The creation stories of the three major religions in Ghana', 'Rites of passage', 'Authority and obedience'], ['Prophets and ancestors', 'Moral teachings in the three major religions in Ghana'], ['Moral teachings in the three major religions in Ghana', 'Money']],
    9: [['The purpose and usefulness of God’s creation', 'Religious songs and recitations', 'Religion and social cohesion', 'Time and leisure'], ['Religion and social cohesion', 'The Apostles and Caliphs', 'Rewards, punishment and repentance', 'Bribery and corruption'], []],
  } },
  { name: 'Ghanaian Language', source: 'Ghanaian Language', years: {
    7: [['Rites of passage: childhood rites', 'Conversation and everyday discourse', 'Reading', 'Simple, compound and complex sentences', 'Structuring and organising ideas in composition', 'Folktales, songs, prose, drama and poetry'], ['Naming systems: day names and order of birth names', 'Rites of passage: childhood rites', 'Listening comprehension', 'Reading', 'Nouns, pronouns and adjectives in writing', 'Verbs, adverbs, conjunctions and postpositions in writing', 'Folktales, songs, prose, drama and poetry'], ['The clan system', 'Chieftaincy: installation and destoolment', 'Vocabulary development', 'Vocabulary, spelling and punctuation', 'Translation', 'Presentation: everyday experience', 'Folktales, songs, prose, drama and poetry']],
    8: [['Rites of passage: puberty rites', 'Conversation and everyday discourse', 'Listening comprehension', 'Reading', 'Nouns, pronouns and adjectives in writing', 'Proverbs, idioms, prose, drama and poetry'], ['Rites of passage: puberty rites', 'Listening comprehension', 'Reading', 'Nouns, pronouns and adjectives in writing', 'Proverbs, idioms, prose, drama and poetry'], ['The clan system', 'Chieftaincy: destoolment', 'Conversation and everyday discourse', 'Translation', 'Nouns, pronouns and adjectives in writing', 'Proverbs, idioms, prose, drama and poetry']],
    9: [['Rites of passage: marriage', 'Naming systems: circumstantial, reincarnation and deity names', 'Conversation and everyday discourse', 'Listening comprehension', 'Reading', 'Nouns and adjectives in writing', 'Verbs and adverbs in writing', 'Structuring and organising ideas in composition', 'Drum, horn and xylophone language, prose, poetry and drama'], ['Naming systems: circumstantial, reincarnation and deity names', 'The clan system', 'Listening comprehension', 'Reading', 'Tones', 'Verbs and adverbs in writing', 'Structuring and organising ideas in composition', 'Drum, horn and xylophone language, prose, poetry and drama'], ['Chieftaincy: the traditional government', 'Presentation: everyday experiences', 'Translation']],
  } },
  { name: 'Career Technology', source: 'Career Technology', years: {
    7: [['Personal hygiene and food hygiene', 'Personal, workshop and food laboratory safety', 'Environmental health', 'Compliant materials', 'Resistant materials', 'Smart and modern materials', 'Food commodities (animal and plant sources)'], ['Measuring and marking out', 'Cutting and shaping', 'Joining and assembling', 'Kitchen essentials', 'Finishes and finishing', 'Simple structures and mechanisms, electric and electronic systems'], ['Simple structures and mechanisms, electric and electronic systems', 'Communicating designs', 'Designing', 'Planning for making artefacts and products', 'Making artefacts from compliant and resistant materials and food ingredients', 'Career pathways and career opportunities', 'Establishing and managing a small business enterprise']],
    8: [['Personal hygiene and food hygiene', 'Personal, workshop and food laboratory safety', 'Environmental health', 'Compliant materials', 'Resistant materials', 'Smart and modern materials'], ['Food commodities (animal and plant sources)', 'Measuring and marking out', 'Cutting and shaping', 'Joining and assembling', 'Kitchen essentials'], ['Finishes and finishing', 'Simple structures and mechanisms, electric and electronic systems', 'Communicating designs', 'Designing', 'Planning for making artefacts and products', 'Making artefacts from compliant and resistant materials and food ingredients', 'Career pathways and career opportunities', 'Establishing and managing a small business enterprise']],
    9: [['Personal hygiene and food hygiene', 'Personal, workshop and food laboratory safety', 'Environmental health', 'Compliant materials', 'Resistant materials', 'Smart and modern materials', 'Food commodities (animal and plant sources)', 'Measuring and marking out'], ['Cutting and shaping', 'Joining and assembling', 'Kitchen essentials', 'Finishes and finishing', 'Simple structures and mechanisms, electric and electronic systems'], []],
  } },
  { name: 'Computing', source: 'Computing', years: {
    7: [['Components of computers and computer systems', 'Technology in the community', 'Health and safety in the use of ICT tools', 'Introduction to word processing'], ['Introduction to presentation software', 'Introduction to electronic spreadsheet', 'Computer networks', 'Internet and social media', 'Information security'], ['Web technologies', 'Introduction to programming', 'Algorithm', 'Robotics', 'Artificial intelligence']],
    8: [['Components of computers and computer systems', 'Technology in the community', 'Health and safety in the use of ICT tools', 'Introduction to word processing'], ['Introduction to presentation software', 'Introduction to electronic spreadsheet', 'Computer networks', 'Information security'], ['Web technologies', 'Introduction to programming', 'Algorithm', 'Robotics', 'Artificial intelligence']],
    9: [['Components of computers and computer systems', 'Technology in the community', 'Health and safety in the use of ICT tools', 'Introduction to word processing', 'Introduction to presentation software'], ['Introduction to desktop publishing', 'Introduction to electronic spreadsheet', 'Computer networks', 'Internet and social media', 'Information security', 'Introduction to programming', 'Algorithm', 'Robotics', 'Artificial intelligence'], []],
  } },
  { name: 'Creative Arts and Design', source: 'Creative Arts and Design', years: {
    7: [['Design in nature and the manmade environment', 'Drawing, shading, colouring and modelling for design', 'Creativity, innovation and the design process', 'Media and techniques'], ['Media and techniques', 'Creative and aesthetic expression'], ['Creative and aesthetic expression', 'Connections in local and global cultures']],
    8: [['Design in nature and the manmade environment', 'Media and techniques'], ['Drawing, shading, colouring and modelling for design', 'Creative and aesthetic expression'], ['Creativity, innovation and the design process', 'Connections in local and global cultures']],
    9: [['Creativity, innovation and the design process', 'Media and techniques'], ['Media and techniques', 'Creative and aesthetic expression', 'Connections in local and global cultures'], []],
  } },
  { name: 'Physical Education and Health', source: 'Physical Education', years: JHS_PE_YEARS },
  { name: 'French', source: 'French Language', years: 'order' },
];

const t = (name, terms) => ({ name, terms, learn: [] });
const KG_SKILLS = [
  { name: 'Language and Literacy', topics: [
    t('Oral language', ALL), t('Print awareness', ALL), t('Listening comprehension and vocabulary', ALL),
    t('Phonemic awareness and the alphabet', ALL), t('Phonics', ALL), t('Writing', ALL),
  ] },
  { name: 'Numeracy', topics: [
    t('Counting, representing numbers and cardinality', ALL), t('Number operations', ALL), t('Relationships between numbers', ALL),
    t('Non-numerical patterns', ALL), t('Lines and shapes', ALL), t('Positions of objects in space', ALL),
    t('Measuring length, mass and capacity', ALL), t('Collecting and presenting data', ALL),
  ] },
  { name: 'Creative Arts', topics: [
    t('Media, methods, techniques and technology', ALL), t('Creative expression through making', ALL), t('Appreciating what is beautiful in art', ALL),
  ] },
];
export const KG_CLASSES = {
  1: [
    { name: 'All About Me', topics: ['I am a wonderful and unique creation', 'The parts of the human body and their functions', 'Caring for the parts of my body', 'Keeping my body healthy: good food and vaccination', 'My environment and my health', 'Protecting ourselves from home and road accidents'].map((n) => t(n, [1])) },
    { name: 'My Family', topics: ['Types and members of my family', 'Origin and history of my family', 'Family celebrations and festivals', 'My school family: rules and regulations'].map((n) => t(n, [1])) },
    { name: 'Values and Beliefs', topics: ['Our family values', 'Our cultural and family values', 'Our religious values', 'Our beliefs'].map((n) => t(n, [2])) },
    { name: 'My Local Community', topics: ['Special places in our local community', 'Important people and occupations', 'Special leaders in our community and country'].map((n) => t(n, [2])) },
    { name: 'My Nation Ghana', topics: ['History and celebration of Ghana’s independence'].map((n) => t(n, [2])) },
    { name: 'All Around Us', topics: ['Living and non-living things', 'Animals: domestic and wild', 'Water', 'Air', 'Plants', 'Gardening', 'Light: day and night', 'Changing weather conditions'].map((n) => t(n, [3])) },
    { name: 'My Global Community', topics: ['Connecting and communicating with the global community'].map((n) => t(n, [3])) },
    ...KG_SKILLS,
  ],
  2: [
    { name: 'All About Me', topics: ['I am a wonderful and unique creation', 'Parts of the body: internal and external', 'Personal hygiene and caring for my body', 'Eating good food and taking my vaccinations', 'My environment and my health', 'Protecting ourselves from road accidents and harmful strangers'].map((n) => t(n, [1])) },
    { name: 'My Family', topics: ['Types and members of my family', 'My family: our origin and history', 'Family celebrations and festivals', 'My school family: rules for learners and teachers'].map((n) => t(n, [1])) },
    { name: 'Values and Beliefs', topics: ['Our personal values', 'Our cultural values', 'Our national and civic values', 'Our beliefs: relating well with people of different beliefs'].map((n) => t(n, [2])) },
    { name: 'My Local Community', topics: ['Special places in every community', 'Important people and occupations', 'Special leaders in our community and country'].map((n) => t(n, [2])) },
    { name: 'My Nation Ghana', topics: ['History and celebrations of Ghana'].map((n) => t(n, [2])) },
    { name: 'All Around Us', topics: ['Living and non-living things', 'Domestic and wild animals', 'Water', 'Air', 'Plants', 'Types of soil and gardening', 'Natural and man-made sources of light', 'Changing weather conditions and their effects'].map((n) => t(n, [3])) },
    { name: 'My Global Community', topics: ['Connecting and communicating with the global community', 'Financial literacy: buying and selling'].map((n) => t(n, [3])) },
    ...KG_SKILLS,
  ],
};
