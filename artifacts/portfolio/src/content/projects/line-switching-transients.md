---
title: "Switching Transients on Overhead Lines"
description: "Simulated the overvoltages that appear when high-voltage overhead lines are energised."
category: "coursework"
course: "Computational Methods in Energy Systems"
tags: ["ATP-EMTP", "Transients", "Overhead Lines", "Simulation", "University Project"]
date: "Dec 2026"
status: "Complete"
image: "/projects/line-switching-model.png"
imageAlt: "Circuit in ATPDraw with a source, a transformer, a switch and two parallel lines"
imageCaption: "The model in ATPDraw. From left: source, transformer, switch and the two parallel lines, from the sending end S to the open end R."
imageFit: "contain"
---

**Program:** ATP-EMTP (ATPDraw)

This was a project for the course Computational Methods in Energy Systems at Aristotle University of Thessaloniki, done in a team of three. It studies two parallel high-voltage lines that are open at the far end.

## Line Parameters

We calculated the line parameters from the geometry of the towers and conductors. As the frequency rises, the resistance increases and the inductance falls, while the capacitance stays the same. With no load, the voltage at the open end is slightly higher than at the start, which is known as the Ferranti effect.

## Comparing Line Models

We energised the lines with four different models. The simplest one (one Π circuit) misses the travelling waves, and ten Π circuits in a row overestimate the voltage and oscillate. The Bergeron model comes close to JMarti, which also changes with frequency and was the most suitable.

![Voltage at the open end after switching, calculated with four line models](/projects/line-switching-models.png "Voltage at the open end with four line models, and the first wave in detail below. Black: JMarti. Blue: Bergeron. Red: one Π circuit. Orange: ten Π circuits.")

We also checked the first wave against theory with a Bewley lattice diagram, and the peak was close to the simulation.

![First voltage wave at the open end, from theory and from simulation](/projects/line-switching-theory.png "First wave at the open end. Red: theory (Bewley). Blue: simulation (Bergeron). Grey dots: source voltage.")

## Moment of Switching

Switching at the peak of the voltage gives the highest overvoltage. Switching when the voltage crosses zero keeps it much lower. The three phases don't cross zero together, so each pole of the switch needs its own control.

![Voltage at the open end for five switching moments](/projects/line-switching-angle.png "Voltage at the open end for five switching moments, marked with dashed lines. Rows 1, 3 and 5 switch at a voltage peak, and rows 2 and 4 at zero.")

![Highest voltage at the open end against the switching angle](/projects/line-switching-peak.png "Highest voltage for each switching angle. The dotted line is the peak of the normal voltage.")
