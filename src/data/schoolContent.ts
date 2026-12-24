import { formatDates, getCalendarNews, getSchoolYear, type NewsItem } from './schoolYear';

export const SCHOOL_YEAR = getSchoolYear();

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

// The large arched picture on the home page. To use a school photo, put the file in
// public/assets and set, for example:
//   { src: '/assets/hero.jpg', alt: 'Pupils reading in class' }
// Use only photos of pupils whose parents have given signed consent.
export const HERO_PHOTO: { src: string; alt: string } | null = null;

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
  academicYear: SCHOOL_YEAR.year,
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
  { value: '3', label: 'Terms a Year', note: `GES ${SCHOOL_YEAR.year} calendar for basic schools` },
  ...(SCHOOL_YEAR.exam
    ? [{
        value: formatDates(SCHOOL_YEAR.exam.start!).split(' ').slice(0, 2).join(' '),
        label: `${SCHOOL_YEAR.exam.event} Begins`,
        note: `Runs to ${formatDates(SCHOOL_YEAR.exam.end!)}, per GES`,
      }]
    : []),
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

// The school's own notices, newest first. Term dates and the BECE are added to the
// news automatically from school-calendar.json, so only put other news here.
export const SCHOOL_NEWS: NewsItem[] = [];

export const NEWS_ITEMS: NewsItem[] = [...SCHOOL_NEWS, ...getCalendarNews()];

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  relation: string;
}

// The testimonials section appears once genuine, approved quotes are added here.
export const TESTIMONIALS: Testimonial[] = [];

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
