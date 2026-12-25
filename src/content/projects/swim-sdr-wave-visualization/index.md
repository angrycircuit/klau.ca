---
code: 'KLR-RF-01'
title: 'SDR-Based Sequential Wave Imprinting Machine (SWIM)'
subtitle: 'Phase-coherent augmented reality visualization of electromagnetic waves using software-defined radio'
summary: 'A real-time RF sensing and phenomenological augmented reality platform combining dual clock-synchronized HackRF One software-defined radios with a software lock-in amplifier to make 915 MHz electromagnetic waveforms directly visible and photographable in physical space.'
category: 'RF Sensing & Instrumentation'
status: 'Published'
featured: true
order: 2
authors:
  - 'Steve Mann'
  - 'Phillip V. Do'
  - 'Zhao Lu'
  - 'Jacky K.K. Lau'
venue: 'Seventh International Conference on Software Defined Systems (SDS), IEEE, pp. 123–130'
affiliations: 'MannLab Canada, Toronto, ON'
pdfs:
  - label: 'Conference Paper (PDF)'
    file: 'swim-sdr-2020.pdf'
tags: ['Software-Defined Radio', 'RF Sensing', 'Lock-In Amplifier', 'Augmented Reality', 'Instrumentation']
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

## Research Motivation

Electromagnetic radio waves and periodic sensing fields are normally invisible to human perception, limiting both STEM education and rapid diagnostic verification of wireless infrastructure, automotive radar, and wearable health sensors. The **Sequential Wave Imprinting Machine (SWIM)** acts as a reciprocal scientific instrument—projecting phase-coherent wave readings directly into real 3D physical space at true 1:1 scale.

Prior SWIM prototypes relied on bulky, fixed-frequency hardware lock-in amplifiers (LIAs). This work replaces the analog hardware LIA with a **reconfigurable Software-Defined Radio (SDR) architecture**, dramatically lowering hardware cost while enabling multi-band RF experimentation and complex 3D waveform visualization.

## System Architecture & Methodology

1. **Dual Synchronized SDR Front-End:** Two HackRF One transceivers stream simultaneous 8-bit signed `I/Q` samples at `20 MHz`—one connected to a stationary reference antenna (`Rx_REF`) and one connected to a moving receive antenna (`Rx_SIG`) mounted on a non-conductive redwood railcar.
2. **Hardware Clock & Sample Synchronization:** A 10 MHz SMA clock link (`CLKOUT → CLKIN`) paired with 1 Hz GPIO (`P20` header) ready/acknowledge signaling locks frequency and sampling phase between both SDR units, preventing waveform drift ("crawling").
3. **Software-Defined Lock-In Amplifier (LIA):** Custom C host software converts both `I/Q` streams to polar phase/amplitude, computes the spatial phase difference `θ_x = θ_r - θ_s` (canceling the time-varying `ωt` carrier term), applies a digital low-pass filter (`β = 0.005`), and reconstructs the sitting wave `(I_x, Q_x)` purely as a function of physical space.
4. **Real-Time Spatial Display:** Outputs drive either a custom 96-RGB-LED SPI light bar (three chained 32-LED boards using PCA9745B drivers) or a moving host display acting as a spatially extruded Argand plane (`I`, `Q`, and space `x`) that reveals the full 3D helical complex RF wave.

## Experimental Verification

- **Carrier Visualization:** Transmitting an unmodulated `915 MHz` continuous wave (`λ = c / f ≈ 33 cm`), the SDR-SWIM empirically rendered standing/sitting spatial waveforms with peaks repeating at `~30 cm` (within 10% of theoretical wavelength) and exhibiting expected inverse-square amplitude attenuation.
- **Complex 3D Helical Plotting:** Simultaneously plotting `I_x` and `Q_x` captured full counterclockwise spiraling complex electromagnetic waveforms on long-exposure photography (including ISO 200 film) without external optical tracking systems.

## Translational Applications & Future Funding Areas

- **Remote Health & Vital-Sign Sensing:** High Dynamic Range (HDR) radar and Wi-Fi band sensing for non-contact respiration and physiological monitoring.
- **Wireless Infrastructure & Autonomous Sensor Verification:** Visual auditing of indoor RF coverage and sensor-capacity verification for safety-critical systems.
- **STEM Education & Public Outreach:** Tangible, hands-on visualization of radio physics, antenna behavior, and wave interference for classrooms and public science exhibits.

- **Conference Paper PDF:** [Download PDF (swim-sdr-2020.pdf)](./swim-sdr-2020.pdf)
