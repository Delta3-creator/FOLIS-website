// The school's own photographs. Files are in public/assets/photos.
// Publish only photos of pupils whose parents have given signed consent, and never
// write a pupil's name in a description. To remove a photo, delete its entry here and
// its file, then clear the places that `npx tsc --noEmit` points to.
export interface PhotoEntry {
  src: string;
  alt: string;
  /** Part of the picture to keep in view when it is cropped, e.g. '50% 20%'. */
  position?: string;
}

const photo = (file: string, alt: string, position?: string): PhotoEntry => ({
  src: `/assets/photos/${file}.webp`,
  alt,
  position,
});

export const PHOTOS = {
  pupils: photo('pupils', 'Pupils in school uniform looking up at the camera'),
  choir: photo('choir', 'Young pupils singing with actions on a stage', '45% 40%'),
  culture: photo('culture', 'Pupils in African dress holding flags on a stage', '50% 30%'),
  assemblyYard: photo('assembly-yard', 'Pupils standing together in prayer in the school yard', '40% 60%'),
  youngSingers: photo('young-singers', 'A child singing into a microphone beside classmates'),
  primaryGroup: photo('primary-group', 'A group of pupils in uniform standing outdoors', '50% 30%'),
  olderPupils: photo('drama', 'Older pupils in blue shirts lined up on a stage', '50% 40%'),
  performers: photo('jhs-performers', 'Pupils in blue shirts laughing and singing on a stage', '40% 30%'),
  speaker: photo('speaker', 'A pupil speaking into a microphone in front of classmates', '60% 20%'),
  guests: photo('guests', 'Guests and families seated at a school programme', '50% 40%'),
  assembly: photo('assembly', 'Pupils in uniform lined up outside the classrooms', '50% 70%'),
  cultureStage: photo('culture-stage', 'Pupils in African dress performing at a school celebration', '50% 40%'),
  readingAloud: photo('reading-aloud', 'A pupil reading at a microphone with a teacher beside them', '40% 60%'),
  soloist: photo('solo', 'A pupil singing into a microphone', '50% 30%'),
} satisfies Record<string, PhotoEntry>;

export type PhotoId = keyof typeof PHOTOS;

/** Hero pictures, in order. The dots beside the circle move between them. */
export const HERO_PHOTOS: PhotoId[] = ['youngSingers', 'culture', 'speaker', 'assemblyYard'];
