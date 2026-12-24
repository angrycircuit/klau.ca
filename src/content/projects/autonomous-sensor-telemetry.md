---
code: 'KLR-01'
title: 'Autonomous Edge Sensor Telemetry'
subtitle: 'Self-calibrating multi-modal acquisition nodes for field instrumentation'
summary: 'A low-power embedded acquisition platform combining deterministic sampling, in-situ drift compensation, and verifiable packet telemetry for long-horizon environmental and laboratory monitoring.'
category: 'Hardware & Instrumentation'
status: 'Active'
year: '2026'
featured: true
order: 1
lead: 'KLau Instrumentation Group'
tags: ['Embedded Systems', 'Metrology', 'Edge Telemetry', 'Calibration']
metrics:
  - label: 'Sampling Jitter'
    value: '< 1.2 us'
  - label: 'ADC Resolution'
    value: '24-bit'
  - label: 'Autonomous Uptime'
    value: '180+ days'
  - label: 'Power Envelope'
    value: '42 mW avg'
---

> **Sample Project Template:** Replace this entry in `src/content/projects/autonomous-sensor-telemetry.md` with your real project documentation, measurements, diagrams, or links.

## Motivation

High-precision field sensors frequently degrade between manual recalibration intervals due to thermal cycling, mechanical stress, and reference drift. **KLR-01** investigates how compact embedded nodes can continuously estimate and compensate for systematic measurement drift without requiring constant human intervention.

## System Architecture

The node architecture separates deterministic signal acquisition from asynchronous telemetry and calibration inference:

1. **Analog Front-End (AFE):** Guarded differential input stages with programmable gain and an onboard precision voltage/thermal reference.
2. **Real-Time Acquisition Core:** Deterministic DMA-driven sampling loop that timestamps every frame against a temperature-compensated oscillator.
3. **In-Situ Calibration Engine:** Periodic reference injection paired with a lightweight Kalman residual tracker to detect sensor offset drift.
4. **Signed Telemetry Transport:** Compact binary frames with cryptographic integrity hashes so downstream pipelines can verify provenance end to end.

## Benchmark Summary

| Subsystem | Target Spec | Current Prototype | Notes |
| --- | --- | --- | --- |
| Noise Floor (0.1–10 Hz) | < 0.8 uV RMS | 0.64 uV RMS | Shielded enclosure, Rev B PCB |
| Thermal Drift Compensation | < 2 ppm/°C | 1.7 ppm/°C | Across -10 °C to +55 °C chamber sweep |
| Packet Loss Recovery | 100% buffered | 100% (72h ring) | Flash-backed circular telemetry log |

## Next Milestones

- Publish Rev C schematic, BOM, and open-source firmware reference.
- Expand multi-node time synchronization tests over sub-GHz mesh links.
- Release a longitudinal 6-month calibration stability dataset.
