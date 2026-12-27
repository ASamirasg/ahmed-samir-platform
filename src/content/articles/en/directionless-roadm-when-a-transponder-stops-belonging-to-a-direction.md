---
title: "Directionless ROADM: when a transponder stops belonging to a direction"
description: "In a directional add/drop every transponder is cabled to one line direction. Directionless removes that, and the difference shows up at 3 a.m. during a fibre cut."
category: "core-360"
tags: ["ROADM", "WSS", "DWDM", "CDC", "Restoration", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

A fibre cut at three in the morning is a routing problem. In an optical network built on fixed add/drop, it is also a driving problem: the wavelength that has to move to another direction is physically cabled to the one it was planned for, and someone has to go to the site and move it.

Directionless add/drop is the answer to that, and it is one of four letters that get said together so often that they stop being separate decisions. This is the directionless one.

## The old model: one add/drop complex per direction

Think of a node with two line directions, east and west. Each direction has its own wavelength-selective switch and its own add/drop complex. A transponder is patched into the complex of the direction its wavelength is assigned to.

Within that complex the switch is flexible. It can move the channel between ports, change its wavelength if the transponder is tunable, and be reconfigured from the management system. What it cannot do is hand the signal to the other direction, because the other direction is a different switch with different ports.

So the connection is direction-dependent. That is the definition of a directional add/drop node, and it is not a defect: it is a design that spends less on optics and more on process.

## What it costs when the fibre breaks

East is cut. The service on that wavelength has a path west. The management system can compute the new connection, but the transponder is cabled to the east complex, so the signal cannot reach the west switch. The connection is restored by a person with a patch cord.

That is a site visit, and a site visit has a travel time, a window, a risk of touching the wrong port, and a record that may or may not get updated. The restoration plan quietly depends on all of it.

## What directionless adds

One more wavelength-selective switch in the add/drop, connected to the existing one, with its output going to the multiplexer side. The transponder no longer connects to a direction. It connects to a shared pool, and the cross-connection inside the node decides which degree the signal leaves by.

The physical patch stops encoding the plan. Moving a service from east to west becomes a management action, which means it can be automated, scripted, and done at 3 a.m. by the control plane instead of by a person.

## The price is real

An extra switch stage in the add/drop path is extra insertion loss, and the add/drop chain now has to be planned with that in the budget: more amplification, a different transceiver class, or a shorter reach between nodes. Directionless also makes the connection model in the management system more complicated, not less, and it makes accurate port records more important rather than less, because the patch no longer tells you the truth by itself.

## Four letters, four separate questions

Colorless, directionless, contentionless and gridless are usually sold as one upgrade. They are four independent properties, and a node can have any combination.

| Property | The question it answers |
| --- | --- |
| Colorless | Can any add/drop port carry any wavelength? |
| Directionless | Can any add/drop port reach any line degree? |
| Contentionless | Can the same wavelength be added twice at the same time, to two different degrees? |
| Gridless | Can a channel sit anywhere on a flexible grid, not only on the fixed one? |

A colorless node that is still directional will still send someone to site after a cut, because the problem was never the wavelength, it was the degree. And a contentionless node matters only if two connections on the same wavelength have to be added at the same moment, which is a real requirement in a mesh and an unnecessary expense in a two-degree terminal.

## On a live node, check these

- Which ports are in the shared pool, and which degrees each port can reach.
- Whether a connection can be moved between degrees from the management system, tested before it is needed.
- Whether the restoration plan still assumes a re-patch that the hardware no longer requires. Plans outlive the equipment they were written for.
- Whether the add/drop loss in the design file includes the extra switch stage.

The point of directionless is not elegance. It is that the recovery path stops depending on a person being awake and near a rack.

*Standards and background: ITU-T G.694.1 (DWDM and flexible grid), G.798 (optical equipment functional blocks), G.8080 (control plane architecture).*
