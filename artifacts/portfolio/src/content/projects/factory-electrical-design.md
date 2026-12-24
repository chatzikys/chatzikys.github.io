---
title: "Electrical Design of an Appliance Factory"
description: "Designing the electrical installation of a factory that makes metal household appliances, from the power demand to the earthing, cables and motor starting."
category: "coursework"
course: "Special Topics in Electric Power Systems"
tags: ["Electrical Installations", "Earthing", "Cable Sizing", "Short Circuit", "CAD", "University Project"]
date: "Oct 2026 – Present"
status: "In progress"
image: "/projects/factory-earthing-plan.png"
imageAlt: "Foundation plan of the factory with the earthing conductors along the foundation beams"
imageCaption: "Our foundation earthing plan. The conductor runs along the foundation beams, green marks its connections to the reinforcement, and the red codes are the connection points for the installation and the lightning protection."
imageFit: "contain"
---

This is a semester project for the course Special Topics in Electric Power Systems at Aristotle University of Thessaloniki, done in a team of three. We started from the power the factory needs from the network, with room for growth.

## Earthing

We chose a TN-S system with foundation earthing. A fault on the medium-voltage side can raise the voltage of the ground around it. Separate earths for medium and low voltage would have to be too far apart for the site, so there is one common earthing, with all metal parts bonded together.

![Ground voltage against distance from the medium-voltage earth electrode](/projects/factory-earth-potential.png "Ground voltage (blue) against distance from the medium-voltage earth. It is unsafe in the shaded area. Green: the distance needed for separate earths. Orange: the distance in the older Greek rules, which is not enough.")

## Cables

The motors are grouped into sub-panels near the centre of their load. Cables are sized for current and voltage drop, and all the lines we studied are within the limits.

![Factory floor plan with the cable routes from the main panel to the sub-panels](/projects/factory-cable-routes.png "Routes from the main panel (ΓΠΧΤ) to the sub-panels, in red. Orange: cable trays on the ceiling. Light blue: cables. Numbered circles: motors.")

![Cable routes from one sub-panel to its motors](/projects/factory-sub-panel-cables.png "From one sub-panel (ΥΠ-1) to its motors. Green: cables. Pink: floor channels.")

## Panels

We drew the single-line diagrams of the main panel and its seven motor sub-panels, with their breakers and cables.

![Single-line diagram of the main panel, with the supply and the seven motor sub-panels](/projects/factory-main-panel-motors.png "Main panel, first part: the supply from the transformer and the lines to the seven motor sub-panels (ΥΠΚ).")

![Single-line diagram of the main panel, with the five other sub-panels](/projects/factory-main-panel-services.png "Main panel, second part: the lines to the five sub-panels for lighting, sockets and other loads.")

![Single-line diagram of one motor sub-panel](/projects/factory-sub-panel-diagram.png "One motor sub-panel (ΥΠΚ-6): a switch at the supply, and a breaker for each of its five motors.")

## Short Circuits and Motor Starting

We calculated the short-circuit currents to IEC 60909, and the voltage drop when each motor starts. The motor with the largest drop gets a soft starter.

![Equivalent circuit for a short circuit at the main panel](/projects/factory-short-circuit.png "Equivalent circuit for a short circuit at the main panel (red dot). The network and transformer feed it, and so do the motors of the seven sub-panels.")

![Power circuit of a motor that starts directly](/projects/factory-direct-starter.png "Direct starting, drawn for motors 5, 6 and 7. Q1: motor protection breaker. KM1: contactor.")

![Power and control circuit of the motor with the soft starter](/projects/factory-soft-starter.png "The motor with the soft starter. F1: fuses. KM1: contactor. U1: soft starter, with its start and stop control.")

The substation and power factor correction come next.
