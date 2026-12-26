export const SITE = {
  name: 'KLau Research Inc.',
  shortName: 'KLau Research',
  legalStatus: 'Not-for-Profit Research Corporation',
  tagline: 'Applied STEM Research & Engineering',
  mission:
    'KLau Research is an Ontario not-for-profit corporation dedicated to independent, peer-reviewed research and technology development in artificial intelligence, computing systems, radio frequency (RF) and software-defined radio (SDR) instrumentation, and healthcare technology. Working alongside academic, clinical, and community partners, we pursue rigorous investigation, open knowledge mobilization, and researcher training for lasting public benefit.',
  description:
    'KLau Research is an Ontario not-for-profit corporation dedicated to independent, peer-reviewed research and technology development in artificial intelligence, computing systems, radio frequency (RF) and software-defined radio (SDR) instrumentation, and healthcare technology.',
  domain: 'klau.ca',
  email: 'research@klau.ca',
  location: 'Ontario, Canada',
} as const;

export const NAV_LINKS = [
  { label: 'Research', href: '/#research' },
  { label: 'Team Projects', href: '/projects/' },
  { label: 'Perspectives', href: '/perspectives/' },
  { label: 'Funding & Grants', href: '/funding/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const TRACK_RECORD_INSTITUTIONS = [
  'University of Toronto',
  'The Hospital for Sick Children (SickKids)',
  'NSERC CANRIMT',
  'CureJM Foundation',
  'Arthritis Society Canada',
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
    title: 'RF & Software-Defined Radio (SDR) Instrumentation',
    summary:
      'Software-defined radio architectures, phase-coherent lock-in signal processing, real-time electromagnetic wave visualization (SWIM), and non-contact RF sensing.',
    tags: ['Software-Defined Radio', 'RF Engineering', 'Signal Processing'],
  },
  {
    code: '03',
    title: 'Healthcare Technology & Clinical Research',
    summary:
      'Rigorous proof-of-concept clinical trials, rare paediatric disease interventions, digital health tools, and physiological sensing conducted under institutional Research Ethics Board oversight.',
    tags: ['Healthcare Technology', 'Clinical Trials', 'Bioenergetics'],
  },
  {
    code: '04',
    title: 'Precision Mechatronics & Open Knowledge Mobilization',
    summary:
      'Piezoceramic ultrasonic actuators, experimental hardware testbeds, open-access peer-reviewed publications, and cross-institutional researcher training.',
    tags: ['Precision Mechatronics', 'Open Access', 'Researcher Training'],
  },
] as const;

export const GRANT_PILLARS = [
  {
    title: 'Proven Peer-Reviewed Experience',
    body: 'Members of our team bring peer-reviewed research experience across clinical journals, international engineering conferences, and nationally funded mechanical engineering research networks.',
  },
  {
    title: 'Multidisciplinary Technical Capacity',
    body: 'End-to-end execution across AI and computing systems, clinical trial design and oversight, custom RF/SDR and embedded instrumentation, finite element modeling, and experimental hardware validation.',
  },
  {
    title: 'Translational & Interdisciplinary Bridge',
    body: 'Uniquely positioned across artificial intelligence, computing, RF/SDR instrumentation, mechatronics, and healthcare technology—enabling high-impact co-applications between hospitals, universities, and technical labs.',
  },
] as const;

export const FUNDING_PATHWAYS = [
  {
    code: 'G-01',
    title: 'Healthcare Technology & Clinical Research Grants',
    agencies: 'Foundations, Hospital Research Institutes & Health Agencies',
    summary:
      'Follow-on multi-centre clinical trials, rare paediatric myopathy bioenergetics, AI-assisted health analytics, wearable physical-activity coaching tools, and non-contact RF physiological monitoring.',
    deliverables: [
      'REB-approved clinical protocols & ClinicalTrials.gov registration',
      'Open-access peer-reviewed publications (CC BY / CC BY-NC)',
      'Patient-centered functional & quality-of-life outcome datasets',
    ],
  },
  {
    code: 'G-02',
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
    code: 'G-03',
    title: 'Science Outreach & Open Infrastructure',
    agencies: 'Philanthropic Foundations & STEM Education Grants',
    summary:
      'Tangible scientific visualization tools (such as SDR-SWIM), open computing tools, and educational apparatus making AI, RF physics, and healthcare technology accessible to students and the public.',
    deliverables: [
      'Classroom & exhibit-ready demonstration hardware and software',
      'Open-source educational modules and technical documentation',
      'Public workshops and institutional demonstrations',
    ],
  },
] as const;

export const GOVERNANCE_COMMITMENTS = [
  {
    title: 'Independent Research Governance',
    body: 'Operates as a non-share-capital Ontario not-for-profit corporation with dedicated financial stewardship ensuring grant funds support direct research personnel, instrumentation, ethics compliance, and dissemination.',
  },
  {
    title: 'Ethics, Integrity & Open Science',
    body: 'Human-subjects collaborations adhere to institutional Research Ethics Board (REB) oversight, trial registration standards, and transparent reporting of both primary and sensitivity analyses.',
  },
  {
    title: 'Collaborative Partner Readiness',
    body: 'Available as a research partner, co-applicant, or knowledge-mobilization collaborator on university, hospital, foundation, and government-sponsored grant proposals.',
  },
] as const;
