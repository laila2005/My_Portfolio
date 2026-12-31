/**
 * Every project, in one place. Route: /projects/:slug renders one of these.
 *
 * This used to be a local array inside src/components/Projects.tsx, which meant
 * the card grid was the only thing that could read it. Several of these repos are
 * private, so the detail page — not a GitHub link — has to be the proof.
 *
 * ─── HONESTY CONTRACT FOR THIS FILE ───────────────────────────────────────────
 * `tagline`, `sections`, and `highlights` are restatements or reorganisations of
 * the `description` for that same project, or of a technical write-up supplied
 * by the author for that project (zagel, riselist, inqaz, petpluse,
 * crash-detection, and heroes-of-egypt). Nothing here introduces a fact from outside one of those two
 * sources — no invented metrics, dates, team sizes, feature lists, or outcomes.
 *
 * inqaz and crash-detection are related but are NOT the same model stack, and the
 * copy must not blur them: inqaz runs a dual ResNet-34 system (InqazSceneNet +
 * InqazPoseNet, validation accuracy figures), crash-detection is a scoped-down
 * TensorFlow CNN/MobileNetV2 classifier on the same problem (F1 on a held-out
 * test set). Different models, datasets, metrics, and splits — never compare the
 * numbers across the two pages.
 *
 * Where a real detail page needs something this repo does not contain, the copy
 * carries an inline `[[ ... ]]` marker. The renderer in
 * src/pages/ProjectDetail.tsx turns those into a loud dashed-amber placeholder
 * (the same `<Fill>` treatment used in src/pages/CaseStudyLMMS.tsx), and each one
 * has a `TODO(laila)` comment beside it. Fill them in or delete the sentence —
 * never let a placeholder ship as prose, and never replace one with a guess.
 */

export type Project = {
  /** URL-safe id. Used by /projects/:slug — changing one breaks a live link. */
  slug: string;
  title: string;
  description: string;
  image: string;
  /** CSS object-position for the card cover, to keep the subject in frame when it is cropped. */
  imagePosition?: string;
  /** Show the whole cover (letterboxed on imageBg) instead of cropping it to fill the card. */
  imageFit?: 'contain';
  imageBg?: string;
  /** YouTube video ID to embed on the detail page. */
  video?: string;
  /** A film hosted on this site, for projects without a YouTube video. `captions` is an English WebVTT file. */
  trailer?: { src: string; poster: string; captions?: string; note?: string };
  tech: string[];
  languages?: string[];
  github?: string;
  live?: string;
  /** Extra outbound buttons, e.g. a demo video or a hackathon team page. */
  links?: { label: string; url: string }[];
  /** Overrides the "Live Demo" button text, e.g. for a preview that isn't finished. */
  liveLabel?: string;
  /** Sets expectations before the visitor clicks, e.g. "still in development". */
  liveNote?: string;
  apk?: string;
  featured?: boolean;
  /**
   * Show this project even though the admin store has no item with its slug.
   * The store normally replaces this whole list; once it holds the slug, its copy wins.
   */
  codeOnly?: boolean;
  status?: string;
  /** Shown when a repo/demo cannot be linked publicly. */
  note?: string;
  /** Internal route to a long-form write-up. */
  caseStudy?: string;
  /** Concrete, factual bullets drawn from this project's own description. */
  highlights?: string[];
  /** One short line for the detail-page hero. */
  tagline?: string;
  /** Only set where the existing copy already states it. */
  role?: string;
  /** Employer it was built for. Must match a company in the work history, which then lists this project. */
  company?: string;
  gallery?: { src: string; alt: string; caption?: string }[];
  sourceStatus?: 'public' | 'private';
  /** Rendered instead of a repo link when the source is private. */
  privateNote?: string;
  /** Long-form detail blocks. May contain `[[placeholder]]` markers. */
  sections?: { heading: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: 'talentscout-ai-lili',
    title: "TalentScout AI – Lili, the CV-Screening Agent",
    description: "TalentScout AI helps companies shortlist candidates and helps universities guide students into their first job. Its AI agent, Lili, reads each CV, scores it against the role, and shows the evidence behind every recommendation. It started as my solo entry to the Agents at Work virtual hackathon, where it placed 3rd, and it is now a product of LM Smart Solutions.",
    tagline: "An AI agent that screens CVs against a role's requirements and drafts the next step.",
    image: "/talentscout/cover.webp",
    imageFit: 'contain',
    imageBg: '#0d2f28',
    tech: ["Claude", "AI Agents", "MCP", "React", "TypeScript", "Node.js", "Supabase"],
    live: "https://lili.lm-tech-solutions.com/app",
    liveLabel: "Open TalentScout AI",
    video: "fBAYRwGY9zo",
    links: [
      { label: "Watch on YouTube", url: "https://youtu.be/fBAYRwGY9zo" },
      { label: "Agents at Work Hackathon", url: "https://ai.untap.us/" },
    ],
    status: "3rd Place",
    role: "Solo builder, Agents at Work virtual hackathon",
    company: "LM Smart Solutions",
    featured: true,
    // Screenshots from the app's own sample mode: every person and organisation is made up.
    gallery: [
      { src: "/talentscout/shortlist.webp", alt: "Shortlist for a Senior React Developer role: candidates ranked by match score, each marked Interview, Maybe or Not a fit", caption: "The ranked shortlist for one role" },
      { src: "/talentscout/role-setup.webp", alt: "New role form with sliders for skills, experience, impact and leadership that add up to 100 percent", caption: "Choosing what matters most for a role" },
      { src: "/talentscout/scorecard.webp", alt: "A candidate's page with a score of 91, the reasons for an Interview recommendation and two quotes from the CV", caption: "Why Lili recommends a candidate, with quotes from the CV" },
      { src: "/talentscout/approve-email.webp", alt: "A drafted feedback email with an Approve and send button, above interview questions with what to listen for", caption: "A drafted email to edit and approve, above the interview questions" },
      { src: "/talentscout/student-upload.webp", alt: "A university adds a batch of student CVs; each one gets a quick match to a job role", caption: "A university adding a batch of student CVs" },
      { src: "/talentscout/career-report.webp", alt: "A student's career report with three best-fit roles, what is shown and missing for each, and a gap plan", caption: "A student's career report and gap plan" },
      { src: "/talentscout/ask-lili.webp", alt: "Ask Lili chat answering which students are ready for Data Analyst roles", caption: "Asking Lili which students are ready (sample answer)" },
    ],
    highlights: [
      "3rd place at the Agents at Work virtual hackathon, entered and built solo",
      "Reads CVs in PDF, Word (.docx) or text, in English or Arabic, up to 100 at once",
      "Scores each CV on skills, experience, impact and leadership, plus the role's must-have skills and minimum years",
      "Shows strengths, gaps and points to verify, with quotes from the CV",
      "Writes interview questions with what to listen for, and drafts emails to edit",
      "Bias-free mode hides names and emails while you compare candidates",
      "Row-level security keeps each company's data separate, with Head of HR, Recruiter and Viewer access",
    ],
    sections: [
      {
        heading: "What it is",
        body: "TalentScout AI is a recruiting tool for small and medium-sized businesses, and a career guidance tool for universities. The first version was built on Wesam.ai. Today its agent, Lili, is my own agent program that uses Claude and works through the app's MCP tools. The app itself is built with React, TypeScript, Node.js and Supabase.",
      },
      {
        heading: "For universities and companies",
        body: "Universities set up career tracks for their departments and upload up to 100 student CVs at once, in English or Arabic. Each student gets their three best-fit roles, with quotes from their CV and a plan for what to work on next. Companies describe a role and get a ranked shortlist with the evidence behind each recommendation. Both can ask Lili questions in a chat, about one person or about everyone. All names and data in the pictures and the demo are fictional.",
      },
      {
        heading: "How screening works",
        body: "You set up a role with its must-have skills, minimum years, and how much skills, experience, impact and leadership should count. Screening starts as soon as CVs are uploaded. Lili scores each CV and recommends Interview, Maybe or Not a fit. Every candidate gets a page with strengths, gaps, points to verify and a short summary, with quotes from the CV.",
      },
      {
        heading: "From shortlist to outreach",
        body: "Lili writes up to five interview questions for each candidate, with what to listen for and a warning sign. It also drafts the interview invitation or the feedback email, which is sent from the company's own mailbox. By default, rejections wait for a person to approve them and invitations go out automatically; one setting makes every email wait. The shortlist can be filtered and exported to CSV, and the app estimates the recruiter time and cost saved.",
      },
      {
        heading: "The hackathon",
        body: "I entered the Agents at Work virtual hackathon as a solo participant and placed 3rd with this agent.",
      },
    ],
  },
  {
    slug: 'lm-reservations',
    title: "LM Reservations – Restaurant Booking for Hotels & Resorts",
    description: "Restaurant reservation system for hotels and resorts, built at LM Smart Solutions. Demo video is public; technical details are shared on request.",
    tagline: "A restaurant reservation system for hotels and resorts, built at LM Smart Solutions.",
    image: "https://img.youtube.com/vi/MUpSX5gP1y4/hqdefault.jpg",
    tech: ["System Design"],
    live: "https://youtu.be/MUpSX5gP1y4",
    liveLabel: "Watch Demo Video",
    video: "MUpSX5gP1y4",
    sourceStatus: 'private',
    privateNote: "This is a commercial product, so details are shared on request.",
    role: "LM Smart Solutions",
    company: "LM Smart Solutions",
    featured: true,
    highlights: [
      "Restaurant reservation system for hotels and resorts",
      "Built during my work at LM Smart Solutions",
    ],
    sections: [
      {
        heading: "What it is",
        body: "LM Reservations is a restaurant reservation system for hotels and resorts, built at LM Smart Solutions alongside the LM-MS monitoring platform.",
      },
      {
        heading: "More details",
        body: "It is a commercial product, so the demo video is the public view. Architecture and implementation details are shared on request.",
      },
    ],
  },
  {
    slug: 'heroes-of-egypt',
    title: "Heroes of Egypt – Open-World Game in Ramadan Cairo",
    description: "Heroes of Egypt is an open-world game about two university students, Zain and Nour, who spend Ramadan helping the people of Cairo. Across 13 missions you decorate an alley, race hot meals to people before sunset, drive an ambulance through the rain, fly an air ambulance over the Nile and spend a day in Luxor. You can speak or type to the characters in Egyptian Arabic, and they answer. The AI runs on the player's own PC. Built by a team of five at El Sewedy University of Technology for the AI Summit 2026 hackathon.",
    tagline: "An open-world game set in Cairo during Ramadan, where you win by helping people.",
    image: "/heroes-of-egypt/cover-khan-el-khalili.webp",
    tech: ["Unity 6", "C#", "AI", "Nile-Chat 4B", "Whisper", "Ollama", "Python", "Blender"],
    languages: ["C#", "Python"],
    github: "https://github.com/laila2005/Heroes-of-Egypt",
    sourceStatus: 'public',
    liveNote: "The game runs on Windows 10 and 11, in Egyptian Arabic. The public repository holds the code and documents only, without the scenes and art.",
    status: "9th Place",
    role: "Team leader, full-stack developer and 3D artist, team Wanted Fel Kheir (five students), AI Summit 2026 hackathon",
    featured: true,
    codeOnly: true,
    trailer: {
      src: "/heroes-of-egypt/trailer.mp4",
      poster: "/heroes-of-egypt/trailer-poster.webp",
      captions: "/heroes-of-egypt/trailer.en.vtt",
      note: "Two-minute trailer, narrated in Egyptian Arabic with English subtitles.",
    },
    gallery: [
      { src: "/heroes-of-egypt/cover-khan-el-khalili.webp", alt: "Zain and Nour walk between spice and glass shops under coloured lanterns at night", caption: "Zain and Nour in Khan el-Khalili" },
      { src: "/heroes-of-egypt/talk-to-mido.webp", alt: "Zain talks to Mido; a chat box in Arabic shows Mido's words, ready questions and a box to type in", caption: "Talking to Mido in Egyptian Arabic" },
      { src: "/heroes-of-egypt/hara-ramadan-lights.webp", alt: "A big lantern and strings of lights hang over an alley at night", caption: "Decorate the Hara" },
      { src: "/heroes-of-egypt/lantern-workshop.webp", alt: "A craftsman stands behind his workbench under large Ramadan lanterns", caption: "The Lantern Workshop" },
      { src: "/heroes-of-egypt/metro-mission.webp", alt: "Zain waits on the platform of Sadat station while passengers leave a blue train", caption: "A Trust on the Metro" },
      { src: "/heroes-of-egypt/ambulance-rain-downtown.webp", alt: "An ambulance drives through a rainy Downtown Cairo street", caption: "Ambulance Shift" },
      { src: "/heroes-of-egypt/ambulance-first-aid.webp", alt: "Zain with two women on a rainy Downtown pavement, with a first-aid tip in Arabic on screen", caption: "First-aid tips during the Ambulance Shift" },
      { src: "/heroes-of-egypt/air-ambulance-nile.webp", alt: "A white and red ambulance helicopter flies over the Nile and a bridge", caption: "Air Ambulance" },
      { src: "/heroes-of-egypt/suhoor-jet-car-nile.webp", alt: "A red car speeds across the Nile at night in front of lit towers", caption: "Suhoor on the Nile" },
      { src: "/heroes-of-egypt/family-iftar.webp", alt: "A family sits around the Iftar table", caption: "The Family Iftar" },
      { src: "/heroes-of-egypt/sutech-campus.webp", alt: "Students walk in front of the SUTech building, with palm trees and banners", caption: "The SUTech campus" },
      { src: "/heroes-of-egypt/luxor-balloons.webp", alt: "Hot-air balloons rise over green fields at sunrise", caption: "Balloons over Luxor" },
      { src: "/heroes-of-egypt/luxor-tomb.webp", alt: "A walkway leads through a tomb with carved walls and a starry ceiling", caption: "Inside a tomb in Luxor" },
      { src: "/heroes-of-egypt/karnak-night.webp", alt: "Huge temple columns lit from below at night", caption: "Karnak at night" },
    ],
    highlights: [
      "13 story missions, set in Cairo and Luxor",
      "Speech and typed chat in Egyptian Arabic, with both AI models running offline on the player's PC",
      "1,655 voice clips in Egyptian Arabic",
      "About 68,000 lines of C#, including about 22,000 for our building and testing tools",
      "Street layouts for Downtown and Islamic Cairo built from OpenStreetMap data",
      "Two players, on a split screen or over a local network",
      "A rule-based test player that plays missions by itself to find bugs",
    ],
    sections: [
      {
        heading: "The idea",
        body: "Many open-world games are set in foreign cities and reward crime. We wanted the opposite: a game set at home, where the way to win is to help someone. The player never steals or fights. A reputation score goes up when you help people and down when you drive recklessly.",
      },
      {
        heading: "What you do",
        body: "The story starts on the first day at the SUTech campus. From there you ride the metro between Sadat and Attaba to deliver something entrusted to you, hang Ramadan decorations with the neighbourhood kids, make a lantern by hand, and deliver hot meals before the sunset call to prayer. You follow a pickpocket through Khan el-Khalili so the police can make the arrest, take patients to hospital in the rain with first-aid steps along the way, reach a broken-down microbus in a sandstorm, and bring suhoor to the sailing boats on the Nile. On Eid eve you search Cairo for a lost little boy, and the last mission is a day in Luxor. You travel on foot and by metro, car, ambulance, helicopter, hot-air balloon and a car that drives on the Nile.",
      },
      {
        heading: "Talking to the characters",
        body: "Hold a key and speak Egyptian Arabic, or type. Whisper turns speech into text on the PC, and you can correct the text before you send it. The game first looks for an answer the team wrote. When nothing written fits, Nile-Chat, a 4-billion-parameter Arabic language model, writes a new reply in character, which takes a few seconds. Both are ready-made models that run on the player's own computer, so conversations stay there and work without internet once installed. If the model is missing or slow, the written answers take over.",
      },
      {
        heading: "Building Cairo",
        body: "Street layouts for Downtown and Islamic Cairo, an area of about 3 by 1.8 km, and the outline of the Nile come from OpenStreetMap data. Landmarks include Al-Moez Street, Khan el-Khalili, Bab Zuweila, Al-Azhar Mosque and Tahrir Square. The city is stylised, not an exact copy. An in-game clock works out Cairo's prayer times from the sun's position, so the Iftar cannon fires at sunset.",
      },
      {
        heading: "Built with",
        body: "Unity 6 (URP) and C#, with Netcode for GameObjects for two players. Python and Blender for building the city and its models. Ollama runs Nile-Chat 4B, and Whisper handles speech.",
      },
      {
        heading: "The team",
        body: "Wanted Fel Kheir is a team of five students at El Sewedy University of Technology. Laila Mohamed: team leader, full-stack developer and 3D artist. Judy Adham: AI and dialogue systems. Mariam Shebl: game and level design. Mostafa Fathy and Rahma Mohamed: testing.",
      },
      {
        heading: "Credits",
        body: "Map data © OpenStreetMap contributors (ODbL). Nile-Chat-4B by MBZUAI France Lab, built on Google's Gemma 3. Trailer narration made with VoiceTut-TTS. Some 3D models and sounds are third-party (Sketchfab, Poly Haven, Quaternius, Pixabay) and are credited in the game.",
      },
    ],
  },
  {
    slug: 'flamelens',
    title: "FlameLens – NASA Fire-Evidence Dashboard",
    description: "Web dashboard that tells a habitat engineer whether a cabin atmosphere has been backed by NASA's microgravity fire experiments. It compares a design against 2,003 real runs from 18 NASA PSI flight investigations. Built with team AstroSpark for the 2026 NASA Space Apps Challenge.",
    tagline: "Checks a cabin atmosphere against NASA's microgravity fire experiments, and says plainly when there is no evidence.",
    image: "/flamelens-banner.webp",
    imagePosition: "center 40%",
    imageFit: 'contain',
    imageBg: '#0b0d1a',
    tech: ["Python", "FastAPI", "JavaScript", "AI", "Google Gemini AI", "Pydantic", "Vercel"],
    languages: ["Python", "JavaScript"],
    live: "https://flamelens-steel.vercel.app/",
    liveLabel: "Open FlameLens",
    links: [
      { label: "Watch Demo Video", url: "https://youtu.be/FxSWxqPT-EI" },
      { label: "Space Apps Team Page", url: "https://www.spaceappschallenge.org/2026/find-a-team/astrospark2/?tab=project" },
    ],
    role: "Team AstroSpark, NASA Space Apps Challenge 2026",
    featured: true,
    highlights: [
      "Compares a cabin design with 2,003 runs from 18 NASA PSI flight investigations, with presets for ISS cabin, spacesuit, pressurized rover, Moon base and Mars habitat",
      "Marks each condition Supported, Weak or No evidence, citing the matching run IDs (only runs with the same material count)",
      "Evidence strength score from 0 to 100 with its four parts visible; explicitly not a safety rating",
      "Suggests the next experiment and plans a campaign: which 3 extra tests would cover the most designs",
      "\"Ask the NASA reports\" answers from 1,899 passages of 20 NASA documents; a claim is kept only if its quote appears word for word on the cited page",
      "95 automated tests (pytest) and a 137-check script against the live site",
    ],
    gallery: [
      { src: "/flamelens-banner.webp", alt: "FlameLens banner: Every crew deserves to come home. What NASA's fire experiments really show, every result cited. In memory of the Apollo 1 crew. Team AstroSpark.", caption: "FlameLens, NASA Space Apps 2026 · Flame in Freefall" },
      { src: "/flamelens-cover.webp", alt: "Team AstroSpark in front of the NASA Space Apps Cairo sponsor wall", caption: "Team AstroSpark at NASA Space Apps Cairo" },
      { src: "/nasa-space-apps-team-selfie.webp", alt: "Team AstroSpark selfie in front of the NASA Space Apps Cairo banner", caption: "Team selfie at the event" },
      { src: "/nasa-space-apps-opening-ceremony.webp", alt: "Stage screen reading Welcome to NASA Space Apps Cairo", caption: "Opening ceremony, Saturday" },
      { src: "/nasa-space-apps-2026-certificate.webp", alt: "Galactic Problem Solver certificate from the 2026 NASA Space Apps Challenge", caption: "Certificate of participation, 14–15 November 2026" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Future Moon bases and pressurized rovers are expected to use 30% oxygen or more at about 10.2 psi, which makes materials burn more easily. In 1967 the Apollo 1 crew died in a ground test in a pure-oxygen cabin full of flammable materials. NASA has studied fire on the International Space Station for years and the results are public in its Physical Sciences Informatics (PSI) repository, but they are spread over many tables and reports that are hard to compare.",
      },
      {
        heading: "What it does",
        body: "You enter the cabin air (oxygen %, pressure, airflow, material, gravity) or pick a preset. FlameLens compares it with the 2,003 runs and returns an evidence case, an evidence strength score, the closest NASA evidence and exactly what differs when nothing matches, and the next experiment to run. It also offers tested options with less oxygen, seven science lenses, a mission journey, and a printable design review brief. Every number links to its PSI run, data table and DOI.",
      },
      {
        heading: "Honest about gaps",
        body: "\"No evidence\" is a valid answer. The rover preset shows it: its oxygen and pressure were only tested with gas flames and fuel droplets, never with a solid material. When nothing matches, FlameLens shows the closest real runs and cited NASA tests outside PSI, such as Saffire spacecraft fires and lunar-gravity drop tests, without counting them. Every PSI run is in microgravity, so it says so and does not stretch the data to Moon or Mars gravity. It never gives a safety verdict.",
      },
      {
        heading: "AI, with a citation verifier",
        body: "Decisions use no AI, and the app still works with the AI off. An open model (qwen2.5:7b-instruct) writes the plain-language explanation and Google Gemini 2.5 Flash powers \"Ask the NASA reports\", both behind a citation verifier that removes any claim whose run, number or quote is not in the NASA source. AI coding assistants (Claude, Gemini) helped write code and docs.",
      },
      {
        heading: "Built with",
        body: "FastAPI and Pydantic backend with Python data scripts; plain JavaScript frontend with custom SVG charts, light and dark themes, readable at phone width; hosted on Vercel. Data: NASA PSI experiment tables (CC0), the NASA Technical Reports Server and NASA Spinoff. The demo video was made with Python scripts, ffmpeg and Whisper for subtitle timing.",
      },
      {
        heading: "Impact",
        body: "Engineers get a defensible answer in minutes instead of days of searching, with the gaps in plain view. Researchers and students get one comparable table of 2,003 runs, 43 measured flame-spread rates and links to 27 NASA papers, all downloadable. The same research on Earth supports smoke detectors that tell smoke from dust, and firefighter clothing and breathing equipment.",
      },
    ],
  },
  {
    slug: 'zagel',
    title: "Zagel – Enterprise Real-Time Messaging",
    description: "A hybrid communications platform: instant multi-device messaging, plus peer-to-peer WebRTC video calls carrying 1080p screen sharing and live connection telemetry. Runs as a web app and as a native Android build from one codebase.",
    tagline: "Instant multi-device messaging and 1080p peer-to-peer video calls in one platform.",
    role: "Lead Systems & Full-Stack Architect",
    image: "/chat-ui-cover.webp",
    apk: "/zagel-app.apk",
    // Versions are fine to state here: this is a public web app, unlike the
    // LM-MS case study where an exact stack version is recon information.
    tech: ["Next.js 16", "React 19", "FastAPI", "WebSockets", "WebRTC", "Capacitor 8"],
    languages: ["TypeScript", "Python"],
    github: "https://github.com/laila2005/messaging-system",
    sourceStatus: 'public',
    live: "https://zagel-orpin.vercel.app/",
    // The deployment is still in development. Saying so up front is the whole
    // point: a visitor who clicks expecting a finished product and finds a
    // work in progress trusts the rest of the page less, whereas one who was
    // told first reads the same thing as progress.
    liveLabel: "Open the preview",
    liveNote: "The web app is still in development — the preview is usable but not feature-complete.",
    status: "In development",
    caseStudy: "/writing/zagel-websocket-architecture",
    highlights: [
      "One account, many live sessions — messages, read receipts, and reactions echo to every connected device",
      "Peer-to-peer WebRTC calls with 1080p 30fps screen sharing, swapped in without dropping the call",
      "ICE restart renegotiation so a call survives a WiFi-to-mobile-network handover",
      "Live call telemetry on screen: round-trip time, packet loss, and video bitrate",
      "Sub-50ms p95 send-to-echo in a load test of 1,000 messages across 100 concurrent sessions (my own test; the script is not in the repo)",
    ],
    gallery: [
      {
        src: "/zagel-01-signin.webp",
        alt: "Zagel sign-in screen: a dark glassmorphic card with username and password fields under the tagline “Enterprise-grade encrypted messaging”.",
        caption: "The public entry point, captured from the live deployment — dark glassmorphic UI throughout.",
      },
      { src: "/chat-ui-cover.webp", alt: "Zagel chat interface" },
      // TODO(laila): everything past sign-in needs an account, so these three have
      // to come from you. They are the ones that actually prove the hard parts:
      //   1. Desktop and phone side by side on the same chat, with the
      //      end-to-end-encrypted badge visible — proves multi-device sync.
      //   2. A live call with the picture-in-picture window, a 1080p screen share,
      //      and the telemetry overlay (RTT / loss / bitrate) legible.
      //   3. The image lightbox open over the dark UI.
      // Add each to public/ as WebP plus its size in src/data/image-dimensions.json.
    ],
    sections: [
      {
        heading: "The challenge",
        body: "Communication tools tend to be good at one thing. Chat apps give you instant messaging but treat a second device as an afterthought and have little to offer for presenting. Conference suites do high-definition video and screen sharing, but are heavy and awkward for quick messages. Zagel is an attempt at one platform that does both properly: chat that keeps every one of your devices in step, and calls good enough to present from.",
      },
      {
        heading: "The multi-device sync engine",
        body: "Treating a user as one connection is what breaks multi-device chat. The FastAPI backend instead keeps a connection manager that maps each user to a set of live sockets, so one account can hold several sessions at once. A message, a read receipt, or a reaction fans out to every socket in that set, which is what lets you read on your phone and reply from the desktop without either session dropping or falling behind.",
      },
      {
        heading: "Planned: encrypting on the client, not the server",
        body: "Status: this is the design for direct messages, and the public repository does not contain this encryption code yet, so treat it as work in progress. The design: messages are encrypted in the browser with the Web Crypto API before they touch a WebSocket or a REST endpoint: AES-256-GCM, under a conversation key derived with PBKDF2. The point of doing it client-side is that the server stores and relays ciphertext it cannot read, so the trust question stops being \"do you trust the operator\" — and the chat shows an explicit encrypted indicator so that guarantee is visible rather than a footnote.",
      },
      {
        heading: "Calls, screen sharing, and surviving the network",
        body: "Calls are peer-to-peer WebRTC, so audio and video flow directly between participants instead of through the server. Screen sharing captures at 1080p 30fps and is swapped into the existing connection by replacing the outgoing video track, which means starting or stopping a share does not tear down the call. Networks are the hard part: a handover from WiFi to mobile data triggers an ICE restart to renegotiate the path rather than dropping the call, and hanging up sends explicit signalling so the camera and microphone are actually released rather than left holding the hardware.",
      },
      {
        heading: "Showing the connection, not hiding it",
        body: "A call overlay reports round-trip time, packet loss percentage, and video bitrate live while you talk. It is a small feature with an outsized effect: when a call degrades, the usual experience is not knowing whether the problem is you, them, or the app. Surfacing the numbers turns that into something a user can actually act on.",
      },
      {
        heading: "One codebase, web and native",
        body: "The frontend is Next.js 16 with React 19, deployed as a web app and packaged as a native Android build with Capacitor 8 — which needs real hardware permissions for audio recording, camera, and audio-mode changes to make calls work on a phone. Mobile got specific attention rather than a shrunken desktop layout: dynamic viewport-height handling so the composer is not hidden behind mobile browser chrome, message bubbles bounded so long text stays readable, deliberate tap-target sizing, and a full-screen image lightbox with a direct download.",
      },
      {
        heading: "What the latency figure actually measures",
        body: "The sub-50ms number is a p95 over 1,000 messages, measured end to end rather than at a convenient internal boundary: from the moment Send is pressed on one client, over the WebSocket, through the server's in-memory socket dispatch, to arrival and render on the receiving client. It was taken under 100 concurrent sessions holding ping/pong keep-alives, not against a single idle connection. Isolating the server's own routing puts it at roughly 3.8–6.2ms on average with a p99 under 12ms, which is the useful part of the breakdown: the bulk of the round trip is network and client work, so that is where any further improvement has to come from.",
      },
    ],
    featured: true
  },
  {
    slug: 'riselist',
    title: "RiseList – AI Voice-First Productivity",
    description: "An AI-powered, voice-first productivity engine. Integrated Google Gemini AI to autonomously extract prioritized task lists from voice notes and generate 'Magic Breakdowns' for massive tasks. Features a Zen Mode focus environment, Daily Journaling, offline voice queueing, a robust paywall system, and premium fluid animations.",
    tagline: "Speak a raw, rambling thought and get back a structured, prioritised, scheduled day.",
    image: "/riselist_logo.webp",
    apk: "/RiseList.apk",
    tech: ["Flutter", "Dart", "Riverpod", "Firebase Auth", "Firestore", "Google Gemini AI", "Val Town"],
    languages: ["Dart"],
    github: "#",
    live: "https://rise-list.vercel.app",
    note: "Source private — APK available on request.",
    sourceStatus: 'private',
    privateNote: "Source private — APK available on request.",
    highlights: [
      "Google Gemini AI autonomously extracts prioritized task lists from voice notes",
      "'Magic Breakdowns' decompose massive tasks automatically",
      "Bilingual voice capture — English, Arabic, or a mix, detected automatically",
      "Zen Mode focus environment, Daily Journaling, and offline voice queueing",
      "Robust paywall system with premium fluid animations",
    ],
    // The gallery walks the actual pipeline in order: speak, parse, confirm,
    // then live in the plan. These same shots cover the Play Store listing's
    // screenshot requirement (docs/PLAY_STORE_LISTING.md in the app repo).
    gallery: [
      {
        src: "/riselist-00-splash.webp",
        alt: "RiseList splash screen: the app icon over a purple-to-coral gradient, the name RiseList, the line “Rise. Speak. Done.”, and three checked steps — Wake up, Speak your day, Get it done.",
        caption: "The whole product in three steps, stated on launch: wake up, speak your day, get it done.",
      },
      {
        src: "/riselist-01-listening.webp",
        alt: "RiseList capture screen: a live audio waveform above a 00:06 / 08:00 timer, with the prompt “Listening… speak in English, Arabic, or both.”",
        caption: "Capture. The waveform confirms the app is listening, and the language is detected rather than chosen.",
      },
      {
        src: "/riselist-02-processing.webp",
        alt: "RiseList processing screen reading “Turning your words into a plan… Transcribing, sorting, scheduling and prioritizing.”",
        caption: "The transcript goes to the Gemini proxy, which must answer in a fixed JSON schema.",
      },
      {
        src: "/riselist-03-confirm.webp",
        alt: "RiseList confirmation screen listing four extracted tasks, each with a priority, a category, and a scheduled time, above an “Add 4 tasks” button.",
        caption: "Structured output, reviewable before it is committed — priority, category, and time per task.",
      },
      {
        src: "/riselist-04-today.webp",
        alt: "RiseList home screen showing four scheduled tasks for today with category tags and times, and a 0/4 completion ring.",
        caption: "The day as a plan. Task titles mix Arabic and English exactly as they were spoken.",
      },
      {
        src: "/riselist-05-progress.webp",
        alt: "RiseList home screen with one task completed, a 1/4 ring, a streak counter showing 1, and the finished task struck through under a Completed heading.",
        caption: "Completing a task advances the streak, which is calculated server-side in a transaction.",
      },
      {
        src: "/riselist-06-calendar.webp",
        alt: "RiseList calendar view with a horizontal week strip and the selected day's scheduled tasks listed beneath it.",
        caption: "Scheduled times are real calendar entries, not just labels.",
      },
      {
        src: "/riselist-07-stats.webp",
        alt: "RiseList progress screen showing day streak, best streak, completed count, a bar chart for the week, and completion split by category.",
        caption: "Progress view: streaks, weekly completion, and a per-category breakdown.",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        body: "Traditional task management apps require high-friction manual data entry, and that friction is what disrupts flow. The goal was an intelligent engine that could capture raw, rambling thoughts and autonomously organise them into a structured, prioritised, and scheduled day.",
      },
      {
        heading: "The voice-to-structured-data pipeline",
        body: "RiseList is a cross-platform mobile application engineered in Flutter and Dart, with Riverpod handling reactive, scalable state management. It ships on Android with iOS to follow. The core innovation is the voice-to-structured-data pipeline: I integrated on-device speech-to-text to capture live audio transcripts, with visual waveform feedback so the app is visibly listening while you talk. Capture is bilingual — English, Arabic, or the two mixed in one sentence, with the language detected automatically rather than selected from a menu.",
      },
      {
        heading: "Keeping the Gemini keys out of the client bundle",
        body: "An API key shipped inside a mobile bundle is an API key shipped to everyone who installs the app, so rather than call the model from the client I engineered a secure proxy architecture. The app sends the raw transcript to a lightweight Val Town HTTP endpoint, which is where the Google Gemini API keys are held. That endpoint enforces strict JSON schemas, forcing the LLM to return fully structured objects — Tasks, Priorities, Categories, and Scheduled Times — instead of prose that would then need parsing on the device.",
      },
      {
        heading: "Sync, streaks, and offline persistence",
        body: "Firebase Firestore backs the app, which is what enables real-time synchronisation across devices and offline persistence when there is no network. Daily user streaks run through a robust Firestore transaction system so the count is calculated securely on the server side rather than trusted from the client.",
      },
      {
        heading: "Motivation, briefings, and the UI",
        body: "On top of the capture loop I implemented a gamified motivation system and a daily morning briefing delivered through timezone-aware local notifications, so the briefing arrives in the user's morning rather than the server's. The whole thing is wrapped in a premium, heavily animated UI powered by flutter_animate.",
      },
      {
        heading: "Around the capture loop",
        body: "The app also carries a Zen Mode focus environment, Daily Journaling, offline voice queueing, 'Magic Breakdowns' that decompose massive tasks automatically, and a robust paywall system.",
      },
      {
        heading: "Seeing it work",
        body: "The repository is private, so the gallery above is the proof: the same run captured end to end, from the waveform while it listens through to the scheduled day it produces. Two details worth noticing — the task titles keep whatever mix of Arabic and English was actually spoken, and every extracted task is shown for review before anything is written.",
      },
    ],
    featured: true
  },
  {
    slug: 'inqaz',
    title: "Inqaz-app – Egypt Emergency AI Response System",
    description: "An end-to-end highway emergency response platform: computer vision detects accidents and disasters from camera footage, scores severity and plans an emergency response. It is a prototype: dispatch is simulated, nothing contacts a real service. A Flutter mobile edge client, a FastAPI Python backend, a dual ResNet-34 detection stack, and a React command centre dashboard.",
    tagline: "A prototype that detects a severe highway accident from camera footage, scores its severity and plans a response. Dispatch is simulated.",
    role: "Architected the end-to-end platform — mobile edge client, backend, detection models, and command centre",
    image: "/inqaz-cover.webp",
    tech: ["Flutter", "FastAPI", "Python", "ResNet-34", "timm", "OpenCV", "WebSockets", "React.js", "Computer Vision"],
    languages: ["Python"],
    github: "https://github.com/laila2005/Inqaz",
    sourceStatus: 'public',
    status: "In development",
    highlights: [
      "End-to-end architecture: Flutter mobile edge client, FastAPI Python backend, real-time React command centre dashboard",
      "Classifies highway collisions, disasters and injury posture from camera images",
      "Two ResNet-34 models: InqazSceneNet classifies scenes, InqazPoseNet reads injury severity from posture",
      "Validation accuracy of about 92% (scene) and 88% (posture) is reported in my own docs and commit messages; the evaluation output is not committed, so treat the figures as unverified",
      "Test-time augmentation averages the softmax scores of five augmented views of each incoming image",
      "Deterministic severity mapping blends scene classification with OpenCV motion heuristics into SEVERE, MEDIUM, and MILD tiers",
      "Incidents stream over WebSockets to a telemetry grid and an interactive map, with markers colour-coded by tier",
      "Dispatch is a simulation: past a severity threshold the system logs and stores a response plan and contacts no real service. The mobile TFLite models and BLE mesh are placeholders and simulations in this repo",
    ],
    gallery: [
      { src: "/inqaz-cover.webp", alt: "Inqaz-app cover image" },
      // TODO(laila): add screenshots here. Shape:
      // { src: "/inqaz-detection.webp", alt: "A detection result on camera footage", caption: "Optional one-line caption" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: "Emergency response times are delayed by manual reporting. Somebody has to notice the crash, decide to call, describe the situation, and communicate where it happened — four steps before help starts moving. Inqaz explores removing that chain: analyse camera footage, detect severe accidents, and plan a dispatch. Today that last step is a simulation, not a connection to emergency services. This is the original project and the one still under active development; a deliberately scoped-down crash-versus-normal classifier, built separately as coursework along the way, is documented elsewhere in this portfolio.",
      },
      {
        heading: "End-to-end architecture",
        body: "I architected the whole path rather than a model in isolation: a Flutter mobile application acting as the edge client that captures the feed, a FastAPI Python backend running detection and triage, and a React command centre dashboard that shows incidents to a dispatcher. The on-device models are placeholder files and the BLE mesh relay is simulated.",
      },
      {
        heading: "The detection models",
        body: "The core AI is a dual-model system — two custom models built on the ResNet-34 architecture via the timm library, each fine-tuned for a different emergency classification job. InqazSceneNet handles Driver Mode: fine-tuned on the AIDER dataset to classify environmental disasters and highway collisions, it reports about 92% validation accuracy. InqazPoseNet handles Bystander Mode: a ResNet-34 backbone plus a custom PoseMLP keypoint classifier that analyses human silhouettes to judge injury severity from posture — whether a person is lying down or upright — reporting about 88% validation accuracy. The posture model was trained on synthetic keypoints for part of its pipeline. Both figures come from my own notes, are on a validation split of a curated dataset, and the evaluation output is not committed to the repo, so they are unverified. Held-out test numbers are the next thing to measure and publish.",
      },
      {
        heading: "Test-time augmentation",
        body: "A single uploaded photo gives the model one look at the scene, which is the worst case for precision. Each incoming image is therefore run through five augmented views and the softmax scores averaged, which raises precision on single-photo uploads without costing enough time to matter for a live feed.",
      },
      {
        heading: "Severity scoring and live telemetry",
        body: "A bare confidence score is not something a human dispatcher can act on, so the classifier output feeds a deterministic severity mapping system that blends the ResNet-34 scene classifications with OpenCV-based motion severity heuristics. Results stream over WebSockets to the React dashboard: a telemetry grid, and an interactive map where each incident appears as a marker colour-coded by severity tier — SEVERE, MEDIUM, or MILD.",
      },
      {
        heading: "Triage and GPS dispatch",
        body: "The engine takes camera images, calculates a severity score from the scene classification and the motion heuristics together, and when the score passes a threshold builds a dispatch plan, including a nearest-hospital pick from four hard-coded hospitals. Dispatch runs in simulation mode: it prints, logs and stores the plan and contacts no real service, and the speed-drop term in the motion score is a mocked stand-in.",
      },
    ],
    featured: false
  },

  {
    slug: 'petpluse',
    title: "PetPluse",
    description: "A multi-sided pet-care marketplace for the Egyptian market spanning six service verticals — vet consultations, training, adoption, mating matches, subscription boxes, and pet hosting. Includes Leaflet-based location search, an AI chatbot (VetAI), and an admin dashboard with some Arabic text, alongside business modeling with MRR projections and a pitch deck.",
    tagline: "A location-aware marketplace for finding nearby, verified veterinarians and trainers.",
    // A screenshot of the running product makes a better card than a logo.
    image: "/petpulse-01-hero.webp",
    tech: ["React.js", "Node.js", "Express", "Supabase", "Leaflet"],
    languages: ["JavaScript"],
    github: "https://github.com/laila2005/PetPulse",
    sourceStatus: 'public',
    // The previous deployment (petpluse-pi) now 404s; this is the live one.
    live: "https://www.petpluse.com/",
    highlights: [
      "Unified digital ecosystem covering every stage of pet ownership",
      "Booking, adoption, hosting, training, and community flows in one marketplace (payments are mocked, not live)",
      "Nearest-first vendor sorting from client-side Haversine distance",
    ],
    gallery: [
      {
        src: "/petpulse-01-hero.webp",
        alt: "PetPluse landing page: the header nav, the headline “Your Pet Care Companion in One Place”, and a photograph of an owner with a golden retriever.",
        caption: "The marketplace entry point — one place for services, adoption, and community.",
      },
      {
        src: "/petpulse-02-services.webp",
        alt: "PetPluse services grid with five cards: Vet Booking, Trainers, Adoption, Pet Hosting, and Community Support, each with its own call to action.",
        caption: "Five distinct service flows, each with its own booking and vendor model behind it.",
      },
      {
        src: "/petpulse-03-adoption.webp",
        alt: "PetPluse adoption section showing pet cards for Milo and Luna with age and temperament, beside an online veterinary surgeon panel offering a quick chat.",
        caption: "Adoption listings alongside direct access to a verified vet — the two sides of the marketplace.",
      },
      {
        src: "/petpulse-04-features.webp",
        alt: "PetPluse trust section: cards for Verified Pros, Easy Booking, Safe Adoption, and Active Community, next to a checklist covering direct communication, insured bookings, and digital health records.",
        caption: "The trust section of the landing page: verified professionals, booking, safe adoption and community.",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        body: "PetPluse exists because pet care services are fragmented, which makes it difficult for owners to find nearby, verified veterinarians and trainers. What that actually requires is a robust, location-aware marketplace capable of handling complex booking workflows and vendor management.",
      },
      {
        heading: "Backend, data integrity, and the frontend",
        body: "PetPluse is a comprehensive full-stack ecosystem built on Node.js (Express) and Supabase. The choice of Supabase is deliberate: bookings, user roles, and vendor profiles all need strict data integrity, and that is what a constrained relational schema gives you. The frontend is a highly responsive React.js single-page application.",
      },
      {
        heading: "The geo-centered architecture",
        body: "The defining technical feature is the geo-centered architecture. I integrated Leaflet maps for visual location tracking and engineered a nearest-first sorting algorithm using client-side Haversine distance calculations. That lets the platform instantly calculate the exact spherical distance between the user's coordinates and hundreds of vendors, rendering the closest available services in real time without overwhelming the backend server.",
      },
      {
        heading: "What it cannot do yet",
        body: "Payments are mocked: the Paymob checkout returns a placeholder token and the subscription-box checkout is switched off, so nothing here takes real money. The Arabic localisation is partial, and the app still connects to the database with an owner-level role instead of the least-privilege one I created. This describes the code as it is, not a launch.",
      },
      {
        heading: "Read this one in the browser instead",
        body: "The live deployment is the best evidence for this project, and the gallery is captured from it.",
      },
    ],
    featured: false
  },
  {
    slug: 'crash-detection',
    title: "Crash Detection and Classification Model",
    description: "A deep learning pipeline for automated emergency triage. I trained both a custom CNN and a MobileNetV2 on a balanced dataset of 3,000 real-world traffic scenes to classify \"Crash\" against \"Normal\", integrated Grad-CAM to pinpoint vehicular structural damage, and built a Streamlit dashboard around the model. The dashboard's dispatch screen is display-only: there is no GPS or dispatch code.",
    tagline: "A deep learning pipeline for automated emergency triage, with Grad-CAM explainability and a Streamlit deployment.",
    role: "Model training, explainability integration, and full-stack web deployment",
    image: "/crash-detection-cover-v2.webp",
    tech: ["Python", "TensorFlow", "Keras", "CNN", "MobileNetV2", "Transfer Learning", "Grad-CAM", "Streamlit"],
    languages: ["Python"],
    github: "https://github.com/laila2005/Emergency-Rescue-Model",
    sourceStatus: 'public',
    highlights: [
      "Custom CNN trained from scratch as a baseline, then MobileNetV2 fine-tuned with transfer learning",
      "Balanced dataset of 3,000 real-world traffic scenes, classified \"Crash\" against \"Normal\"",
      "On a 452-image test set (single run, threshold 0.5), MobileNetV2 reaches 0.68 accuracy and macro-F1 against 0.63 for the scratch CNN. The frame-level split likely inflates both, so read them as a baseline, not a ceiling",
      "Grad-CAM heatmaps show where the network detected structural damage, so a life-critical prediction can be reviewed rather than taken on trust",
      "Data pipeline with automated ingestion, 224×224 resizing, rotation, flip and zoom augmentation, and normalisation into the -1 to 1 range MobileNetV2 expects",
      "Streamlit app taking one uploaded image or one camera snapshot at a time, showing confidence metrics and the Grad-CAM output. The \"analysing\" steps are timed delays, not extra processing",
    ],
    gallery: [
      { src: "/crash-detection-cover-v2.webp", alt: "Crash detection model cover image" },
      // TODO(laila): add screenshots here — a Grad-CAM heatmap next to its input
      // image would carry this page on its own. Shape:
      // { src: "/crash-gradcam.webp", alt: "Grad-CAM heatmap over a damaged vehicle", caption: "Optional one-line caption" },
    ],
    sections: [
      {
        heading: "The models",
        body: "I engineered a custom CNN from scratch first, to establish a performance baseline before reaching for anything pre-trained — without that number, a transfer-learning result has nothing to be measured against. The second model applies transfer learning through MobileNetV2 with a custom classification head, using Global Average Pooling rather than a flatten layer so spatial feature extraction is not squeezed through a flattening bottleneck.",
      },
      {
        heading: "The data pipeline",
        body: "The training set is 3,000 real-world traffic scenes, balanced between Crash and Normal. Ingestion is automatic; every scene is resized to 224×224 and augmented with rotations, flips, and zooms for robustness against real-world variation; pixel values are normalised into the -1 to 1 range MobileNetV2 expects.",
      },
      {
        heading: "How the split was made, and what it costs the score",
        body: "The raw dataset is extracted frames rather than isolated incidents, and I executed the train/test split at frame level. That means near-duplicate frames of the same physical incident inevitably land on both sides of the divide, so the model has already seen something very close to parts of its own test set. The 68% F1 below is therefore somewhat inflated against what a strict incident-level split would produce. I state it because it changes how the number should be read, and I treat it as an honest baseline rather than a ceiling: the correction for the next iteration is to split at incident level — group every frame belonging to one physical incident, then assign whole incidents to train or test — which will lower the headline figure and make it worth more.",
      },
      {
        heading: "Explainability",
        body: "I applied Grad-CAM (Gradient-weighted Class Activation Mapping) to generate thermal heatmaps over the input, visualising where the network detected structural damage. The point is confirming that the prediction is driven by physical crash indicators rather than background artifacts — a model that has quietly learned a background cue instead of the damage itself still scores well and still fails in service. On a life-critical decision that bridge between the network output and human oversight is the difference between a prediction that can be reviewed and one that can only be trusted.",
      },
      {
        heading: "Results",
        body: "On the 452-image test set, from one training run with no cross-validation, the fine-tuned MobileNetV2 reached 0.68 accuracy and 0.68 macro-F1 (crash class: precision 0.68, recall 0.69), against 0.63 accuracy for the scratch CNN. Read with the frame-level split above attached to it: the figure is somewhat inflated against a strict incident-level split, and an incident-level rerun is the first correction I would make. F1 rather than accuracy is the honest metric here: real-world traffic data is heavily imbalanced, so a high global accuracy could flatter a model that defaults to predicting \"no crash\". F1 evaluates the thing that actually matters, which is whether the model catches the crash events that require an ambulance.",
      },
      {
        heading: "Deployment",
        body: "The inference engine is a Streamlit app with a dark-mode command-centre UI. It takes one uploaded image or one camera snapshot at a time and shows the confidence metrics and the Grad-CAM output alongside the input. After the assessment, the dashboard shows an on-screen dispatch panel (alert to 122 and 123) as a visual illustration only: the repo has no GPS or dispatch code, and the progress steps are timed delays. The public demo link sits behind a Streamlit sign-in, so I have not verified that visitors can open it.",
      },
      {
        heading: "Why this project exists",
        body: "Inqaz came first, and it is the more ambitious system: camera footage, two detection models, severity scoring, and a simulated dispatch plan. It was too complex to land in one go, so I cut the same problem down to the one question I could answer end to end — is this scene a crash or not — on a balanced 3,000-scene dataset with a held-out test set to check the answer against. That narrower scope is what made this version shippable and measurable: a single classification target, one metric that means something, and a deployment someone else could open and try. I submitted it as university coursework and it was marked highly. What came out of training and evaluating it fed back into Inqaz, which I am still developing. The two projects address the same problem at different scopes — Inqaz's own detection stack is the dual ResNet-34 system, InqazSceneNet and InqazPoseNet, described on its own page.",
      },
    ],
    featured: false
  },
  {
    slug: 'dishcraft',
    title: "DishCraft",
    description: "Full-stack culinary platform featuring comprehensive UI/UX design, secure JWT user authentication, and seamless database integration using Node.js.",
    tagline: "A full-stack culinary platform, from UI/UX through to the database.",
    image: "/dishcraft.webp",
    tech: ["React.js", "Node.js", "MongoDB", "Express", "JWT"],
    languages: ["JavaScript"],
    github: "https://github.com/laila2005/DishCraft/tree/combined-branch",
    sourceStatus: 'public',
    highlights: [
      "Full-stack culinary platform: React front end, Node/Express API, MongoDB",
      "JWT sign-in with bcrypt-hashed passwords and separate chef accounts",
      "Rule-based recipe suggestions (not machine learning)",
      "Team project with Yusuf Abu Egila and Madonna Medhat",
    ],
    gallery: [
      { src: "/dishcraft.webp", alt: "DishCraft cover image" },
      // TODO(laila): add screenshots here. Shape:
      // { src: "/dishcraft-recipe.webp", alt: "A recipe detail view", caption: "Optional one-line caption" },
    ],
    sections: [
      {
        heading: "What it is",
        body: "DishCraft is a full-stack culinary platform, featuring comprehensive UI/UX design.",
      },
      {
        heading: "Authentication",
        body: "User authentication is secured with JWT.",
      },
      {
        heading: "Data layer",
        body: "Recipes, users and chefs are stored in MongoDB through Mongoose behind an Express API; recipe data is seeded by scripts and enriched from the Spoonacular API.",
      },
      {
        heading: "What it cannot do yet",
        body: "Recipe suggestions come from a fixed rule set, not a trained model. There are no automated tests, no diet or allergy filtering, and no deployment pipeline. It was built as a university team project and has not been updated since July 2025.",
      },
    ],
    featured: false
  },
  {
    slug: 'techroad',
    title: "TechRoad",
    description: "A career-guidance platform that is still early: a landing page, sign-up and login screens, MongoDB schemas for tracks, skills and resources, and a Flask authentication module. The AI coach and roadmap generator are planned, not built. Team project; I led the backend.",
    tagline: "A career-guidance platform in early development: the data model and sign-in are done, the AI features are planned.",
    role: "Team Leader — backend development",
    image: "/techroad-logo.svg",
    tech: ["Flask", "Python", "Node.js", "MongoDB"],
    languages: ["Python"],
    github: "https://github.com/laila2005/Tech-Road",
    sourceStatus: 'public',
    highlights: [
      "MongoDB schemas for users, career tracks, skills, resources and achievements",
      "Flask authentication module with JWT and bcrypt",
      "Landing, sign-up and login pages",
      "Team of two contributors; I led the backend",
    ],
    gallery: [
      { src: "/techroad-logo.svg", alt: "TechRoad logo" },
      // TODO(laila): add screenshots here. Shape:
      // { src: "/techroad-map.webp", alt: "A generated career map", caption: "Optional one-line caption" },
    ],
    sections: [
      {
        heading: "What it is",
        body: "TechRoad is meant to map out a learning path for people entering tech. Today it has the data model, an authentication module and the front-end pages; the AI coach and roadmap generator are planned.",
      },
      {
        heading: "My part in it",
        body: "I led the backend: the MongoDB schemas and the Flask authentication module.",
      },
      {
        heading: "Still in progress",
        body: "Built: MongoDB schemas, a Flask auth module, and the landing, sign-up and login pages. Not built: the AI career coach, career discovery, roadmap generator and skill tracker are empty placeholders, the front end is not yet connected to the backend, and there are no tests. The last commit was in September 2025.",
      },
    ],
    featured: false,
    status: "In Progress"
  },
  {
    slug: 'maze-game',
    title: "3D Raycasting Maze Game",
    description: "Low-level graphics engine built in C using SDL2. Features a raycasting renderer with textured walls, WASD movement, grid-based collision, and stationary enemies. Built with my teammate Walid Mehelba as a project for ALX Africa.",
    tagline: "A low-level 3D graphics engine written in C with SDL2, built with a teammate at ALX Africa.",
    role: "Co-developer with Walid Mehelba, ALX Africa project",
    image: "/MazeGame.webp",
    tech: ["C", "SDL2", "Raycasting", "Algorithms", "Memory Management"],
    languages: ["C"],
    github: "https://github.com/walid-mehelba/The_Maze",
    sourceStatus: 'public',
    video: "tJU38sGLad0",
    highlights: [
      "Low-level graphics engine built in C using SDL2",
      "Raycasting renderer with textured walls, sky and floor (about 340 lines in raycasting.c)",
      "Grid-based wall collision and WASD movement with rotation",
      "Fixed enemies that damage the player on contact; health bar and game-over",
      "Built as a team project with Walid Mehelba for ALX Africa",
    ],
    // The demo video above already shows the running game, so there is no
    // separate gallery: a lone cover image only repeated the video's first frame.
    sections: [
      {
        heading: "What it is",
        body: "A low-level graphics engine built in C using SDL2, with raycasting doing the rendering.",
      },
      {
        heading: "What the engine handles",
        body: "Raycasting draws the 3D view from a 2D grid map; walls, sky and floor are textured; the player moves and turns with the keyboard and is blocked by walls; enemies stand at fixed points and hurt the player if it gets close.",
      },
      {
        heading: "What it cannot do yet",
        body: "The map is a fixed 8-by-6 grid rather than a generated maze, enemies do not move or chase, there is no win condition or level progression, and there are no automated tests.",
      },
      {
        heading: "The team",
        body: "I built this with my teammate Walid Mehelba as a project for ALX Africa.",
      },
    ],
    featured: false
  }
];

/**
 * Filter groups for the projects section.
 *
 * Filtering by raw tech tag produced ~39 pills across five rows — technically
 * complete, visually unusable. These groups collapse that into a handful of
 * meaningful lenses while still letting the Python/C/AI work be found, which was
 * the reason for widening the filter in the first place.
 *
 * `tech` entries are matched case-insensitively against each project's `tech`
 * array. Every project must match at least one group; the count shown on each
 * pill makes an empty group obvious immediately.
 */
export type ProjectCategory = {
  id: string;
  label: string;
  tech: string[];
};

export const categories: ProjectCategory[] = [
  {
    id: 'web',
    label: 'Web & Full-Stack',
    tech: [
      'React', 'React.js', 'Next.js', 'Node.js', 'Express', 'Express.js', 'Tailwind CSS',
      'REST API', 'JWT', 'MongoDB', 'PostgreSQL', 'Leaflet', 'Flask', 'Redux',
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile & Cross-Platform',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Capacitor', 'Electron'],
  },
  {
    id: 'ai',
    label: 'AI & Computer Vision',
    tech: [
      'Google Gemini AI', 'Gemini AI', 'TensorFlow', 'Keras', 'CNN', 'MobileNetV2',
      'Grad-CAM', 'Deep Learning', 'Transfer Learning', 'Computer Vision', 'AI', 'Streamlit',
    ],
  },
  {
    id: 'realtime',
    label: 'Real-Time & Cloud',
    tech: [
      'WebSockets', 'WebRTC', 'FastAPI', 'Firebase', 'Firebase Auth', 'Firestore', 'Val Town',
    ],
  },
  {
    id: 'systems',
    label: 'Systems & Low-Level',
    tech: [
      'C', 'C++', 'SDL2', 'Raycasting', 'Algorithms', 'Memory Management', 'Docker',
      'System Design',
    ],
  },
];

/** True when a project belongs to the given group. */
export const projectInCategory = (project: Project, category: ProjectCategory) => {
  const wanted = new Set(category.tech.map(t => t.toLowerCase()));
  return project.tech.some(t => wanted.has(t.toLowerCase()));
};
