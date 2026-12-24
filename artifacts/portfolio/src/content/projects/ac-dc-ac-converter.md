---
title: "AC/DC/AC Converter Study"
description: "Analysed and simulated a DC link between two electrical networks, and designed a filter that reduces its harmonics."
category: "coursework"
tags: ["Power Electronics", "Simulation", "Harmonics", "Filter Design", "University Project"]
date: "Feb 2026"
status: "Complete"
image: "/projects/converter-voltage.png"
imageAlt: "Voltage waveforms at the source, the connection point and the converter, showing the distortion the converter causes"
imageFit: "contain"
---

This was my individual assignment for the Power Electronics course at Aristotle University of Thessaloniki. It studies a DC link that carries power between two AC networks. Two six-pulse thyristor converters are used, one working as a rectifier and the other as an inverter.

![Simplified circuit of the two converters and the DC link between the networks](/projects/converter-circuit.png)

## Analysis and Simulation

I calculated how the converters operate, selected the thyristors and estimated the losses. I then simulated the circuit and compared the waveforms with the theory.

![Current of one phase, with the calculated and simulated waveforms drawn together](/projects/converter-line-current.png)

## Harmonics and Filter

Converters like these draw a current that isn't a clean sine wave, which distorts the voltage of the network. I analysed the harmonics with a Fourier transform in Python, then designed a passive filter for the 5th harmonic, the strongest one.

In the simulation, the filter clearly reduced the 5th harmonic and the total distortion, and brought the power factor close to one. Some of the higher harmonics rose slightly.

![Harmonic analysis of the network current without the filter](/projects/converter-harmonics-before.png)

![Harmonic analysis of the network current with the filter, where the 5th harmonic is much lower](/projects/converter-harmonics-after.png)

## Skills

- Analysing thyristor converters by calculation and simulation
- Selecting power semiconductors
- Harmonic analysis in Python
- Passive filter design
