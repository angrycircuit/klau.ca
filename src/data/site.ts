export const SITE = {
  name: 'KLau Research Inc.',
  shortName: 'KLau Research',
  legalStatus: 'Not-for-Profit Research Corporation',
  tagline: 'Applied STEM Research & Engineering',
  description:
    'KLau Research Inc. is a STEM research organization with proven experience and capacity across clinical research, scientific instrumentation, RF sensing, and precision mechatronics through peer-reviewed investigation and grant-supported collaboration.',
  domain: 'klau.ca',
  email: 'research@klau.ca',
  location: 'Toronto, Ontario, Canada',
  githubUrl: 'https://github.com/angrycircuit',
} as const;

export const NAV_LINKS = [
  { label: 'Research', href: '/#research' },
  { label: 'Projects & Papers', href: '/projects/' },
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
    title: 'Clinical & Biomedical Research',
    summary:
      'Rigorous proof-of-concept clinical trials, rare paediatric disease interventions, muscle bioenergetics, and evidence-based patient outcomes conducted under institutional Research Ethics Board oversight.',
    tags: ['Clinical Trials', 'Paediatric Health', 'Bioenergetics'],
  },
  {
    code: '02',
    title: 'RF Sensing & Scientific Instrumentation',
    summary:
      'Software-defined radio (SDR) architectures, phase-coherent lock-in signal processing, real-time electromagnetic wave visualization (SWIM), and non-contact health and environmental sensing.',
    tags: ['Software-Defined Radio', 'Signal Processing', 'Remote Sensing'],
  },
  {
    code: '03',
    title: 'Precision Mechatronics & Actuators',
    summary:
      'Piezoceramic ultrasonic motors, segmented-electrode trajectory control, finite element modeling, and sub-micron modular actuation for advanced manufacturing and medical robotics.',
    tags: ['Piezoceramics', 'Ultrasonic Motors', 'Precision Motion'],
  },
  {
    code: '04',
    title: 'Open Knowledge Mobilization',
    summary:
      'Public-interest dissemination through peer-reviewed open-access publications, reproducible experimental designs, STEM outreach instruments, and cross-institutional researcher training.',
    tags: ['Open Access', 'Reproducibility', 'STEM Outreach'],
  },
] as const;

export const GRANT_PILLARS = [
  {
    title: 'Proven Peer-Reviewed Experience',
    body: 'Investigators and collaborators bring published work across Oxford University Press Rheumatology, IEEE conferences, and NSERC-supported mechanical engineering research networks.',
  },
  {
    title: 'Multidisciplinary Technical Capacity',
    body: 'End-to-end execution across clinical trial design and oversight, custom RF and embedded instrumentation, finite element modeling, and experimental hardware validation.',
  },
  {
    title: 'Translational & Interdisciplinary Bridge',
    body: 'Uniquely positioned across clinical health sciences, RF instrumentation, and precision mechatronics—enabling high-impact co-applications between hospitals, universities, and technical labs.',
  },
] as const;

export const FUNDING_PATHWAYS = [
  {
    code: 'G-01',
    title: 'Health, Clinical & Rare Disease Grants',
    agencies: 'Foundations, Hospital Research Institutes & Health Agencies',
    summary:
      'Follow-on multi-centre clinical trials, rare paediatric myopathy bioenergetics, wearable physical-activity coaching tools, and non-contact physiological monitoring.',
    deliverables: [
      'REB-approved clinical protocols & ClinicalTrials.gov registration',
      'Open-access peer-reviewed publications (CC BY / CC BY-NC)',
      'Patient-centered functional & quality-of-life outcome datasets',
    ],
  },
  {
    code: 'G-02',
    title: 'Engineering, Instrumentation & Sensing Grants',
    agencies: 'Federal & Provincial R&D Collaborations (NSERC Partner, Mitacs, ORF)',
    summary:
      'Next-generation SDR-based wave visualization instruments, HDR radar health/environmental sensing, and experimental validation of segmented-electrode piezoceramic actuators.',
    deliverables: [
      'Hardware prototypes, PCB schematics & open firmware',
      'Quantitative finite element & experimental validation benchmarks',
      'Training of Highly Qualified Personnel (HQP) with academic partners',
    ],
  },
  {
    code: 'G-03',
    title: 'Science Outreach & Open Infrastructure',
    agencies: 'Philanthropic Foundations & STEM Education Grants',
    summary:
      'Tangible scientific visualization tools (such as SDR-SWIM) and open educational apparatus that make invisible electromagnetic, acoustic, and physical phenomena accessible to students and the public.',
    deliverables: [
      'Classroom & exhibit-ready demonstration hardware',
      'Open-source educational modules and technical documentation',
      'Public workshops and institutional demonstrations',
    ],
  },
] as const;

export const GOVERNANCE_COMMITMENTS = [
  {
    title: 'Independent Research Governance',
    body: 'Operates as a non-share-capital not-for-profit corporation with dedicated financial stewardship ensuring grant funds support direct research personnel, instrumentation, ethics compliance, and dissemination.',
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
