---
title: "Reading an OTDR trace without guessing"
description: "How to read an event table, what a splice and a connector should look like, and when a span passes or fails against its loss budget."
category: "telecommunications"
tags: ["OTDR", "testing", "FTTH", "OSP", "commissioning"]
pubDate: 2026-12-09
lang: "en"
---

An OTDR gives you two things: a trace and an event table. The trace shows where the light went; the event table lists what it found on the way. Most commissioning arguments come from reading one without the other.

## Start with the settings, not the result

Before the trace means anything, three settings have to match the fibre under test:

- **Wavelength.** Test at the wavelength the system uses. A span that passes at 1310 nm is not automatically good at 1577 nm.
- **Pulse width.** Short pulses resolve close events but limit range; long pulses reach further but blur events together. If two splices near a closure appear as one event, the pulse is too wide.
- **Range and IOR.** The refractive index has to match the fibre, or every distance on the x-axis is wrong by a scale factor.

A trace taken with the wrong IOR will place a fault at the wrong manhole, which is worse than no trace at all.

## What the events should look like

| Event | Loss | Reflectance | What it means |
| --- | --- | --- | --- |
| Connector (mated) | about 0.3 to 0.5 dB | strong reflection | Normal at patch panels and at the ONT |
| Fusion splice | about 0.05 to 0.1 dB | no reflection | Should be invisible on the trace |
| Mechanical splice | about 0.1 to 0.3 dB | small reflection | Acceptable if within budget |
| Splitter | 3 to 20 dB depending on ratio | none | Expected loss, not a fault |
| Bend or tight cable | rising loss, often wavelength-dependent | none | Investigate the route, not the splice |
| End of fibre | final drop | strong reflection | The end of the span or a break |

A splice with a visible reflection is usually not a good fusion splice. A connector with no reflection is usually not properly mated.

## Read the span against its budget

A span passes when the measured total loss is inside the design budget with the margin still intact. Two numbers decide that:

1. **Total loss** from the trace at the system wavelength.
2. **The budget** from the design, including splitters, connectors and splices.

If total loss is inside the budget, the span passes even if one event is slightly high. If total loss is outside it, the span fails even if every individual event looks normal, which usually means the fibre is longer than the design assumed or the counts are wrong.

## The one habit that saves arguments

Test from both ends. Splice loss measured from one direction is distorted by the backscatter difference between the two fibres; the average of the two directions is the real number. Bidirectional testing also catches the case where a high-loss event in one direction reads as a gain in the other, which is physically impossible and always means a measurement problem.

Record both directions, keep the files, and attach them to the handover pack. When a client disputes a splice two years later, the trace is the only evidence that still exists.

## When the trace says "pass" and the customer says "no service"

That is not an OTDR problem. A span can pass optically and still fail at the service layer: a wrong VLAN, a misconfigured ONU, an unregistered ONT, a power issue at the customer premises. Test the layer you are actually troubleshooting before pulling the OTDR out again.

The Access 360° track covers testing and commissioning in the outside plant chapters, with the handover documentation that goes with them.
