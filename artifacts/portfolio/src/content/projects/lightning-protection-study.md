---
title: "Lightning Protection Study"
description: "Designed the lightning and surge protection for a shopping centre with rooftop solar and EV chargers, following ELOT EN IEC 62305."
tags: ["Lightning Protection", "Earthing", "Surge Protection", "IEC 62305", "University Project"]
date: "Jun 2026"
status: "Complete"
image: "/projects/lightning-protection-3d.png"
imageAlt: "3D view of the zone protected by the air-termination rods over the building and the ground-mounted solar panels"
imageFit: "contain"
---

This was my individual semester project for the course Lightning Protection and Earthing Systems at Aristotle University of Thessaloniki. The building is a shopping centre planned for an exposed hilltop in Corfu, with solar panels on the roof and on the ground, and charging stations for electric vehicles.

## Result

I calculated the risk with RAPAL, a risk assessment tool developed at the university's High Voltage Laboratory:

- **Without protection:** 3.2 × 10⁻², far above the tolerable limit of 10⁻⁵
- **With the proposed protection:** 7.4 × 10⁻⁶, below the limit

## External Protection

The external system is designed to protection level III. I placed the rods with the rolling sphere method, using a 45 m radius, and checked the lighting masts with the protection angle method.

- **Main roof:** ten 2 m rods, 12 m apart along the building
- **Lower roofs:** four 0.3 m rods and a mesh of conductors
- **Ground-mounted solar panels:** seven 3 m rods
- **Earthing:** foundation earthing for the building, connected to the earthing of the solar panels and the outdoor areas

![Side view of the building with the rolling sphere touching the rods, and the protected area hatched in green](/projects/lightning-protection-rolling-sphere.png)

![Plan of the air-termination system, with 2 m rods in red, 0.3 m rods in orange, 3 m rods in green and lighting masts in blue](/projects/lightning-protection-layout.png)

## Surge Protection

The surge protection is designed to the stricter level II. I selected coordinated surge protective devices for:

- the medium-voltage supply and the low-voltage boards
- the server room, for both power and data lines
- the solar panels, on the DC and AC sides
- the vehicle chargers and outdoor lighting

The study also includes separation distances, equipotential bonding, a technical description and a list of materials.
