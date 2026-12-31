/**
 * Events shown in the photo gallery on the home page.
 *
 * To add one: put the photos in public/ as WebP, add their sizes to
 * src/data/image-dimensions.json, and add an entry here (newest first). The
 * first photo is the cover printed on the event's pass, so use a group photo.
 *
 * The honesty contract in projects.ts applies here too: every result must match
 * what the organiser wrote. For AI Summit 2026, "Top 20" comes from the
 * organiser's email about the final round, and "Top 25" from the printed
 * certificate. Keep both as written. The 9th place in the final on 29 December
 * 2026 is Laila's own report; it carried no prize, so never call it a win.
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
  /** Printed on the pass, under the event name. */
  team: string;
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
    team: 'Team Wanted Fel Kheir',
    result: '9th place',
    summary:
      'My team, Wanted Fel Kheir from El Sewedy University of Technology, was selected as one of the Top 20 teams for the final round and finished in 9th place. We entered the AI-driven game development track with Heroes of Egypt, a kind-hearted open-world game set in Cairo during Ramadan, where you can speak or type to the characters in Egyptian Arabic and they answer.',
    links: [
      { label: 'See the game and trailer', url: '/projects/heroes-of-egypt' },
      { label: 'Heroes of Egypt on GitHub', url: 'https://github.com/laila2005/Heroes-of-Egypt' },
    ],
    photos: [
      {
        src: '/ai-summit-2026-final-team.webp',
        alt: 'The five members of team Wanted Fel Kheir around their Heroes of Egypt banner, T1-05, ElSewedy University of Technology',
        caption: 'All five of us with our Heroes of Egypt banner',
        focus: '50% 40%',
      },
      {
        src: '/ai-summit-2026-final-demo.webp',
        alt: 'Four team members at their stand behind a laptop running Heroes of Egypt and a screen listing its 13 missions',
        caption: 'At our stand, with the game running and its 13 missions on screen',
      },
      {
        src: '/ai-summit-2026-stage.webp',
        alt: 'Team Wanted Fel Kheir on stage receiving a certificate at AI Summit 2026, in front of a screen of university logos',
        caption: 'On stage with my team at AI Summit 2026',
        focus: '52% 50%',
      },
      {
        src: '/ai-summit-2026-final-hall-selfie.webp',
        alt: 'Selfie of the five teammates sitting in a row in the conference hall',
        caption: 'Team selfie in the hall',
      },
      {
        src: '/ai-summit-2026-final-laila-wall.webp',
        alt: 'Laila in a white blazer in front of the AI Summit 2026 wall of university logos',
        caption: 'At the AI Summit 2026 wall',
      },
      {
        src: '/ai-summit-2026-final-banner.webp',
        alt: 'Heroes of Egypt roll-up banner: Zain and Nour by the Nile, with the Cairo Tower and a hot-air balloon behind them',
        caption: 'Our banner for Heroes of Egypt',
      },
      {
        src: '/ai-summit-2026-final-stand.webp',
        alt: 'Six people behind the T1-05 stand, with the Heroes of Egypt banner behind them',
        caption: 'Behind our stand, T1-05',
      },
      {
        src: '/ai-summit-2026-certificate-photo.webp',
        alt: 'Laila holding a certificate next to the AI Summit 2026 Track 1 banner',
        caption: 'With my certificate at the Track 1 banner: AI-Driven Game Development & Immersive Interactive Experiences',
        focus: '10% 45%',
      },
      {
        src: '/ai-summit-2026-final-wall-group.webp',
        alt: 'Eight people in front of the AI Summit 2026 wall',
        caption: 'Group photo at the AI Summit 2026 wall',
      },
      {
        src: '/ai-summit-2026-final-lobby-group.webp',
        alt: 'Nine people in a marble lobby with a tall lit tree',
        caption: 'Group photo in the lobby',
      },
      {
        src: '/ai-summit-2026-team.webp',
        alt: 'Five women standing together under a screen reading AI Summit, December 2026',
        caption: 'Together under the AI Summit screen',
        focus: '50% 70%',
      },
      {
        src: '/ai-summit-2026-selfie.webp',
        alt: 'Selfie of four teammates seated in the auditorium',
        caption: 'Team selfie in the auditorium',
        focus: '60% 48%',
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
        src: '/heroes-of-egypt/cover-khan-el-khalili.webp',
        alt: 'Heroes of Egypt: Zain and Nour walk between spice and glass shops under coloured lanterns at night',
        caption: 'Our game, Heroes of Egypt: Zain and Nour in Khan el-Khalili',
        focus: '48% 50%',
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
    team: 'Team AstroSpark',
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
