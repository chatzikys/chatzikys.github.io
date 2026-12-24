---
title: "AC/DC/AC Converter Study"
description: "Analysed and simulated an 87 kW DC link between two 400 V networks, and designed a filter that cuts its harmonics."
tags: ["Power Electronics", "Simulation", "Harmonics", "Filter Design", "University Project"]
date: "Feb 2026"
status: "Complete"
image: "/projects/converter-harmonics.png"
imageAlt: "Bar chart of grid current harmonics with and without the filter. The 5th harmonic falls from 24.2 A to 9.8 A"
imageFit: "contain"
---

This was my individual assignment for the Power Electronics course at Aristotle University of Thessaloniki. It studies a DC link that carries 87 kW between two 400 V networks. Two six-pulse thyristor converters are used, one working as a rectifier and the other as an inverter.

## What I Did

- Calculated the firing, commutation and extinction angles, and checked them against the simulation
- Selected the thyristors and estimated the converter losses
- Analysed the current harmonics up to the 19th order, using a Fourier transform in Python
- Designed a passive filter for the 5th harmonic and simulated its effect

## Effect of the Filter

At the rectifier's connection to the network:

- **5th harmonic current:** 24.2 A down to 9.8 A
- **Total harmonic distortion of the current:** 22.5% down to 15.4%
- **Reactive power:** 30.0 kVAr down to 2.9 kVAr
- **Power factor:** 0.92 up to 0.99

The filter is tuned slightly below the 5th harmonic, so it absorbs part of it without risking resonance. The 13th, 17th and 19th harmonics rise slightly, as the chart shows. Tuning closer to the 5th harmonic could absorb more of it.
