---
code: 'REF-02'
title: 'SDR-Based Sequential Wave Imprinting Machine (SWIM)'
subtitle: 'Phase-coherent augmented reality visualization of electromagnetic waves using software-defined radio'
summary: 'A real-time RF sensing and augmented reality visualization platform combining dual clock-synchronized software-defined radios with a software lock-in amplifier to make 915 MHz electromagnetic waveforms directly visible and photographable in physical space.'
category: 'RF Sensing & Instrumentation'
status: 'Published'
featured: true
order: 2
tags: ['Software-Defined Radio', 'RF Sensing', 'Lock-In Amplifier', 'Signal Processing']
metrics:
  - label: 'Test Carrier Band'
    value: '915 MHz (λ=33 cm)'
  - label: 'SDR Sampling Rate'
    value: '20 MHz (Dual I/Q)'
  - label: 'Measured Wavelength'
    value: '~30 cm (<10% err)'
  - label: 'Light Array'
    value: '96 RGB LEDs (SPI)'
---

## Summary

Electromagnetic radio waves and periodic sensing fields are normally invisible to human perception, limiting diagnostic verification of wireless infrastructure, radar sensors, and STEM education. This project replaced bulky, fixed-frequency analog hardware lock-in amplifiers with a **reconfigurable Software-Defined Radio (SDR) architecture** for the Sequential Wave Imprinting Machine (SWIM).

Two clock- and sample-synchronized HackRF One transceivers streamed simultaneous `20 MHz` 8-bit `I/Q` data from a stationary reference antenna and a moving signal antenna mounted on a non-conductive railcar. Custom host C software implemented a **software-defined lock-in amplifier** that cancelled time-varying carrier phase (`ωt`), low-pass filtered the spatial phase difference (`β = 0.005`), and drove either a 96-RGB-LED SPI light array or a moving Argand-plane display to project waveforms at true 1:1 physical scale.

## Key Results

- **Phase-Coherent Synchronization:** Hardware 10 MHz clock linking (`CLKOUT → CLKIN`) combined with 1 Hz GPIO sampling synchronization maintained stable phase lock between dual SDRs without waveform drift.
- **Empirical Wavelength Verification:** Transmitting an unmodulated `915 MHz` continuous carrier wave (`λ ≈ 33 cm`), the SDR-SWIM rendered sitting spatial waveforms with measured peak-to-peak spacing of `~30 cm` (within 10% of theoretical wavelength) and observable inverse-square amplitude attenuation along the rail.
- **3D Complex Helical Visualization:** Plotting both processed `I_x` and `Q_x` components simultaneously revealed full 3D counterclockwise helical complex electromagnetic waveforms directly on long-exposure photography without external optical tracking systems.
- **Translational Potential:** Demonstrated a low-cost, software-reconfigurable sensing and visualization platform extensible to multi-band RF diagnostics, non-contact health/vital-sign radar sensing, and hands-on STEM physics education.
