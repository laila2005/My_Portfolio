/**
 * Single source of truth for work history and education.
 *
 * About.tsx and Experience.tsx both render from this file. They previously held
 * separate inline arrays that drifted apart (two different employer names, job
 * titles, and product names for the same roles appeared on one page).
 */

export type Role = {
  /** Employer or client. */
  company: string;
  /** Product or engagement the role delivered, when it differs from the company. */
  project?: string;
  title: string;
  /** Human-readable range; always include a start date. */
  duration: string;
  /** First line introduces the role; each later line is one point, bold when it starts with *. */
  summary: string;
  tech: string[];
  /** The company's own website. */
  link?: string;
  /** Company logo, shown on its own background so it reads in light and dark mode. */
  logo?: string;
  /** The website or app this role delivered, when it has a public address. */
  projectLink?: string;
  /** A picture of the work, such as the homepage of that website. */
  image?: string;
  imageAlt?: string;
  /** Public demo video. Deeper details are deliberately not published; they are shared on request. */
  demoVideo?: string;
  /**
   * Short badge for a role that isn't a finished chapter — e.g. 'Internship'.
   * Deliberately not used to assert progress ("in progress", "incoming"): the
   * `duration` dates already tell a reader where a role sits in time, and a
   * hardcoded status is a claim that silently goes stale.
   */
  badge?: string;
};

/**
 * Ordering: the ongoing lead role first, then the rest most-recent-first. The
 * dates are stated on every entry, so leading with the flagship role rather than
 * with whatever started most recently costs a reader nothing.
 */
export const roles: Role[] = [
  {
    company: 'LM Smart Solutions',
    project: 'LM-MS Monitoring System',
    title: 'Co-Founder & Full-Stack Engineer',
    duration: 'Nov 2025 – Present',
    summary: [
      'Co-founder of LM Smart Solutions, a Cairo company that builds software for hotels and industry.',
      'Architecting and shipping LM-MS, a monitoring platform for distributed power sites: solar, rectifier, inverter, and generator plants',
      'Built its telemetry acquisition service and the normalized data model behind it',
      'Built its operator dashboards, single-site console, catalog-driven reporting, and multi-channel alarm delivery',
    ].join('\n'),
    // Product stack. Deliberately kept at this level: no versions, hosts, or
    // internal component names — see the case study's disclosure note.
    tech: ['C# / .NET', 'ASP.NET', 'SQL Server', 'Industrial protocols', 'IoT telemetry'],
    link: 'https://lm-tech-solutions.com/',
    logo: '/logos/lm-smart-solutions.webp',
    demoVideo: 'https://youtu.be/33ZLtyIYzfk',
  },
  {
    company: 'Banque Misr',
    title: 'Data Governance Intern',
    duration: '2 – 27 August 2026',
    badge: 'Internship',
    link: 'https://www.banquemisr.com/',
    logo: '/logos/banque-misr.webp',
    summary: [
      "Summer placement in the data analytics division at one of Egypt's largest banks.",
      '*Awarded Best Squad of the Program after a board-style executive presentation and technical Q&A before senior banking leadership',
      'Profiled a 50,000-record synthetic banking dataset in Python, SQL, and Excel',
      'Built data quality scorecards and audited cross-field validation rules across completeness, consistency, and conformity',
      'Modeled a money-transfer graph in Neo4j to trace lineage across systems, with Cypher queries and batched CSV imports',
    ].join('\n'),
    tech: ['Python', 'SQL', 'Neo4j / Cypher', 'Data Profiling', 'MDM', 'Data Lifecycle Management', 'Excel'],
  },
  {
    company: 'Media Gate Company',
    project: 'Bagi Job Platform (bagijob.com)',
    title: 'Full-Stack Engineer (Freelance)',
    duration: 'Aug 2025 – Oct 2025',
    summary: [
      'Took over an unfinished job portal and shipped it.',
      'Completed the work a previous developer left incomplete',
      'Built Stripe subscription processing and automated revenue calculation',
      'Added real-time approval notifications and Bunny CDN video delivery',
      "Produced a revised technical plan for the platform's next phase",
    ].join('\n'),
    tech: ['React.js', 'Stripe', 'Bunny CDN', 'REST API', 'Tailwind CSS'],
  },
];

export type Credential = {
  title: string;
  detail: string;
  period: string;
  /** External verification URL. Omit rather than link a dead verifier. */
  credential?: string;
  /** Locally hosted proof, used when the issuer's verifier is unavailable. */
  localProof?: string;
  kind: 'work' | 'education' | 'community' | 'certification';
};

export const credentials: Credential[] = [
  {
    kind: 'education',
    title: 'ALX Africa — Software Engineering',
    detail:
      'Intensive software engineering program covering full-stack development, systems programming in C, and DevOps fundamentals.',
    period: 'Oct 2023 – Jul 2025',
    credential: 'https://savanna.alxafrica.com/certificates/59enB3JY6M',
  },
  {
    kind: 'education',
    title: 'Egyptian Russian University',
    detail: 'Studied AI here from 2023, then transferred to El Sewedy University of Technology in 2025 to study software development.',
    period: '2023 – 2025',
  },
  {
    kind: 'education',
    title: 'El Sewedy University of Technology',
    detail: 'B.Sc. Computer Science (Polytechnic of Egypt).',
    period: 'Expected graduation 2027',
  },
];

/**
 * Results and recognition, strongest first. `result` is the large word shown
 * beside each one, so keep it short.
 */
export type Award = {
  result: string;
  title: string;
  detail: string;
  period: string;
  /** Project page on this site, without the leading /projects/. */
  project?: string;
  /** Certificate file in /public. */
  certificate?: string;
};

export const awards: Award[] = [
  {
    result: '3rd',
    title: 'Agents at Work Hackathon',
    detail: 'Entered solo with TalentScout AI, a CV-screening agent named Lili.',
    period: 'Nov 2026',
    project: 'talentscout-ai-lili',
  },
  {
    result: '9th',
    title: 'AI Hackathon, AI Summit 2026',
    detail:
      'Led team Wanted Fel Kheir to 9th place in the final of the Arab Open University hackathon with our game Heroes of Egypt, after being selected as one of the Top 20 teams for the final round. The certificate recognises qualifying among the Top 25 teams.',
    period: 'Dec 2026',
    project: 'heroes-of-egypt',
    certificate: '/ai-summit-2026-certificate.webp',
  },
  {
    result: 'Best Squad',
    title: 'Banque Misr Data Governance Program',
    detail: 'Awarded after a board-style executive presentation and technical Q&A before senior banking leadership.',
    period: 'Aug 2026',
  },
  {
    result: 'Galactic Problem Solver',
    title: 'NASA Space Apps Challenge 2026',
    detail:
      'Certificate for outstanding participation, awarded to team AstroSpark for FlameLens, a dashboard that checks cabin atmospheres against NASA microgravity fire experiments.',
    period: 'Nov 2026',
    project: 'flamelens',
    certificate: '/nasa-space-apps-2026-certificate.webp',
  },
];

export const certifications: Credential[] = [
  {
    kind: 'certification',
    title: 'ALX Africa Software Engineering',
    detail: 'Full-stack development, systems programming in C, and DevOps fundamentals.',
    period: 'Oct 2023 – Jul 2025',
    credential: 'https://savanna.alxafrica.com/certificates/59enB3JY6M',
  },
  {
    kind: 'certification',
    title: 'Green Digital Certificate',
    detail: 'Sustainable development and green technology principles.',
    period: '2025',
    // The issuer's verifier URL no longer resolves, so the local PDF is the proof.
    localProof: '/green%20digital%20certificate.pdf',
  },
];
