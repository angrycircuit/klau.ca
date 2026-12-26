export const SITE = {
  name: 'KLau Research',
  legalName: 'KLau Research Inc.',
  shortName: 'KLau Research',
  legalStatus: 'Not-for-Profit Research Corporation',
  tagline: 'Applied STEM Research & Engineering',
  mission:
    'KLau Research is an independent research organization dedicated to STEM research and technology development across artificial intelligence, computing systems, radio frequency (RF) and software-defined radio (SDR) instrumentation, precision mechatronics, and healthcare technology. Alongside our technical work, our Perspectives section features commentary, essays, conceptual analysis, and exploratory viewpoints on AI philosophy, AI sociology, AI ethics, and contemporary issues. Working with academic and community partners, we pursue rigorous investigation, open knowledge mobilization, and researcher training.',
  description:
    'KLau Research advances STEM research in artificial intelligence, computing systems, RF/SDR instrumentation, precision mechatronics, and healthcare technology—alongside Perspectives for commentary, essays, conceptual analysis, and exploratory viewpoints on AI philosophy, AI sociology, and AI ethics.',
  domain: 'klau.ca',
  email: 'research@klau.ca',
  location: 'Ontario, Canada',
} as const;

export const NAV_LINKS = [
  { label: 'Research', href: '/#research' },
  { label: 'Team Projects', href: '/projects/' },
  { label: 'Perspectives', href: '/perspectives/' },
  { label: 'Team', href: '/team/' },
  { label: 'Funding & Grants', href: '/funding/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
] as const;

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  focus: readonly string[];
  openToCollaborate?: boolean;
  perspectivesAuthor?: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    slug: 'angrypi',
    name: 'angrypi',
    role: 'Researcher & Contributor',
    avatar: '/team/angrypi.jpg',
    bio: 'Conducts STEM research at KLau Research and contributes opinion pieces to Perspectives. Open to reaching out for research collaborations, technical partnerships, and interdisciplinary projects.',
    focus: [
      'Applied STEM Research',
      'AI & Computing Systems',
      'RF / SDR & Instrumentation',
      'Perspectives Contributor',
    ],
    openToCollaborate: true,
    perspectivesAuthor: 'angrypi',
  },
  {
    slug: 'miffyberry',
    name: 'miffyberry',
    role: 'Think Tank & Perspectives Contributor',
    avatar: '/team/miffyberry.jpg',
    bio: 'Writes commentary, essays, perspectives, conceptual analysis, and exploratory viewpoints examining AI philosophy, AI sociology, AI ethics, emerging science, and contemporary issues—operating as an idea-generating think tank.',
    focus: [
      'AI Philosophy & Ethics',
      'AI Sociology & Synthethology',
      'Conceptual Analysis',
      'Exploratory Viewpoints',
    ],
    perspectivesAuthor: 'miffyberry',
  },
] as const;

export const TRACK_RECORD_INSTITUTIONS = [
  'University of Toronto',
  'NSERC CANRIMT',
  'MannLab Canada',
] as const;

export const RESEARCH_PILLARS = [
  {
    code: '01',
    title: 'Artificial Intelligence & Computing Systems',
    summary:
      'Applied machine learning, scientific computing, real-time signal analysis, and edge-to-cloud software architectures engineered for transparent, reproducible STEM research.',
    tags: ['Artificial Intelligence', 'Computing Systems', 'Scientific Software'],
  },
  {
    code: '02',
    title: 'AI Philosophy, Sociology & Ethics',
    summary:
      'Commentary, essays, conceptual analysis, and exploratory viewpoints on machine behavior, synthethology, human-AI relationships, alignment, and contemporary issues shaping technology and society.',
    tags: ['AI Philosophy', 'AI Sociology', 'AI Ethics'],
  },
  {
    code: '03',
    title: 'RF & Software-Defined Radio (SDR) Instrumentation',
    summary:
      'Software-defined radio architectures, phase-coherent lock-in signal processing, real-time electromagnetic wave visualization (SWIM), and non-contact RF sensing.',
    tags: ['Software-Defined Radio', 'RF Engineering', 'Signal Processing'],
  },
  {
    code: '04',
    title: 'Healthcare Technology & Precision Mechatronics',
    summary:
      'Applied sensing and healthcare technologies, piezoceramic ultrasonic actuators, experimental hardware testbeds, open-access publications, and cross-institutional researcher training.',
    tags: ['Healthcare Technology', 'Precision Mechatronics', 'Open Access'],
  },
] as const;

export const GRANT_PILLARS = [
  {
    title: 'Proven Peer-Reviewed Experience',
    body: 'Members of our team bring peer-reviewed research experience across international engineering conferences, scientific instrumentation, and nationally funded mechanical engineering research networks.',
  },
  {
    title: 'Multidisciplinary Technical Capacity',
    body: 'End-to-end execution across AI and computing systems, custom RF/SDR and embedded instrumentation, finite element modeling, experimental hardware validation, and interdisciplinary AI analysis.',
  },
  {
    title: 'Science Meets Contemporary Inquiry',
    body: 'Positioned across hard engineering, healthcare technology, AI philosophy, sociology, and ethics—enabling high-impact co-applications and public dialogue with universities, foundations, and technical labs.',
  },
] as const;

export const FUNDING_PATHWAYS = [
  {
    code: 'G-01',
    title: 'AI, Computing, RF/SDR & Mechatronics Grants',
    agencies: 'Federal & Provincial R&D Collaborations (NSERC Partner, Mitacs, ORF)',
    summary:
      'Intelligent signal processing, computing systems, next-generation SDR wave-visualization instruments, HDR radar sensing, and experimental validation of segmented-electrode piezoceramic actuators.',
    deliverables: [
      'Hardware prototypes, software/ML pipelines, PCB schematics & open firmware',
      'Quantitative modeling & experimental validation benchmarks',
      'Training of Highly Qualified Personnel (HQP) with academic partners',
    ],
  },
  {
    code: 'G-02',
    title: 'Healthcare Technology & Non-Contact Sensing',
    agencies: 'Research Institutes, Foundations & Technology Programs',
    summary:
      'Applied engineering for healthcare technology—including AI-assisted analytics, wearable digital tools, and non-contact RF/SDR physiological sensing designed for real-world deployment.',
    deliverables: [
      'Validated sensing prototypes and signal-processing pipelines',
      'Open-access peer-reviewed publications and technical documentation',
      'Collaborative evaluation frameworks with institutional partners',
    ],
  },
  {
    code: 'G-03',
    title: 'AI Ethics, Society & Public Discourse',
    agencies: 'Philanthropic Foundations, Think Tanks & STEM Education Grants',
    summary:
      'Public-facing commentary, essays, conceptual analysis, and exploratory viewpoints on AI philosophy, sociology, and ethics—alongside audio podcasts and tangible visualization tools that make emerging technologies accessible to students and the public.',
    deliverables: [
      'Perspectives essays, conceptual analyses, and companion podcast episodes',
      'Open-source educational modules and demonstration apparatus',
      'Public workshops, dialogues, and exploratory viewpoints',
    ],
  },
] as const;

export const GOVERNANCE_COMMITMENTS = [
  {
    title: 'Independent Research Governance',
    body: 'KLau Research Inc. operates as a non-share-capital not-for-profit corporation with dedicated financial stewardship ensuring grant funds support direct research personnel, instrumentation, ethics compliance, and dissemination.',
  },
  {
    title: 'Ethics, Integrity & Open Science',
    body: 'Guided by responsible AI principles, intellectual independence, and transparent open-science reporting across both experimental engineering and public commentary.',
  },
  {
    title: 'Collaborative Partner Readiness',
    body: 'Available as a research partner, co-applicant, or knowledge-mobilization collaborator on university, foundation, and government-sponsored grant proposals.',
  },
] as const;
