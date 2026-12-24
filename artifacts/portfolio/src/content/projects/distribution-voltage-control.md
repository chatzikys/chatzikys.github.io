---
title: "Voltage Control in a Distribution Network with Solar"
description: "Compared ways to keep the voltage within limits in a medium-voltage network with solar parks, over a full day."
category: "coursework"
course: "Modern Energy Systems"
tags: ["PowerFactory", "Distribution Networks", "Solar", "Voltage Control", "University Project"]
date: "Dec 2026"
status: "Complete"
image: "/projects/distribution-model.png"
imageAlt: "Diagram of the network, with the transformer on the left, the feeder with solar parks at the top and the feeder with only loads at the bottom"
imageCaption: "The network we modelled. Top: feeder with solar parks (pink). Bottom: feeder with only loads. The other colours are home (purple), commercial (orange) and industrial (green) loads."
imageFit: "contain"
---

**Program:** DIgSILENT PowerFactory

This was a project for the course Modern Energy Systems at Aristotle University of Thessaloniki, done in a team of three. The network has two feeders: one with loads and solar parks, and one with only loads.

## Solar Parks and Voltage

Solar parks raise the voltage on their feeder, while the loads lower it on the other. We found that only a few positions of the transformer's tap changer keep both within limits, and chose the one that allows the most solar power.

We then made the solar parks help through their reactive power. This removed the overvoltage on their own feeder, but lowered the voltage on the other one and increased the losses.

## A Full Day

We simulated a full day, minute by minute, with changing load and solar production. One fixed tap position wasn't enough. The voltage was too high all day, and highest at night, when the load is low.

With an automatic tap changer that controls the voltage at the substation, even the best setting left short periods outside the limits.

![Minutes outside the voltage limits and daily energy losses for eight voltage settings](/projects/distribution-setpoint.png "Control at the substation, for different voltage settings. Top: minutes outside the limits, too low in blue and too high in orange. Bottom: energy losses over the day. The shaded setting is the one we chose.")

Controlling the voltage at a point along the network worked best. It kept every node within limits all day.

![Voltage at three points of the network during the day, for the two control methods](/projects/distribution-daily-voltage.png "Voltage during the day at the substation (top), on the solar feeder (middle) and on the feeder with only loads (bottom). Blue: control at the substation. Green: control along the network.")

![Tap changer position and reactive power of the solar parks during the day, for the two control methods](/projects/distribution-tap-changer.png "Tap changer position (top) and reactive power of the solar parks (bottom), with the same colours. With control along the network, the tap changer moves during the day.")
