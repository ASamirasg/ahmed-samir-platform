---
title: "Contentionless ROADM: when the same wavelength has to be added twice"
description: "A shared add/drop can carry a given wavelength once. The moment two connections need it at the same node, the mesh needs a switch it did not need before."
category: "core-360"
tags: ["ROADM", "Contentionless", "CDC", "Multicast switch", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

A node is contentionless if it can add and drop the same wavelength, at the same time, in different directions. It sounds like a corner case until a mesh network tries to protect itself.

The surprise is that the old hardware did this naturally. Fixed multiplexers with a separate add/drop complex per direction could put the same wavelength into two directions at once, because each direction had its own filters and its own ports. The wavelengths never met.

## How contention appears

Collapsing those separate complexes into one shared add/drop was the whole point of a directionless node: one pool of ports, any of which can reach any degree. The consequence is that the pool can carry a given wavelength only once. If a red channel is added into the east direction, a second red channel cannot be added anywhere else from that same module.

That is contention, and it is a planning problem before it is an alarm. The service that cannot be provisioned is usually a protection path that needs the same wavelength as the working path, which is exactly the moment when a network is least able to wait for a redesign.

## Three ways to deal with it

**Accept it.** With few degrees and few channels, the chance of a collision is small, and a simple directionless node is cheaper than the alternative. Most two-degree terminals live here permanently and correctly.

**Add more add/drop modules.** Blocking applies per module, so a second module gives a second instance of every wavelength. It works, and it scales the cost with the number of simultaneous same-wavelength connections rather than with the traffic.

**Buy contentionless.** A contentionless node puts a switching stage between the transponders and the add/drop so that each connection gets its own path, and the same wavelength can be added or dropped as many times as there are ports.

## What that stage is made of

A contentionless add/drop is a chain, not a card:

- **Wavelength-selective switches** on the line side, one pair per degree: one for adding, one for dropping.
- **A fibre shuffle**: a fixed, passive cross-connect, cabled with multi-fibre connectors, that maps a pool of switch ports onto the degree switches and provides the pass-through paths.
- **A multicast switch** on the transponder side: it takes one input and makes it available to several outputs, so a single transponder can reach any degree without a dedicated path per degree.
- **Amplifier arrays** to make up the loss the switching stages add. Multicast switches and shuffles are lossy, and the array is what keeps the add/drop budget honest.

Every one of those stages adds loss and adds a component that cannot report on itself. The fibre shuffle in particular is passive: when a channel is missing, the shuffle is a suspect that produces no alarm.

## Where it bites in practice

- **Protection capacity.** A protected service whose working and protection paths both leave the same node on the same wavelength needs two instances at that node.
- **Mesh nodes with many degrees.** The more degrees, the more chances two connections collide.
- **Growth without a re-plan.** A node bought as directionless for four degrees becomes a bottleneck when it grows to eight.

## On a live node, check these

1. Provision two connections on the same wavelength into two different directions at the same time, and confirm both come up.
2. Record which wavelengths are already used twice, and where.
3. Confirm the add/drop loss in the design includes every switching stage in the chain.
4. Keep the fibre shuffle and the multicast switch in the spares list. Neither will tell you it has failed.

Contentionless is the letter of the four that gets bought last and understood least. The question it answers is narrow, but the answer is binary: either the same wavelength can be used twice at that node or it cannot, and no amount of colour or direction changes it.

*Standards and background: ITU-T G.694.1 (DWDM grid), G.798 (optical equipment functional blocks), G.709 (OTN framing).*
