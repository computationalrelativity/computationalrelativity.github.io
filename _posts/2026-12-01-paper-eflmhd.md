---
layout: post
author: S.Bernuzzi
title: "Hybrid constrained-transport entropy-flux-limiter scheme for general-relativistic magnetohydrodynamics"
categories: [Papers]
tags: [GRMHD, AccretionDisk]
image: assets/images/paper/2612.00187_Fig16.png
link: https://arxiv.org/abs/2612.00187
---

In [2612.00187](https://arxiv.org/abs/2612.00187) we present an entropy flux limiter (EFL-CT) for general-relativistic magnetohydrodynamics (GRMHD). The scheme combines a standard low-order flux with an unlimited flux based on the full characteristic decomposition of the seven-wave GRMHD system, and hybridizes the electromotive forces of the staggered-mesh constrained-transport method in the same way. We validate EFL-CT against benchmark problems and solvers and demonstrate stable, accurate evolutions of magnetized flows, including configurations with degenerate magnetic fields. The entropy limiter resolves the Riemann fan and retains high-order accuracy for Alfvén and rarefaction waves, while reverting to a robust low-order flux near shocks and contact discontinuities. We apply the EFL-CT to simulations of magnetized accretion disks around Kerr black holes. In axisymmetry, EFL-CT sustains magnetorotational instability (MRI) channel modes. In three dimensions, it resolves MRI-driven turbulence more accurately and with faster convergence than standard Riemann solvers. The improved accuracy in resolving magnetized flows on comparatively coarse grids can offset the additional cost, making EFL-CT an efficient approach for simulations of magnetized flows in strong gravity.


