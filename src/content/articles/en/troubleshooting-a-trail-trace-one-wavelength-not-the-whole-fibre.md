---
title: "Troubleshooting a trail: trace one wavelength, not the whole fibre"
description: "Total span power says the fibre is alive. Per-channel tracing says where the break is, which is the only question that matters at 2 a.m."
category: "core-360"
tags: ["DWDM", "Troubleshooting", "Per-channel monitoring", "OSNR", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Total power on a span tells you the fibre is alive. It tells you nothing about the channel that is not.

That gap is where most optical troubleshooting time is lost. The amplifier reports healthy output, the span loss looks normal, and a customer is down. What is missing is a measurement per wavelength, along the path, compared with what the design said it should be.

## What per-channel tracing gives you

A tracing feature works by writing an identifier into the wavelength at the transmitter: a small pair of numbers, encoded on the signal, that stays with that service for as long as it exists in the domain. At each board along the path that can read it, the identifier is detected again, and the optical power at that point is recorded.

The result is a table per service and per direction: every point the wavelength crossed, the measured power at that point, and the power the design expected. A wavelength that leaves its expected range is alarmed against the component where the deviation starts, not at the end of the line where someone noticed.

Two views matter:

- **The path table.** Measured against expected, point by point, for one service, in one direction.
- **The spectrum view.** The power of every wavelength passing one board, drawn as a spectrum. It replaces a field visit with an optical spectrum analyser for the ordinary question: is my channel there, and at what level.

## Direction is not a detail

Every trace is directional. A fibre that is broken in one direction, a connector that is only partly seated, a port that transmits but does not receive, all show up in one direction and not the other.

So a trace taken only in the direction that looks healthy proves almost nothing. Take both, and take them before touching anything.

## The method

1. Read the alarms at every node on the path, not only the one that reported. A loss-of-signal on a transponder and a loss-of-signal on an amplifier in the same direction are the same fault seen twice.
2. Pick the affected service and trace it in both directions.
3. Find the last point that measures what the design expected. The fault sits between that point and the first point that does not.
4. Correlate with other channels. If several channels that share a fibre are affected, the fault is on the shared fibre. If only one is, it is on the jumper that only that channel uses.
5. Only then dispatch, with the exact slot, port and jumper written down.

Step four is what turns a two-hour site visit into a ten-minute one. It is also the step most often skipped.

## The blind spot

Passive components cannot report. A filter, an interleaver, a passive splitter, a patch panel: none of them measure anything, so a trace stops at the last card that can see the light.

That leaves a stretch of fibre between the last monitored port and the transponder with no measurement in it. Correlating channels is how you narrow that stretch: a jumper used by one channel can only explain one channel, and a shared fibre explains all of them.

## What to record

- The trace, both directions, with the timestamp, before and after any change.
- The alarm list at each node, exported rather than photographed.
- Which channels share which fibre, so the correlation step is possible at 2 a.m.
- The design expectation for each point, because a measurement with nothing to compare it to is just a number.

The point of tracing is not the tool. It is that a fault gets a location instead of a description.

*Standards and background: ITU-T G.798 (optical equipment functional blocks), G.709 (OTN frame and its monitoring overhead), G.805 (transport network architecture).*
