---
title: "One channel down: how to find the jumper without pulling the wrong one"
description: "Two services dead after maintenance, everything else healthy. Tracing both directions bounds the fault, and correlating channels names the cable."
category: "core-360"
tags: ["Troubleshooting", "DWDM", "Fibre", "Operations", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Two services are down after a maintenance window on one node. Everything else in the network is healthy, the node reports nothing beyond the two loss-of-signal alarms on the affected transponders, and the obvious conclusion is that the maintenance broke something physical.

The useful question is which piece of fibre, and the answer comes from tracing the two channels rather than from pulling jumpers until something changes.

## Start with the alarms, at every node

Read all three nodes, not just the one that was worked on. In this pattern, the other two nodes are clean, which rules out a line-side problem and points at the node that was touched. It also rules out anything shared with the rest of the traffic, because a shared fault would show up on more channels than two.

## Trace both directions

Trace one affected channel in the transmit direction and then in the receive direction. This is the step that produces the answer, and it only works if both directions are read.

In the direction that is clean, every monitored point reports the power the design expects. In the other direction, the last monitored point reports the channel and the endpoint reports nothing. The fault is now bounded: it is downstream of the last board that can see the light.

## Respect the blind stretch

Between that last board and the transponder there may be two or three passive elements: a filter, an interleaver, a passive patch panel. None of them measure anything, so none of them appear in the trace and none of them raise an alarm. The fault is in that stretch, and the stretch has several jumpers in it.

## Narrow it with the other channels

This is the part that saves the site visit. For each candidate jumper, ask which other channels cross it.

- A jumper that carries only this channel, such as the one from the last filter port to the transponder, can explain one dead channel and nothing else.
- A jumper that carries every channel, such as the one between the wavelength router and the interleaver, would have taken the whole group down.

Check a few other channels on the shared jumpers. If they are all healthy, the shared jumpers are healthy, and the fault is on the one jumper only this channel uses. If several channels sharing a jumper are down, the jumper is the finding.

## What to do on site

Arrive with the slot, port and jumper written down, not with a description of the symptom. Replace that jumper, confirm the channel comes up in both directions, and re-trace to confirm the power at every point is back inside the design range.

Then write down what was found. A jumper that fails after a maintenance window is usually a jumper that was disturbed during it, and the next maintenance on that shelf should know which ports are fragile.

## The habit worth keeping

Two things turn this from a two-hour fault into a twenty-minute one: tracing in both directions every time, and having a port map that says which channels share which fibre. Neither is a tool. Both are the difference between knowing where the fault is and guessing.

*Standards and background: ITU-T G.798 (optical equipment functional blocks), G.709 (OTN framing and monitoring), G.805 (transport network architecture).*
