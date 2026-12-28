---
layout: post
author: B.Daszuta
title: "GR-Athena++: puncture evolutions on vertex-centered oct-tree AMR"
categories: [Papers]
tags: [BBH, GW, NR]
image: assets/images/paper/210108289.png
link: https://arxiv.org/abs/2101.08289
---

In [2101.08289](https://arxiv.org/abs/2101.08289) we present `GR-Athena++`, a general-relativistic, high-order, vertex-centered solver that extends the oct-tree, adaptive mesh refinement capabilities of the astrophysical (radiation) magnetohydrodynamics code `Athena++`. To simulate dynamical spacetimes `GR-Athena++` uses the Z4c evolution scheme of numerical relativity coupled to the moving puncture gauge. We demonstrate stable and accurate binary black hole merger evolutions via extensive convergence testing, cross-code validation, and verification against state-of-the-art effective-one-body waveforms. `GR-Athena++` leverages the task-based parallelism paradigm of `Athena++` to achieve excellent scalability. We measure strong scaling efficiencies above 95% for up to 1.2×1e4 CPUs and excellent weak scaling up to 1e5 CPUs in a production binary black hole setup with adaptive mesh refinement. `GR-Athena++` thus allows for the robust simulation of compact binary coalescences and and offers a viable path towards numerical relativity at exascale.