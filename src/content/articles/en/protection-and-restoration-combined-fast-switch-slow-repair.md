---
title: "Protection and restoration combined: fast switch, slow repair, and why you need both"
description: "Sub-50 ms switching gets the traffic off the failed path. Restoration is what puts protection back, and it is the half that gets forgotten."
category: "core-360"
tags: ["Protection", "Restoration", "GMPLS", "OTN", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Protection and restoration answer the same question at different speeds, and most networks end up needing both. Protection is fast and expensive. Restoration is slow and cheap. Combining them is the attempt to get the first without paying for it everywhere.

## The sequence

A service is provisioned with an active route carrying traffic and a standby route ready beside it. When the active route fails, subnetwork connection protection switches the traffic to the standby route. That switch is the fast part: the guarantee for this kind of protection is under 50 milliseconds, because nothing has to be computed, only selected.

Then the second half starts. The service is now carrying traffic on the standby route, which means it has no protection left. A simple 1+1 scheme stops there and stays vulnerable until someone repairs the fibre. With restoration in the picture, the control plane computes a new path around the failure and signals it, and the roles swap: the route carrying traffic becomes the active route, and the newly built path becomes the standby.

The same sequence repeats for the next failure, because the restoration step re-establishes protection after each event.

## What makes it possible across layers

The networks where this matters are multi-layer: photonic equipment at layer 0 carrying wavelengths, electrical switching at layer 1 carrying the client signals. A single control plane instance coordinates both, with layer 1 routing built on tunnels that describe the layer 0 paths underneath.

That matters because the two layers can restore different things. Optics can restore a wavelength. Electrical switching can restore a client signal onto a different wavelength, or aggregate several clients onto one, which is often the cheaper answer for low-rate traffic. A design that can choose the layer per service is doing multilayer restoration; a design that always restores at one layer is leaving money or resilience on the table.

## What it costs

The standby path is dedicated capacity, so the protected portion of the network pays the 1+1 price. The restoration half costs compute and signalling, and it costs planning: the alternate path has to close its optical budget, and the control plane has to have somewhere to build it.

## What to configure, and what to test

1. The protection type on the service, and the restoration type behind it.
2. Priorities, so that when several services compete for the same free capacity the right ones win.
3. The hold-off and revert behaviour: whether the service returns to its original route after repair, and how long it waits before deciding the repair is stable.
4. A deliberate failure test, once, with the traffic on it. Watch the fast switch, then watch the restored path appear, and confirm the standby route is back in place afterwards.

Step four is the one that separates a design from a claim. A protection and restoration scheme that has never been exercised is a configuration file.

## The judgement

Protection and restoration combined is the right answer for traffic that cannot wait seconds and cannot be left unprotected after the first event. It is the wrong answer for traffic that can wait, because the dedicated path is capacity you will never use for anything else.

The useful discipline is to sort services into three groups, not two: those that need the dedicated path, those that can be restored, and those that can be left unprotected with a documented risk. Most networks have all three, and most networks write the list down only after something goes wrong.

*Standards and background: ITU-T G.808.1 (generic protection switching), G.8080 (control plane architecture), G.709 (OTN framing and monitoring), RFC 3945 (generalized multi-protocol label switching architecture).*
