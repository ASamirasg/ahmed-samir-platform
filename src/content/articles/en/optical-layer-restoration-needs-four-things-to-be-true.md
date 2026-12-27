---
title: "Optical layer restoration works only when four things are true"
description: "Steerable hardware, free spectrum, a noise budget that still closes, and a control plane that can signal it. Miss one and the feature exists on paper only."
category: "core-360"
tags: ["Restoration", "ROADM", "Control plane", "OSNR", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

A dedicated 1+1 protected wavelength works, and it costs half the network. Every protected service carries a standby path that is lit, amplified and idle, waiting for a failure that may never come. For a handful of critical circuits that is the right trade. For general traffic it is a very expensive way to buy redundancy.

Restoration at the optical layer is the alternative: no dedicated standby, and the network finds a new path when it needs one. It works, but only when four things are true at once. Miss any one of them and the feature exists on paper and not in the network.

## 1. The hardware can be steered

A wavelength that has to move needs two abilities. The transponder has to retune to a different frequency, and the add/drop node has to send it out of a different line degree.

The first arrived with full-band tunable lasers: the frequency became a setting instead of an optic. The second needed add/drop architectures where the port is not tied to a wavelength and the port is not tied to a direction. In a node built from fixed filters, a restoration path that needs a different degree is a patch cord, which is to say it is not restoration.

## 2. There is spectrum on the other path

A restoration path needs a free channel on every span it crosses. On a lightly loaded network that is usually true. On a busy one it is the constraint that decides how much traffic you can actually restore, and it is invisible until the day it matters.

This is also where flexible grid earns its place: a grid that can place a channel at a finer granularity than the fixed one wastes less of the band and leaves more room for a restored path.

## 3. The optical budget still closes

The alternate path is almost always longer. More spans mean more amplifiers, and more amplifiers mean more amplified spontaneous emission and a lower optical signal-to-noise ratio at the receiver. A channel restored onto a path that closes its loss budget but not its noise budget comes up with errors, or with a link that looks up and fails under load.

Whoever plans restoration has to plan the worst case path, not the average one. That is a different calculation from the one used for the nominal route.

## 4. Something can signal it

Detection, path computation, signalling and verification need a control plane on the optical nodes and a management system that can show what happened. Without that, restoration is a procedure, and procedures run at the speed of the person on call.

The management system also owes you the honest view: which path the traffic is on now, which path was planned, and whether the two still match.

## Where the layers meet

Not every service can be restored optically. When the optical layer cannot find a path, a network with OTN switching can restore at the electrical layer instead, and a multilayer design chooses the cheaper of the two for each service. That choice is a planning decision, made once per service class, and it should be written down.

## What to check on a live network

- Which trails are restorable, and what their priority is when they compete for the same free spectrum.
- The optical margin of the restoration path for the busiest spans, not the nominal path.
- Whether the restoration path has ever been exercised. A plan that has never run is a hypothesis.
- Whether any trail is sitting on a restored path long after the failure that caused it.

Optical restoration is not a feature you switch on. It is a property of the whole design: the optics, the spectrum plan, the loss and noise budget, and the control plane. Three out of four gives you a network that promises recovery and delivers an outage with a good explanation.

*Standards and background: ITU-T G.694.1 (DWDM and flexible grid), G.798 (optical equipment functional blocks), G.8080 (control plane architecture), G.709 (OTN framing and monitoring).*
