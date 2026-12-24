---
title: "Lightning Protection Study"
description: "Designed the lightning and surge protection for a shopping centre with rooftop solar and EV chargers, following ELOT EN IEC 62305."
category: "coursework"
course: "Lightning Protection and Earthing Systems"
tags: ["Lightning Protection", "Earthing", "Surge Protection", "IEC 62305", "University Project"]
date: "Jun 2026"
status: "Complete"
image: "/projects/lightning-protection-3d.png"
imageAlt: "3D view of the zone protected by the air-termination rods over the building and the ground-mounted solar panels"
imageCaption: "Zone protected by the rods, over the building and the ground-mounted solar panels."
imageFit: "contain"
---

This was my individual semester project for the course Lightning Protection and Earthing Systems at Aristotle University of Thessaloniki. It covers a shopping centre planned for an exposed hilltop in Corfu, with solar panels on the roof and on the ground, charging stations for electric vehicles and outdoor lighting. I took it from the risk assessment to the drawings, the technical description and the list of materials.

[Read the full study (PDF, in Greek)](/projects/lightning-protection-study.pdf)

![3D model of the shopping centre with solar panels on the roof and on the ground, and a line of chargers and lighting masts around the parking area](/projects/lightning-protection-site-model.png "Model of the site: the building, the solar panels on the roof and on the ground, the chargers in red and the lighting masts.")

## Risk Assessment

I assessed the risk with RAPAL, a tool developed at the university's High Voltage Laboratory. Because the site has several parts of different heights, I drew the area that collects lightning strikes in CAD instead of using a simple formula.

- Without protection, both the risk and the expected frequency of damage were above the tolerable limits.
- Almost all of the risk came from direct strikes, mainly the danger to people outdoors.
- The overhead medium-voltage supply was enough to exceed the risk limit by itself.
- With the protection I designed, both results fall below the limits.

![Plan of the site with the collection area for direct strikes hatched in red around the building, the solar panels, the chargers and the lighting masts](/projects/lightning-protection-collection-area.png "Collection area for direct strikes, hatched in red.")

## External Protection

I split the site into three zones and chose the method that suited each one.

**Building and rooftop solar panels.** I spaced the rods on the highest roof with the rolling sphere method, so that the sphere never touches the panels. The front of the building needed more cover, so I added short rods on the lowest roofs. The lower roofs also have a mesh of conductors.

![3D view of the protected zone as a surface held up by the rods, above the solar panels on the roof](/projects/lightning-protection-roof-zone.png "Zone protected by the rods on the roof. The solar panels stay below it.")

![Side view of the building with the rolling sphere touching the rods, and the protected area hatched in green](/projects/lightning-protection-rolling-sphere.png "Rolling sphere method in side view. The hatched green area is protected.")

**Ground-mounted solar panels.** The rods on the roof protect only part of this area. I added rods next to the panels, and together they cover all of it, as the first picture on this page shows.

![3D view of the zone protected by the roof rods alone, with the outer ends of the ground-mounted solar panels sticking out of it](/projects/lightning-protection-ground-pv-before.png "Protection from the roof rods alone. The outer ends of the ground-mounted panels stick out of the zone.")

**Chargers and lighting masts.** The metal masts work as natural air terminations. I checked with the protection angle method that they also cover the chargers.

![3D view of overlapping cones around the lighting masts, with the chargers inside them](/projects/lightning-protection-masts-zone.png "Zone protected by the lighting masts, with the chargers inside it.")

![Plan of the air-termination system, with the rods on the main roof in red, on the lower roofs in orange and by the ground-mounted solar panels in green, and the lighting masts in blue](/projects/lightning-protection-layout.png "Plan of the rods: main roof in red, lower roofs in orange, ground-mounted solar panels in green. The lighting masts are in blue.")

## Earthing and Bonding

The down conductors run inside the concrete columns and connect to the reinforcement. The building uses foundation earthing. The solar panels on the ground and the outdoor areas have their own earthing, and all three are connected into one system. The calculated earth resistance was well below the recommended limit in every zone.

I also checked the separation distances. They are met on the roof, on the ground and at the lighting masts. Near the down conductors, metal parts that come too close have to be bonded.

![Plan of the earthing system, with the foundation earthing of the building in red and the outdoor earthing in green](/projects/lightning-protection-earthing.png "Plan of the earthing: foundation earthing in red, outdoor earthing in green. The dense red grid is under the substation.")

## Surge Protection

I divided the installation into lightning protection zones and placed surge protective devices (SPDs) where the lines cross from one zone to the next. The devices are coordinated, so that the first ones take most of the energy and the next ones protect the equipment.

![Diagram of the lightning protection zones, from the exposed area outside to the server room, with circles where lines are bonded directly or through SPDs](/projects/lightning-protection-lpz.png "Lightning protection zones, from outdoors (LPZ 0) to the server room (LPZ 2). The circles are bonding points, direct or through SPDs.")

- **Medium-voltage supply and low-voltage boards:** surge arresters at the transformer, SPDs in the main board, and more SPDs in distant sub-boards.

![Single-line diagram with surge arresters before the transformer and SPDs in the main low-voltage board and in a sub-board](/projects/lightning-protection-spd-boards.png "Protection from the transformer to the main low-voltage board and the sub-boards.")

- **Solar panels:** SPDs on the DC and AC sides of the inverters and on their communication lines. Long cable runs get extra devices.

![Diagram of a solar installation with SPDs on the AC and DC sides of the inverter and near the panels, all connected to bonding bars](/projects/lightning-protection-spd-pv.png "Protection of the solar panels, on both sides of the inverter.")

- **Server room:** a bonding mesh for all metal parts, with SPDs on the power and data lines.
- **Vehicle chargers and outdoor lighting:** SPDs at the converter station, at the chargers and on the masts where needed, with the cables inside earthed metal conduits.
