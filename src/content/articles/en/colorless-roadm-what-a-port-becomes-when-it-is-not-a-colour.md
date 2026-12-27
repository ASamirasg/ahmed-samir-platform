---
title: "Colorless ROADM: what a port becomes when it is not a colour"
description: "Dedicated colour ports made a wavelength change a site visit. Colorless ports make the wavelength a software object, and move the burden onto your records."
category: "core-360"
tags: ["ROADM", "Colorless", "DWDM", "WSS", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

A multiplexer built for fixed channels has a port for every colour. Red goes in the red port, blue in the blue port, and the port label is a promise the hardware enforces.

That promise is also the reason a wavelength change used to be a site visit. The transponder could be tuned remotely long before the port could be told to accept a different colour. Tuning the laser moved the signal off the port it was patched into, and the traffic stopped.

Colorless add/drop removes the one-to-one mapping between a physical port and a wavelength. A port stops being red or blue and becomes a socket that accepts whatever the transponder is transmitting, and the wavelength can be changed as often as the plan requires.

## What it changes

**Installation stops being a matching exercise.** Any transponder can go into any add/drop port. The class of error where a correctly tuned transponder is patched into the wrong coloured port disappears, and with it a whole category of commissioning rework.

**A recolour becomes a management action.** Change the frequency on the transponder, and the port follows. No patch change, no second site visit, no coordination between two ends of a circuit to be on site at the same time.

**Automation becomes possible.** A wavelength move that needs a person at both ends cannot be part of an automated restoration path. One that needs a management command can.

## What it does not change

Colorless says nothing about direction. A colorless port that is still tied to one line degree will accept any wavelength and still cannot hand it to another direction. Those are two separate properties, bought separately, and confusing them is how a network ends up with a recolouring capability it cannot use during a fibre cut.

Colorless also says nothing about contention. One add/drop module can carry a given wavelength once. If two services need the same wavelength at the same node at the same time, colorless does not help.

## The effect on spares and records

The operational gain that gets discussed least is the one in the warehouse. When every port accepts every wavelength, a spare transponder is a spare for the whole network instead of a spare for one channel. Stock levels fall, and so does the temptation to keep a dead card because it is the only one tuned to a wavelength nobody can replace.

The cost lands on documentation. When the patch no longer encodes the wavelength, the wavelength exists only in the management system. Port maps, wavelength assignments and as-built records stop being a convenience and become the only record of what the network is doing. A colorless node with stale records is harder to operate than a colored one with stale records, because there is nothing physical left to correct the file.

## On a live node, check these

1. Recolour a test service from the management system and confirm it comes up at the far end without touching a patch.
2. Confirm the port map in the management system matches the physical patch, port by port.
3. Check that the transponders in stock can all reach the frequencies the plan uses, including the restoration frequencies.
4. Confirm which ports are colorless and which are not. Mixed shelves are normal, and the exceptions are what cause mistakes.

Colorless is a small word for a change in what a port means. Once a port is a socket rather than a colour, the wavelength becomes a software object, and everything that follows, from installation to restoration, follows from that.

*Standards and background: ITU-T G.694.1 (DWDM grid), G.709 (OTN framing), G.798 (optical equipment functional blocks).*
