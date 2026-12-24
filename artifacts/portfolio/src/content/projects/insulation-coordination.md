---
title: "Insulation Coordination of a Distribution Transformer"
description: "Simulating how lightning on a medium-voltage line affects a distribution transformer and its consumers, and how to protect them."
category: "coursework"
course: "Insulation Coordination and Overvoltage Protection"
tags: ["ATP-EMTP", "Python", "Lightning Overvoltages", "Surge Arresters", "University Project"]
date: "Dec 2026 – Present"
status: "In progress"
image: "/projects/insulation-model.png"
imageAlt: "Circuit in ATPDraw with the lightning source, the medium-voltage line, the transformer, the surge arresters and a consumer"
imageCaption: "The model in ATPDraw. From left: medium-voltage line with the lightning strike, transformer with its arresters, low-voltage cable and consumer 1. Consumers 2 to 5 are the same (note on the right)."
imageFit: "contain"
---

**Programs:** ATP-EMTP, with Python to run the simulations and process the results

This is a semester project for the course Insulation Coordination and Overvoltage Protection at Aristotle University of Thessaloniki, done in a team of two.

## The Problem

Lightning strikes a medium-voltage line next to a distribution transformer that supplies five consumers through a low-voltage cable. At first, the only protection is the surge arresters on the medium-voltage side of the transformer. We simulate strikes of different strength and compare the voltages at each point with what the insulation can withstand.

Without extra protection, only the strongest strike goes above the insulation level of the transformer. The critical stress there is between the phases: the strike raises the voltage of the earthing system, and the arresters of the healthy phases then conduct in reverse. The consumers go above their insulation level at much lower currents.

![Highest voltage on the medium-voltage side of the transformer against lightning current, between phases and from phase to neutral](/projects/insulation-transformer-peaks.png "Highest voltage on the transformer against lightning current. Red: between phases. Green: phase to neutral. The dashed line (BIL) is the insulation level.")

## Protecting the Consumers

We tested surge protective devices (SPDs) in different places. An SPD fully protects only the place where it is installed. The voltage at the neighbours falls clearly, but not enough in a strong strike. All the low-voltage insulation is protected only when there are SPDs everywhere. They must be Class I, the type made for direct lightning currents.

![Highest voltages at the five consumers in a strong strike, with and without SPDs](/projects/insulation-spd-comparison.png "Highest voltage at each consumer (Κατ.) in a strong strike. Red: no SPDs. Green: SPDs at the transformer and at consumers 2 and 4. Only those two stay below the insulation level, the dashed line.")

## Arrester Connecting Leads

The length of the leads that connect the medium-voltage arrester is the most important installation detail. Even a few metres raise the voltage on the transformer clearly, so they should be as short as possible.

![Voltage on the transformer for different lengths of the arrester's connecting leads](/projects/insulation-lead-length.png "Voltage on the transformer for five lead lengths, from no leads (Ερ. 3) to the longest (Περ. 4). The dashed line is its insulation level.")

## Comparing Arrester Arrangements

We compared the basic arrangement of three arresters with three alternatives. Six arresters at the transformer, or extra arresters on the nearby poles, lower the voltage at every lightning current.

![Highest voltage on the transformer against lightning current, for four arrester arrangements](/projects/insulation-arrester-layouts.png "Highest voltage between phases on the transformer, against lightning current. Black: basic. Green: six arresters. Red: Neptune. Blue: extra arresters on the nearby poles.")

We also calculated how likely each arrangement is to let the voltage go above the insulation level. The same two alternatives lower the risk a lot. The four-arrester Neptune arrangement raises it, because the phase-to-neutral voltage gets much higher, so we don't recommend it.

![Probability of going above the insulation level of the transformer, for four arrester arrangements](/projects/insulation-failure-probability.png "Probability of going above the insulation level. From left: basic, six arresters, Neptune, extra arresters on the nearby poles. Red: between phases. Orange: phase to neutral.")

## Lightning Risk

Every strike is different, so we describe its peak current and duration with a probability distribution. The two are related, and ignoring this greatly underestimates how often strong, long strikes happen. These strikes decide how much energy the arrester must absorb.

![3D plot of how likely each combination of lightning peak current and duration is, with one range marked in red](/projects/insulation-lightning-probability.png "How likely each combination of peak current and duration is. Red marks the strong, long strikes.")

## What Else Matters

**Earthing:** the worse the transformer's earthing is compared with the consumers', the more of the lightning current goes to the low-voltage side and its SPDs. The transformer needs the lowest earth resistance.

![Charge through three SPDs for five earthing scenarios](/projects/insulation-earthing.png "Charge through the SPDs at the transformer (ΜΣ) and at consumers 2 and 4, for five earthing scenarios. The dashed line is the limit of the lighter Class II devices.")

**Polarity:** negative lightning gives the highest voltage, while positive lightning puts much more energy into the arresters and SPDs.

![Voltage on the transformer over time for a positive and a negative strike](/projects/insulation-polarity.png "Voltage between phases on the transformer. Red: positive strike. Blue: negative strike. The dashed line is the insulation level.")

**Moment of the strike:** the point of the mains cycle where the strike lands barely changes the voltages, but it can almost double the charge through the transformer's SPD.

## Our Recommendations So Far

- Class I SPDs at the transformer and at every consumer
- The shortest possible connecting leads
- Low, even earthing, lowest at the transformer
- Extra arresters on the nearby poles, or six arresters where the supply is critical

The project is still in progress, so these findings may change.
