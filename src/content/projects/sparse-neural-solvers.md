---
code: 'KLR-02'
title: 'Physics-Informed Sparse Solvers'
subtitle: 'Hybrid numerical and learned preconditioners for real-time PDE simulation'
summary: 'Accelerating large-scale continuum and electromagnetic simulations by pairing classical sparse linear algebra with compact neural preconditioners that preserve physical conservation laws.'
category: 'Computational Science'
status: 'Active'
year: '2026'
featured: true
order: 2
lead: 'KLau Computational Science Group'
tags: ['PDE Solvers', 'Scientific ML', 'Sparse Linear Algebra', 'GPU']
metrics:
  - label: 'Iteration Reduction'
    value: '4.6x fewer'
  - label: 'Conservation Error'
    value: '< 1e-9'
  - label: 'Mesh Scale'
    value: '10M+ DoF'
  - label: 'Target Runtime'
    value: 'Interactive'
---

> **Sample Project Template:** Replace this entry in `src/content/projects/sparse-neural-solvers.md` with your own computational science or AI research showcase.

## Overview

Purely data-driven surrogate models often struggle to extrapolate outside their training geometry and can silently violate conservation of mass, momentum, or energy. **KLR-02** keeps an exact iterative solver in the outer loop while using a compact, mesh-invariant neural operator strictly as a **preconditioner**.

Because convergence is verified against the true discrete residual `||Ax - b||`, physical accuracy is guaranteed even on unseen boundary conditions.

## Key Technical Ideas

- **Graph-Structured Multigrid Operators:** Learned prolongation and restriction weights initialized from algebraic multigrid baselines.
- **Residual-Guided Fallback:** Automatic handoff to classical Krylov methods if spectral radius estimates exceed safety thresholds.
- **Mixed-Precision Kernels:** FP16/BF16 preconditioner passes feeding FP64 outer GMRES/CG iterations for high throughput without sacrificing numerical precision.

```text
Outer Solver (FP64 Flexible GMRES)
  └── Residual r_k = b - A x_k
        └── Learned Sparse Preconditioner M^{-1}(r_k) [FP16]
              └── Exact Residual Check -> Guarantee ||r_k|| / ||b|| < tol
```

## Current Results

Across parametric elliptic and Maxwell test suites, the hybrid preconditioner reduces wall-clock solve time by **2.8x–4.1x** relative to tuned algebraic multigrid baselines while maintaining machine-precision residual guarantees.
