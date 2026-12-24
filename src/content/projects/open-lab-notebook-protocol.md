---
code: 'KLR-04'
title: 'Open Lab Provenance Protocol'
subtitle: 'Content-addressed experiment manifests for reproducible scientific computing'
summary: 'A lightweight schema and CLI toolkit that binds raw instrument captures, analysis code commits, environment hashes, and generated figures into verifiable experiment bundles.'
category: 'Open Scientific Software'
status: 'Published'
year: '2025'
featured: false
order: 4
lead: 'KLau Research Infrastructure'
tags: ['Reproducibility', 'Open Science', 'CLI', 'Data Provenance']
metrics:
  - label: 'Manifest Format'
    value: 'JSON / SHA-256'
  - label: 'Overhead'
    value: '< 15 ms/run'
  - label: 'License'
    value: 'MIT'
---

> **Sample Project Template:** Edit `src/content/projects/open-lab-notebook-protocol.md` or add new `.md` files in `src/content/projects/` to automatically publish additional project showcase pages.

## Problem Statement

Modern research workflows span instrument firmware, raw binary datasets, Python/Rust processing pipelines, and publication figures. Without automated provenance capture, reproducing an exact figure six months later becomes error-prone.

## Core Design

The **Open Lab Provenance Protocol** introduces a minimal, language-agnostic `experiment.manifest.json` specification:

- **Content-Addressed Inputs:** SHA-256 digests of raw datasets, calibration tables, and parameter files.
- **Execution Snapshot:** Git commit hash, container/lockfile digest, hardware summary, and deterministic random seeds.
- **Verifiable Outputs:** Cryptographic links from every rendered plot or metric table back to the exact run that generated it.

## Why It Matters

By making provenance capture automatic and sub-second, researchers gain an audit trail that works identically for solo exploratory prototypes and multi-institution publications.
