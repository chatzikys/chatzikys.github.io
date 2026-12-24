---
title: "Voltage and Frequency Control in a Transmission Network"
description: "Studied how a transmission network keeps its voltages and frequency within limits as conventional generators are replaced."
category: "coursework"
course: "Modern Energy Systems"
tags: ["PowerFactory", "Load Flow", "Dynamic Simulation", "Frequency Control", "University Project"]
date: "Nov 2026"
status: "Complete"
image: "/projects/transmission-model.png"
imageAlt: "Single-line diagram from PowerFactory with two generators, their transformers and the nearby busbars"
imageCaption: "Part of the PowerFactory model, around generator G05, whose voltage control we studied."
imageFit: "contain"
---

**Program:** DIgSILENT PowerFactory

This was a project for the course Modern Energy Systems at Aristotle University of Thessaloniki, done in a team of three on the IEEE 39-bus test network.

## Voltage Control

We found the range of voltage settings a generator can use without breaking any limits. The range gets narrower when some lines are out of service, so we chose one setting that is safe in every case. Losing one of the lines also overloads another, and changing the voltage can't fix that.

![Bars with the allowed voltage settings of the generator, in normal operation and with each line out of service](/projects/transmission-voltage-range.png "Allowed voltage settings of the generator, in normal operation (top bar) and with one line out of service (Εκτός). Green marks the range that is safe in every case, and orange the setting we chose.")

We then added a STATCOM, a device that supports the voltage with reactive power. It takes over part of the generator's work, and its position matters. The best of the four places we tested was next to the generator's transformer.

![Bar charts comparing four places to install the STATCOM](/projects/transmission-statcom-placement.png "Four places for the STATCOM. Left: reactive power left for the generator, where lower is better. Right: lowest voltage in the network.")

## Frequency Control

We replaced conventional generators one by one with units that don't support the frequency, and simulated the same sudden increase in load each time. The frequency generally dropped further as more were replaced, until it went past its limit.

![Network frequency after the disturbance, for zero to five replaced generators](/projects/transmission-frequency.png "Frequency after the disturbance, where k is the number of replaced generators. The red dashed line is the limit.")

We then tested a synchronverter, a converter controlled to behave like a conventional generator. Virtual inertia only slowed the drop. The frequency stayed within its limit when the converter also adjusted its power to the frequency, known as droop control.

![Frequency and synchronverter power for different values of virtual inertia](/projects/transmission-inertia.png "Virtual inertia only (Hv). Top: frequency, which still passes the limit. Bottom: power of the synchronverter.")

![Frequency and synchronverter power for different droop settings](/projects/transmission-synchronverter.png "With droop control (dp). Top: frequency, which stays within the limit once droop is added. Bottom: power of the synchronverter.")
