export const SITE = {
  name: 'KLau Research Inc.',
  shortName: 'KLau Research',
  tagline: 'Independent Science & Technology Research',
  description:
    'KLau Research Inc. conducts foundational and applied research across computational science, precision instrumentation, intelligent systems, and open engineering.',
  domain: 'klau.ca',
  email: 'research@klau.ca',
  location: 'Canada',
  githubUrl: 'https://github.com/klau-research',
} as const;

export const NAV_LINKS = [
  { label: 'Research', href: '/#research' },
  { label: 'Projects', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const RESEARCH_PILLARS = [
  {
    code: '01',
    title: 'Computational Science & AI',
    summary:
      'Physics-informed models, numerical solvers, and interpretable machine learning designed for scientific fidelity and real-time constraints.',
    tags: ['Scientific ML', 'Numerical Methods', 'Simulation'],
  },
  {
    code: '02',
    title: 'Precision Instrumentation',
    summary:
      'Low-noise signal acquisition, optical and sensor testbeds, and autonomous calibration pipelines for experimental measurement.',
    tags: ['Metrology', 'Signal Processing', 'Optics'],
  },
  {
    code: '03',
    title: 'Embedded & Autonomous Systems',
    summary:
      'Deterministic firmware, edge telemetry, and closed-loop control hardware engineered for field reliability and verifiable behavior.',
    tags: ['Edge Computing', 'Firmware', 'Control Theory'],
  },
  {
    code: '04',
    title: 'Open Scientific Infrastructure',
    summary:
      'Reproducible workflows, open benchmarks, and provenance tooling that accelerate collaboration between theory and laboratory practice.',
    tags: ['Reproducibility', 'Open Data', 'Tooling'],
  },
] as const;

export const PRINCIPLES = [
  {
    title: 'First-Principles Rigor',
    body: 'We anchor every engineering decision in physical models, mathematical clarity, and falsifiable hypotheses rather than black-box heuristics.',
  },
  {
    title: 'Hardware–Software Co-Design',
    body: 'Breakthroughs emerge at the boundary of algorithms and physical substrates—we iterate across silicon, optics, firmware, and analysis code together.',
  },
  {
    title: 'Reproducible Artifacts',
    body: 'Every research program targets measurable benchmarks, documented experimental protocols, and reusable software or hardware reference designs.',
  },
] as const;
