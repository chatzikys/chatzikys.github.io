---
title: "Pump Control Panel"
description: "Designed and built two identical motor control panels, each running two 4.8 kW pumps in alternating operation with star–delta starters."
tags: ["Motor Control", "Panel Wiring", "Star-Delta", "Industrial"]
date: "Aug 2025 – Sep 2025"
status: "Complete"
image: "/projects/pump-control-panel.jpg"
imageAlt: "Inside of one of the two pump control panels, with a star–delta starter for each pump"
imageCaption: "One of the two finished panels, with a star–delta starter for each pump."
---

I designed and built two identical motor control panels for pump applications. Each panel runs two pumps in alternating operation, with a star–delta starter for each pump to reduce starting current. The photo and schematic show one of the two panels.

## Key Data

- **Pumps per panel:** 2, in alternating operation
- **Motor rating:** 4.8 kW, 10.1 A each
- **Starting method:** star–delta (Y–Δ)
- **Thermal overload setting:** 0.58 × 10.1 A ≈ 6 A
- **Conductors:** 2.5 mm² for the power circuit, 1 or 1.5 mm² for the control circuit

## Panel Design

Each panel includes:
- **Main switch** (4-pole, 40 A) and **25 A aM fuses** at the incoming supply
- **Voltage monitoring relay** on the incoming phases
- **Three-pole K16A circuit breaker** for each pump
- **Line, star and delta contactors** for each pump, with mechanical and electrical interlocking
- **Timer relay** to control the Y–Δ transition
- **Thermal overload relay** for each motor
- **Indicator lights** for power, run, and fault status

![Power circuit schematic of the panel, showing the star–delta starters for pump 1 and pump 2](/projects/pump-power-circuit.png "Power circuit of the panel, with the star–delta starters of the two pumps.")

## Why Star–Delta

Connecting the motor windings in star (Y) during startup reduces the voltage across each winding by a factor of √3, which limits the starting current to about one-third of the direct-on-line value. Once the motor is near rated speed, the contactors switch to delta (Δ) for normal operation.

## Wiring & Assembly

Both panels were wired from scratch following all relevant standards, including:
- Proper cable sizing for the motor rating
- Numbered terminal blocks for structured wiring
- DIN rail mounting of all components

## Result

Both panels were successfully tested, demonstrating smooth startup with reduced current draw and reliable transition from star to delta configuration.
