---
title: "Power Electronics Study"
description: "Analysed and simulated an AC/DC/AC converter link between two networks, including thyristor selection, losses and harmonic filtering."
category: "coursework"
course: "Power Electronics"
tags: ["Power Electronics", "PSIM", "AC/DC/AC Converters", "Thyristors", "Harmonics", "University Project"]
date: "Feb 2026"
status: "Complete"
image: "/projects/converter-model.png"
imageAlt: "Simulation circuit in PSIM with the two converters, the DC link, the control circuits and the filter"
imageCaption: "The simulation model in PSIM. Top: the two networks, the two converters and the DC link between them. Below: the control circuits and the harmonic filter."
imageFit: "contain"
---

**Programs:** PSIM for the simulation, Python for the harmonic analysis

This was my individual assignment for the Power Electronics course at Aristotle University of Thessaloniki. It studies an AC/DC/AC converter link, where a DC link carries power between two AC networks. Two six-pulse thyristor converters are used, one working as a rectifier and the other as an inverter.

![Simplified circuit of the two converters and the DC link between the networks](/projects/converter-circuit.png "Simplified circuit of the two converters and the DC link.")

## Operation

I calculated the firing, commutation and extinction angles of the converters, and the simulation confirmed them. The power can also flow the other way. The current in the DC link keeps its direction, and only the firing angles change.

![Current of one phase, with the calculated and simulated waveforms drawn together](/projects/converter-line-current.png "Current of one phase, calculated and simulated.")

## Thyristors and Cooling

I selected the thyristors from their voltage and current, then estimated their losses. The heat sink they need can only be cooled with forced air.

## Harmonics and Filter

Converters like these draw a current that isn't a clean sine wave, which distorts the voltages of both networks.

![Voltages at the source, at the connection point and at the converter, showing the distortion the converter causes](/projects/converter-voltage.png "Voltages at the source, at the connection point and at the converter. The distortion grows closer to the converter.")

I analysed the harmonics with a Fourier transform, then designed a passive filter for the 5th harmonic, the strongest one. In the simulation, the filter clearly reduced the 5th harmonic, the total distortion and the reactive power, and brought the power factor close to one. Some of the higher harmonics rose slightly.

![Harmonic analysis of the network current without the filter](/projects/converter-harmonics-before.png "Harmonics of the network current without the filter.")

![Harmonic analysis of the network current with the filter, where the 5th harmonic is much lower](/projects/converter-harmonics-after.png "With the filter, the 5th harmonic is much lower.")

## Skills

- Analysing thyristor converters by calculation and simulation
- Selecting power semiconductors
- Harmonic analysis in Python
- Passive filter design
