---
code: 'KLR-MEC-01'
title: 'Piezoceramic Ultrasonic Motors for Precision Meso-Machining'
subtitle: 'Modular linear/curvilinear actuator concepts and segmented-electrode E(3,1) trajectory control'
summary: 'An NSERC CANRIMT research program addressing the 80 N thrust, 100 mm/s speed, and 0.3 µm accuracy requirements of a Reconfigurable Meso-Milling Machine Tool through modular linear/curvilinear piezoceramic architectures and a novel segmented-electrode plate-type ultrasonic motor.'
category: 'Precision Mechatronics & Actuators'
status: 'Published'
featured: true
order: 3
authors:
  - 'Jacky Lau'
  - 'Sergey I. Gubarenko'
  - 'Ridha Ben-Mrad'
venue: 'Proceedings of the 23rd CANCAM & VMPT (NSERC CANRIMT)'
affiliations: 'Department of Mechanical & Industrial Engineering, University of Toronto, Toronto, ON'
funding: 'Funded by the Natural Sciences and Engineering Research Council of Canada (NSERC) — Canadian Network for Research and Innovation in Machining Technology (CANRIMT)'
pdfs:
  - label: 'Segmented-Electrode Linear USM (VMPT PDF)'
    file: 'vmpt-2012-segmented-electrode-usm.pdf'
  - label: 'RmMT Motor Design Concepts (CANCAM PDF)'
    file: 'cancam-2011-rmmt-motor-concepts.pdf'
tags: ['Piezoceramic Actuators', 'Ultrasonic Motor', 'FEA', 'Reconfigurable Manufacturing', 'NSERC CANRIMT']
metrics:
  - label: 'Max Linear Speed (FEA)'
    value: '0.54 m/s'
  - label: 'Dynamic Thrust Force'
    value: '75–80 N (92 N peak)'
  - label: 'Target Accuracy'
    value: '0.3 µm'
  - label: 'Piezo-Plate Geometry'
    value: '60 × 30 × 9 mm'
---

## Research Problem & Target Requirements

Developing a **Reconfigurable Meso-Milling Machine Tool (RmMT)** requires compact, non-magnetic actuators capable of simultaneously delivering high cutting thrust (**80 N**), brisk linear feed speed (**100 mm/s**), sub-micron positioning accuracy (**0.3 µm**), and high structural stiffness (**100 N/µm**).

At millimetre-to-centimetre scales, piezoceramic **ultrasonic motors (USMs)** outperform conventional electromagnetic motors because their efficiency is insensitive to size and they provide quiet operation, fast response, immunity to magnetic fields, and power-off holding force. However, a systematic benchmark of commercial and laboratory piezomotors (including PiezoLEGS, PiezoWalk, PILine, Nanomotion HR8, EXFO Inchworm/HMR EM2, and Langevin standing-wave motors) revealed a key gap: commercially available motors achieved *either* the required speed *or* the required thrust force, but not both within the RmMT envelope.

## Part 1: Modular Linear & Curvilinear Actuator Architectures

To meet the RmMT kinematic requirements across vertical and rotary axes, this program developed unified actuator topologies:

- **High-Stiffness Linear Sliders:** Compared rectangular and **triangular rail sliders** driven by preloaded multi-tip standing-wave actuators with high-friction contact interfaces. The triangular cross-section improves structural rigidity while retaining generous actuation contact area and a flat guide surface.
- **Modular 360° Curvilinear / Annular Drive:** Evaluated fixed-actuator curved-arc and stacked concentric ring topologies before converging on a **unified modular linear actuator** mounted on interchangeable linear or curvilinear guide bases. Reusing the same ultrasonic actuator module across both linear columns and 360° circular rails allows the machine ring radius to be reconfigured by modifying only the mounting base.

## Part 2: Segmented-Electrode Plate-Type Linear Ultrasonic Motor

Conventional plate-type USMs operating in the **E(3,1) bimodal resonance** have simple, manufacturable geometries, but reducing speed by lowering excitation voltage simultaneously degrades thrust force. To decouple speed and force without altering input voltage, this project introduced a **segmented front-electrode pattern** on a **BM500 piezoceramic plate** (`L = 60 mm`, `W = 30 mm`, `T = 9 mm`, `L/W = 2`, `T = 0.15L`):

- **Trajectory Shaping via Electrode Length:** Finite element harmonic analysis (`200 V`) showed that switching from half-face electrode excitation (`53.276 kHz`, `x = 4.06 µm`, `y = 9.38 µm`) to two-thirds coverage (`52.940 kHz`) reduces horizontal `x`-amplitude by **47%** (lowering speed for fine positioning) while **increasing vertical `y`-amplitude by 10%** (maintaining or increasing thrust).
- **Sequential Switching Architecture:** Finer electrode segments near the ends and center of the front face are activated sequentially against a common ground electrode—using ~1/3 coverage for peak speed (`0.54 m/s`) and larger active lengths for high-accuracy, low-speed operation while sustaining **~80 N thrust** from `0.4 m/s` down to `0 m/s`.

## Dynamic FEA Verification

A coupled transient dynamic finite element model with an aluminium oxide drive-tip, `40 N` preload, simplified side/bottom supports, friction coefficient `μ = 0.4`, and `40 mm` active electrode length confirmed:

- **Loaded Thrust Performance:** Moves **75–80 N** loads against gravity (`9.81 m/s²` equivalent acceleration) near `57 kHz`, with a theoretical envelope up to `0.54 m/s` speed and `92 N` peak force.
- **Controller Design Insight:** Demonstrated sharp resonant sensitivity (a `500 Hz` shift substantially alters output displacement), motivating closed-loop frequency tracking in experimental hardware prototypes.

## Translational & Future Funding Relevance

This unified actuator architecture provides a foundation for compact, non-magnetic, high-force micro-positioning stages applicable to **precision meso-manufacturing, optical instrumentation, and MRI-compatible medical robotics**.

## Associated Publications (Co-Located PDFs)

- **Plate-Type Linear USM with Segmented Electrodes (VMPT):** [Download PDF](./vmpt-2012-segmented-electrode-usm.pdf)
- **Design Concepts of Motors for a RmMT (23rd CANCAM):** [Download PDF](./cancam-2011-rmmt-motor-concepts.pdf)
