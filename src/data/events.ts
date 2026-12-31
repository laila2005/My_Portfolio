/**
 * Events shown in the photo gallery on the home page.
 *
 * To add one: put the photos in public/ as WebP, add their sizes to
 * src/data/image-dimensions.json, and add an entry here (newest first). The
 * first photo is shown large, so make it the strongest one.
 *
 * The honesty contract in projects.ts applies here too: every result must match
 * what the organiser wrote. For AI Summit 2026, "Top 20" comes from the
 * organiser's email about the final round, and "Top 25" from the printed
 * certificate. Keep both as written.
 */
export type EventPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position, to keep faces in frame when the thumbnail is cropped. */
  focus?: string;
};

export type EventEntry = {
  id: string;
  name: string;
  date: string;
  place: string;
  /** The result, as the organiser worded it. */
  result: string;
  summary: string;
  /** Internal routes start with "/"; anything else opens in a new tab. */
  links: { label: string; url: string }[];
  photos: EventPhoto[];
};

export const events: EventEntry[] = [
  {
    id: 'ai-summit-2026',
    name: 'AI Hackathon, AI Summit 2026',
    date: 'December 2026',
    place: 'Arab Open University, Egypt',
    result: 'Top 20 finalist',
    summary:
      'My team, Wanted Fel Kheir from El Sewedy University of Technology, was selected as one of the Top 20 teams for the final round. We entered the AI-driven game development track with Heroes of Egypt, a kind-hearted open-world game set in Cairo during Ramadan, where you can speak or type to the characters in Egyptian Arabic and they answer.',
    links: [
      { label: 'See the game and trailer', url: '/projects/heroes-of-egypt' },
      { label: 'Heroes of Egypt on GitHub', url: 'https://github.com/laila2005/Heroes-of-Egypt' },
    ],
    photos: [
      {
        src: '/ai-summit-2026-stage.webp',
        alt: 'Team Wanted Fel Kheir on stage receiving a certificate at AI Summit 2026, in front of a screen of university logos',
        caption: 'On stage with my team at AI Summit 2026',
        focus: '52% 50%',
      },
      {
        src: '/ai-summit-2026-certificate-photo.webp',
        alt: 'Laila holding a certificate next to the AI Summit 2026 Track 1 banner',
        caption: 'With my certificate at the Track 1 banner: AI-Driven Game Development & Immersive Interactive Experiences',
        focus: '10% 45%',
      },
      {
        src: '/ai-summit-2026-team.webp',
        alt: 'Five women standing together under a screen reading AI Summit, December 2026',
        caption: 'Together under the AI Summit screen',
        focus: '50% 70%',
      },
      {
        src: '/ai-summit-2026-selfie.webp',
        alt: 'Selfie of the four teammates seated in the auditorium',
        caption: 'Team selfie in the auditorium',
        focus: '60% 48%',
      },
      {
        src: '/heroes-of-egypt/cover-khan-el-khalili.webp',
        alt: 'Heroes of Egypt: Zain and Nour walk between spice and glass shops under coloured lanterns at night',
        caption: 'Our game, Heroes of Egypt: Zain and Nour in Khan el-Khalili',
        focus: '48% 50%',
      },
      {
        src: '/ai-summit-2026-badges.webp',
        alt: 'Three AI Hackathon participant badges reading T1-05, Wanted Fel Kheir, ElSewedy University of Technology',
        caption: 'Team T1-05, Wanted Fel Kheir',
      },
      {
        src: '/ai-summit-2026-award.webp',
        alt: 'The team on stage during the certificate presentation, seen past a video camera',
        caption: 'The certificate presentation',
        focus: '58% 50%',
      },
      {
        src: '/ai-summit-2026-portrait.webp',
        alt: 'Laila smiling in a garden, wearing the AI Hackathon participant badge',
        caption: 'Hackathon day, badge on',
        focus: '50% 42%',
      },
      {
        src: '/ai-summit-2026-certificate.webp',
        alt: 'Certificate of Achievement presented to Laila Mohamed Fikry, Wanted Fel Kheir Team, for qualifying among the Top 25 teams in the AI Hackathon at AI Summit 2026',
        caption: 'Certificate of Achievement, for qualifying among the Top 25 teams',
      },
    ],
  },
  {
    id: 'nasa-space-apps-2026',
    name: 'NASA Space Apps Challenge 2026',
    date: '14–15 November 2026',
    place: 'Cairo, Egypt',
    result: 'Galactic Problem Solver',
    summary:
      'Two days on site with team AstroSpark, building FlameLens: a dashboard that checks a cabin atmosphere against NASA’s microgravity fire experiments, and says plainly when there is no evidence.',
    links: [
      { label: 'See FlameLens', url: '/projects/flamelens' },
      { label: 'Read the story', url: '/writing/nasa-space-apps-cairo-48-hours' },
    ],
    photos: [
      {
        src: '/flamelens-cover.webp',
        alt: 'Team AstroSpark in front of the NASA Space Apps Cairo sponsor wall',
        caption: 'Team AstroSpark at NASA Space Apps Cairo',
      },
      {
        src: '/nasa-space-apps-team-selfie.webp',
        alt: 'Team AstroSpark selfie in front of the NASA Space Apps Cairo banner',
        caption: 'Team selfie at the event',
      },
      {
        src: '/nasa-space-apps-opening-ceremony.webp',
        alt: 'Stage screen reading Welcome to NASA Space Apps Cairo',
        caption: 'Opening ceremony',
      },
      {
        src: '/flamelens-banner.webp',
        alt: 'FlameLens banner: Every crew deserves to come home. Team AstroSpark',
        caption: 'FlameLens, the project we submitted',
      },
      {
        src: '/nasa-space-apps-2026-certificate.webp',
        alt: 'Galactic Problem Solver certificate from the 2026 NASA Space Apps Challenge',
        caption: 'Galactic Problem Solver certificate',
      },
    ],
  },
];
