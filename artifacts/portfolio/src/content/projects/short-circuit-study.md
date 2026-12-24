---
title: "Short-Circuit Study to IEC 60909"
description: "Calculated short-circuit currents by hand and in PowerFactory, and studied how new generation affects them."
category: "coursework"
course: "Computational Methods in Energy Systems"
tags: ["PowerFactory", "Short Circuit", "IEC 60909", "Distributed Generation", "University Project"]
date: "Nov 2026"
status: "Complete"
image: "/projects/short-circuit-model.png"
imageAlt: "Single-line diagram of the network in PowerFactory, from the high-voltage grid down to the low-voltage loads and motors"
imageCaption: "The PowerFactory model with all the new generation: a hydro unit (HYDRO), solar (PV CI) and wind (DFIG)."
imageFit: "contain"
---

**Program:** DIgSILENT PowerFactory

This was a project for the course Computational Methods in Energy Systems at Aristotle University of Thessaloniki, done in a team of three.

## Existing Network

We calculated the short-circuit currents at one busbar by hand, following IEC 60909. PowerFactory gave almost exactly the same result.

We then simulated three-phase and single-phase faults across the network, from high to low voltage:

- Short-circuit power falls further away from the high-voltage grid, while the currents are higher at low voltage.
- At two low-voltage busbars a fault to earth gives no current, because the transformers have no earthed neutral on that side.

## New Generation

Adding a hydro unit raised the short-circuit power of the medium-voltage network, and two busbars went over their design limit. Solar and wind generation then took two more busbars over it, and two lines went over the short-circuit current they can withstand. For its size, the hydro unit had the larger effect.

![Network diagram coloured by short-circuit power, with only the hydro unit added](/projects/short-circuit-hydro.png "Short-circuit power of the medium-voltage busbars with only the hydro unit. Red is the highest and green the lowest.")

![Network diagram coloured by short-circuit power, with hydro, solar and wind generation](/projects/short-circuit-after.png "The same network with solar and wind added, on the same colour scale. The busbars near the hydro unit move up to red and orange.")
