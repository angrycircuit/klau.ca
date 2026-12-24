---
code: 'KLR-03'
title: 'Modular Optical Interferometry Bench'
subtitle: 'Compact desktop phase-measurement platform for vibration and refractive-index studies'
summary: 'An accessible, thermally stabilized interferometric bench combining modular optomechanics with FPGA-based phase unwrapping for sub-nanometer displacement experiments.'
category: 'Applied Physics'
status: 'Prototype'
year: '2025'
featured: true
order: 3
lead: 'KLau Applied Physics Lab'
tags: ['Optics', 'Interferometry', 'FPGA', 'Metrology']
metrics:
  - label: 'Phase Resolution'
    value: '0.4 nm'
  - label: 'Loop Bandwidth'
    value: '250 kHz'
  - label: 'Footprint'
    value: '30 x 45 cm'
  - label: 'BOM Target'
    value: 'Modular'
---

> **Sample Project Template:** Edit `src/content/projects/optical-interferometry-bench.md` to showcase hardware prototypes, physics setups, or experimental apparatus.

## Research Goal

Laboratory-grade interferometry typically requires full-scale optical tables and proprietary controllers. **KLR-03** explores how flexure-based kinematic mounts, active thermal isolation, and open FPGA phase demodulation can shrink precision optical metrology onto a compact modular breadboard.

## Experimental Subsystems

- **Stabilized Source Module:** Narrow-linewidth laser diode with closed-loop TEC stabilization and optical isolation.
- **Quadrature Detection Path:** Balanced photodiode readout minimizing common-mode intensity noise.
- **FPGA Phase Demodulator:** Streaming arctangent phase extraction and real-time fringe counting at 250 kSPS.

## Validation Plan

1. Cross-calibrate displacement linearity against a commercial reference interferometer.
2. Measure acoustic and structural vibration rejection across common laboratory desk surfaces.
3. Document alignment procedures for reproducible assembly by partner labs.
