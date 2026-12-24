export type PageId =
  | 'home'
  | 'about'
  | 'admissions'
  | 'news'
  | 'calendar'
  | 'curriculum'
  | 'resources'
  | 'contact'
  | 'staff-guide';

export const SCHOOL_BADGE_SRC = '/assets/aistudio/IMG-20260123-WA0000_3_f4a12418.jpg';

export const SCHOOL_INFO = {
  name: 'Flower of Love International School',
  shortName: 'Flower of Love',
  motto: 'Knowledge is Power',
  town: 'La, Accra',
  country: 'Ghana',
  region: 'Greater Accra Region',
  address: 'CG 42 Odai Alakli, La, Accra · P.O. Box A60, La, Accra',
  phone: '+233 24 514 7820',
  phoneAlt: '+233 59 234 2654',
  whatsappNumber: '233245147820', // Assumes the first line is on WhatsApp — confirm
  email: '', // Hidden across the site until the school has an email address
  hours: 'Mon – Thu 6 am – 4 pm · Fri 6 am – 3 pm',
  academicYear: '2026/2027',
  levelsLabel: 'Crèche, Kindergarten, Primary & JHS',
};

/** The school's own Google Maps listing (plus code HR7R+M3, 5.5641843, -0.1598419). */
export const SCHOOL_MAP = {
  query: 'FLOWER OF LOVE INT. SCH, CG 42 ODAI ALAKLI, Accra, Ghana',
  placeId: 'ChIJ5c-6E4yb3w8RkEyoePyOxAQ',
  plusCode: 'HR7R+M3, Accra',
  zoom: 17,
};

export interface Programme {
  id: string;
  order: string;
  title: string;
  ageRange: string;
  levelTag: string;
  summary: string;
  highlights: string[];
  photoVariant: 'pupils-outdoor' | 'arts' | 'pupils-reading' | 'pupils-stem';
}

export const PROGRAMMES: Programme[] = [
  {
    id: 'creche',
    order: '01',
    title: 'Crèche',
    ageRange: 'Typically under 4 yrs',
    levelTag: 'Crèche',
    summary:
      'Gentle daily care for our youngest children, with play, songs, stories, and rest that help them settle happily away from home.',
    highlights: ['Play & Movement', 'Songs & Storytelling', 'Early Social Skills'],
    photoVariant: 'pupils-outdoor',
  },
  {
    id: 'early-years',
    order: '02',
    title: 'Kindergarten',
    ageRange: 'Typically 4–5 yrs',
    levelTag: 'KG 1 – KG 2',
    summary:
      'A warm, play-centred introduction to phonics, early numeracy, Ghanaian songs, and social confidence in a caring classroom setting.',
    highlights: ['Literacy & Phonics', 'Play-based Numeracy', 'Creative Arts & Music'],
    photoVariant: 'arts',
  },
  {
    id: 'primary',
    order: '03',
    title: 'Primary School',
    ageRange: 'Typically 6–11 yrs',
    levelTag: 'Basic 1 – Basic 6',
    summary:
      'Strong academic foundations aligned with the national curriculum, balancing reading fluency, mathematics, science inquiry, and moral values.',
    highlights: ['English & Ghanaian Languages', 'Mathematics & Science', 'Computing & Character'],
    photoVariant: 'pupils-reading',
  },
  {
    id: 'jhs',
    order: '04',
    title: 'Junior High School',
    ageRange: 'Typically 12–14 yrs',
    levelTag: 'JHS 1 – JHS 3',
    summary:
      'Focused subject teaching, study discipline, and practical ICT skills preparing pupils confidently for national examinations and future pathways.',
    highlights: ['BECE Preparation', 'Practical ICT & STEM', 'Leadership & Debate'],
    photoVariant: 'pupils-stem',
  },
];

export interface KeyFigure {
  value: string;
  label: string;
  note: string;
}

export const WELCOME_FIGURES: KeyFigure[] = [
  { value: 'Crèche–JHS', label: 'One School Journey', note: 'From first steps to the BECE' },
  { value: 'La', label: 'Our Community', note: 'Accra, Greater Accra Region' },
  { value: '2 lines', label: 'To Reach Us', note: '024 514 7820 / 059 234 2654' },
];

export const STATS_BAND_FIGURES: KeyFigure[] = [
  { value: '4', label: 'Stages of Learning', note: 'Crèche, Kindergarten, Primary & JHS' },
  { value: '11', label: 'Basic School Years', note: 'KG 1–2, Basic 1–6 and JHS 1–3' },
  { value: '3', label: 'Terms a Year', note: 'GES 2026/2027 calendar for basic schools' },
  { value: '5 May', label: 'BECE 2027 Begins', note: 'Runs to 12 May 2027, per GES' },
];

export interface ActivityTile {
  id: string;
  title: string;
  category: string;
  caption: string;
  variant: 'sports' | 'arts' | 'music' | 'library' | 'ict' | 'assembly';
  spanWide?: boolean;
}

export const ACTIVITIES: ActivityTile[] = [
  {
    id: 'reading',
    title: 'Reading & Library Hour',
    category: 'Literacy',
    caption: 'Quiet reading time',
    variant: 'library',
    spanWide: true,
  },
  {
    id: 'sports',
    title: 'Athletics & Football',
    category: 'Sports',
    caption: 'Inter-house games',
    variant: 'sports',
  },
  {
    id: 'ict',
    title: 'ICT & Practical Learning',
    category: 'Technology',
    caption: 'Computing lesson',
    variant: 'ict',
  },
  {
    id: 'arts',
    title: 'Creative Arts & Culture',
    category: 'Arts',
    caption: 'Drumming and craft',
    variant: 'arts',
  },
  {
    id: 'music',
    title: 'Choir & Debate Club',
    category: 'Expression',
    caption: 'Singing and speaking',
    variant: 'music',
  },
  {
    id: 'assembly',
    title: 'Morning Assembly & Values',
    category: 'Community',
    caption: 'Gathering together',
    variant: 'assembly',
    spanWide: true,
  },
];

export interface NewsItem {
  id: string;
  type: 'News' | 'Event' | 'Announcement';
  day: string;
  month: string;
  year: string;
  title: string;
  summary: string;
  location: string;
}

// Dates below are from the GES 2026/2027 calendar for basic schools.
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    type: 'Announcement',
    day: '05',
    month: 'JAN',
    year: '2027',
    title: 'Term 2 begins',
    summary:
      'The GES calendar opens the second term on Tuesday 5 January 2027. Please call the school office to confirm our reopening arrangements.',
    location: 'All Classes',
  },
  {
    id: 'n2',
    type: 'Event',
    day: '06',
    month: 'MAR',
    year: '2027',
    title: 'Ghana’s Independence Day',
    summary:
      'Ghana marks 70 years of independence on Saturday 6 March 2027, a time to celebrate our heritage and culture with our children.',
    location: 'National Holiday',
  },
  {
    id: 'n3',
    type: 'Event',
    day: '05',
    month: 'MAY',
    year: '2027',
    title: 'BECE 2027',
    summary:
      'The Basic Education Certificate Examination runs from Wednesday 5 May to Wednesday 12 May 2027 for JHS 3 candidates across Ghana.',
    location: 'JHS 3 Candidates',
  },
  {
    id: 'n4',
    type: 'News',
    day: '17',
    month: 'DEC',
    year: '2026',
    title: 'Term 1 ends',
    summary:
      'The GES calendar closed the first term on 17 December 2026, with vacation from 18 December 2026 to 4 January 2027.',
    location: 'All Classes',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  relation: string;
}

// The testimonials section appears once genuine, approved quotes are added here.
export const TESTIMONIALS: Testimonial[] = [];

export interface CalendarEntry {
  id: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  dateLabel: string;
  event: string;
  audience: string;
  category: 'Academic' | 'Holiday' | 'Meeting' | 'Activity';
}

export const CALENDAR_ENTRIES: CalendarEntry[] = [
  { id: 'c1', term: 'Term 1', dateLabel: '8 Sep 2026', event: 'School Reopens for Term 1', audience: 'All Pupils & Staff', category: 'Academic' },
  { id: 'c2', term: 'Term 1', dateLabel: 'To be announced', event: 'New Parents’ Orientation & Meet-the-Teachers', audience: 'New Families', category: 'Meeting' },
  { id: 'c3', term: 'Term 1', dateLabel: '5–6 Nov 2026', event: 'Mid-Term Break', audience: 'All Classes', category: 'Holiday' },
  { id: 'c4', term: 'Term 1', dateLabel: 'To be announced', event: 'End-of-Term Examinations', audience: 'Primary & JHS', category: 'Academic' },
  { id: 'c5', term: 'Term 1', dateLabel: '17 Dec 2026', event: 'Term 1 Ends', audience: 'All Families', category: 'Meeting' },

  { id: 'c6', term: 'Term 2', dateLabel: '5 Jan 2027', event: 'School Reopens for Term 2', audience: 'All Pupils & Staff', category: 'Academic' },
  { id: 'c7', term: 'Term 2', dateLabel: '6 Mar 2027', event: 'Independence Day', audience: 'Whole School', category: 'Activity' },
  { id: 'c8', term: 'Term 2', dateLabel: 'To be announced', event: 'PTA General Meeting', audience: 'Parents & Staff', category: 'Meeting' },
  { id: 'c9', term: 'Term 2', dateLabel: '25 Mar 2027', event: 'Term 2 Ends', audience: 'All Classes', category: 'Academic' },

  { id: 'c10', term: 'Term 3', dateLabel: '20 Apr 2027', event: 'School Reopens for Term 3', audience: 'All Pupils & Staff', category: 'Academic' },
  { id: 'c11', term: 'Term 3', dateLabel: 'To be announced', event: 'Inter-House Sports & Open Day', audience: 'Whole School', category: 'Activity' },
  { id: 'c12', term: 'Term 3', dateLabel: 'To be announced', event: 'Mock Examinations (JHS 3)', audience: 'JHS 3 Candidates', category: 'Academic' },
  { id: 'c13', term: 'Term 3', dateLabel: 'To be announced', event: 'Speech, Prize-Giving & Graduation Day', audience: 'Families & Community', category: 'Activity' },
  { id: 'c14', term: 'Term 3', dateLabel: '5–12 May 2027', event: 'BECE 2027', audience: 'JHS 3 Candidates', category: 'Academic' },
  { id: 'c15', term: 'Term 3', dateLabel: '22 Jul 2027', event: 'Term 3 Ends', audience: 'All Classes', category: 'Academic' },
];

export interface CurriculumItem {
  id: string;
  level: 'KG' | 'Primary' | 'JHS';
  term: 'Term 1' | 'Term 2' | 'Term 3';
  subject: string;
  overview: string;
}

export const CURRICULUM_ITEMS: CurriculumItem[] = [
  { id: 'cu1', level: 'KG', term: 'Term 1', subject: 'Language & Literacy', overview: 'Letter sounds, listening and speaking, rhymes, storytelling, and early writing.' },
  { id: 'cu2', level: 'KG', term: 'Term 1', subject: 'Numeracy', overview: 'Counting, sorting and comparing, simple patterns, and everyday shapes.' },
  { id: 'cu3', level: 'KG', term: 'Term 2', subject: 'Our World & Our People', overview: 'Myself and my family, my community, good hygiene, and Ghanaian heritage.' },
  { id: 'cu4', level: 'KG', term: 'Term 3', subject: 'Creative Arts & Movement', overview: 'Rhythm and song, drawing and colouring, role-play, and fine-motor skills.' },

  { id: 'cu5', level: 'Primary', term: 'Term 1', subject: 'English Language', overview: 'Reading and comprehension, grammar, vocabulary, oral language, and writing.' },
  { id: 'cu6', level: 'Primary', term: 'Term 1', subject: 'Mathematics', overview: 'Number, fractions, measurement, shapes, data, and everyday word problems.' },
  { id: 'cu7', level: 'Primary', term: 'Term 2', subject: 'Science', overview: 'Living things, materials, forces and energy, and simple hands-on investigations.' },
  { id: 'cu8', level: 'Primary', term: 'Term 2', subject: 'Computing', overview: 'Parts of a computer, safe device use, typing, and basic digital skills.' },
  { id: 'cu9', level: 'Primary', term: 'Term 3', subject: 'Ghanaian Language & RME', overview: 'Reading and writing a Ghanaian language, alongside respect, faith, and civic duty.' },

  { id: 'cu10', level: 'JHS', term: 'Term 1', subject: 'Mathematics', overview: 'Number, algebra, geometry and measurement, statistics, and probability.' },
  { id: 'cu11', level: 'JHS', term: 'Term 1', subject: 'Science', overview: 'Matter, living systems, forces and energy, and people and their environment.' },
  { id: 'cu12', level: 'JHS', term: 'Term 2', subject: 'Social Studies', overview: 'Citizenship, Ghanaian history and culture, the environment, and the economy.' },
  { id: 'cu13', level: 'JHS', term: 'Term 2', subject: 'Career Technology & Computing', overview: 'Practical design-and-make projects, health and safety, and computing skills.' },
  { id: 'cu14', level: 'JHS', term: 'Term 3', subject: 'BECE Revision Programme', overview: 'Past-question practice, mock papers with feedback, and exam confidence.' },
];

export interface SchoolResource {
  id: string;
  title: string;
  category: 'Syllabus' | 'Booklist' | 'Newsletter' | 'Form' | 'Revision';
  classLevel: 'All Levels' | 'KG' | 'Primary' | 'JHS';
  term: 'Term 1' | 'Term 2' | 'Term 3' | 'Annual';
  description: string;
}

export const RESOURCES: SchoolResource[] = [
  {
    id: 'r1',
    title: 'Admissions Application Form',
    category: 'Form',
    classLevel: 'All Levels',
    term: 'Annual',
    description: 'Printable enquiry and registration form for new families joining Flower of Love International School.',
  },
  {
    id: 'r2',
    title: 'Term Booklist & Stationery Guide',
    category: 'Booklist',
    classLevel: 'Primary',
    term: 'Term 1',
    description: 'Approved textbooks, exercise books, and uniform checklist sorted by class.',
  },
  {
    id: 'r3',
    title: 'KG Scheme of Learning Outline',
    category: 'Syllabus',
    classLevel: 'KG',
    term: 'Term 1',
    description: 'Overview of early literacy, numeracy, and creative play themes for parents.',
  },
  {
    id: 'r4',
    title: 'JHS Revision Pack & Study Timetable',
    category: 'Revision',
    classLevel: 'JHS',
    term: 'Term 3',
    description: 'Structured reading schedule and practice topics for JHS examination candidates.',
  },
  {
    id: 'r5',
    title: 'Parent Newsletter — Current Term',
    category: 'Newsletter',
    classLevel: 'All Levels',
    term: 'Term 2',
    description: 'Headteacher’s update, important reminders, and upcoming school events.',
  },
  {
    id: 'r6',
    title: 'Parental Photo Consent Form',
    category: 'Form',
    classLevel: 'All Levels',
    term: 'Annual',
    description: 'Consent sheet giving parents full control over school website and newsletter photography.',
  },
];

export const STAFF_ROLES = [
  {
    role: 'Admin (Headteacher / Office)',
    access: 'Full Access',
    capabilities: [
      'Add, edit, and delete news, events, and school calendar entries',
      'Upload and compress consented campus photos (draft or publish)',
      'Edit verified school figures, programmes, and parent testimonials',
      'Manage teacher accounts and publish curriculum & resource PDFs',
    ],
  },
  {
    role: 'Teacher',
    access: 'Resources & News Only',
    capabilities: [
      'Upload curriculum outlines and learning resources by class, subject, and term',
      'Submit class news drafts for Admin review and publication',
      'Cannot edit school figures, testimonials, calendar settings, or staff accounts',
    ],
  },
];

export const STAFF_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Sign in safely',
    detail: 'Use your individual school email and password. Never share logins across staff phones or computers.',
  },
  {
    step: '02',
    title: 'Save as Draft first',
    detail: 'When adding news, events, or term documents, save a draft first to check spelling, dates, and class level before clicking Publish.',
  },
  {
    step: '03',
    title: 'Check photo consent every time',
    detail: 'Before uploading any pupil photograph, confirm signed parental consent is on file and never type pupils’ full names in captions.',
  },
  {
    step: '04',
    title: 'Upload small, clean files',
    detail: 'Photos are automatically compressed for slow mobile data. Upload curriculum and booklists as PDF files named clearly (e.g. Primary-4-Term-1-Maths.pdf).',
  },
  {
    step: '05',
    title: 'Double-check before deleting',
    detail: 'Every delete action asks for confirmation. If an older resource is still helpful, set it back to Draft instead of deleting it.',
  },
];
