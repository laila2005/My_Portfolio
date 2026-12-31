/**
 * Projects whose pictures are light app screenshots. A white screen has no visible edge
 * on the light page, so these sit on a tinted mat; photos and game scenes do not.
 */
export const screenshotProjects = new Set(['talentscout-ai-lili', 'petpluse']);

/**
 * Which pictures follow which section on a project page.
 *
 * Keyed by project slug, then by the exact section heading; the values are file
 * names from that project's gallery, without the folder or `.webp`. A project
 * that is not listed here (or whose headings changed) spreads its pictures
 * evenly instead, so nothing breaks when the text is edited in the admin.
 */
export const storyPictures: Record<string, Record<string, string[]>> = {
  'talentscout-ai-lili': {
    'For universities and companies': ['student-upload', 'career-report', 'ask-lili'],
    'How screening works': ['role-setup', 'scorecard'],
    'From shortlist to outreach': ['approve-email'],
  },
  riselist: {
    'The voice-to-structured-data pipeline': ['riselist-01-listening', 'riselist-02-processing', 'riselist-03-confirm'],
    'Sync, streaks, and offline persistence': ['riselist-04-today', 'riselist-05-progress', 'riselist-07-stats'],
  },
  'heroes-of-egypt': {
    'What you do': ['hara-ramadan-lights', 'lantern-workshop', 'ambulance-rain-downtown', 'luxor-balloons'],
    'Talking to the characters': ['talk-to-mido', 'family-iftar'],
    'Building Cairo': ['suhoor-jet-car-nile', 'metro-mission'],
  },
  flamelens: {
    'Built with': ['flamelens-cover', 'nasa-space-apps-team-selfie'],
    Impact: ['nasa-space-apps-2026-certificate'],
  },
  petpluse: {
    'Backend, data integrity, and the frontend': ['petpulse-02-services'],
    'The geo-centered architecture': ['petpulse-03-adoption', 'petpulse-04-features'],
  },
};
