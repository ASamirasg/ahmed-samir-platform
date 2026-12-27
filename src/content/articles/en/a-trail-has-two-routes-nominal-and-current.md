---
title: "A trail has two routes, and the gap between them is the story"
description: "Nominal route and current route on a GMPLS optical trail: what each one is, why they diverge after a failure, and what to write down before and after maintenance."
category: "core-360"
tags: ["GMPLS", "ASON", "Control plane", "Restoration", "OTN", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

In a wavelength network with a control plane, one trail has two paths: the one it was provisioned with, and the one the traffic is on right now. In a healthy network they are the same. After a failure they are not, and the difference is the most useful thing on the screen.

This is how that works in an optical network whose nodes run a GMPLS control plane, and what to record when the two paths stop matching.

## Layer 0, and what a control plane does there

Layer 0 is the wavelength layer. A trail at layer 0 is an end-to-end optical path: a client service, the transponders at each end, and the sequence of nodes, links and wavelengths in between.

With a GMPLS control plane running on the optical nodes, that path is not only a set of cross-connections typed into a management system. The nodes exchange routing and signalling information, so the network can compute a path, reserve resources along it, and reconfigure itself when a link fails. A network that does this is an automatically switched optical network; GMPLS is the protocol family that implements it.

## Nominal route and current route

When the trail is provisioned, the management system computes a nominal route and stores it. That route is a plan, and it lives in the management database.

The route the traffic is actually using is the current route, and it has to be read from the nodes at the moment you ask, because only the nodes know. That is why one of the two appears instantly and the other takes a few seconds to display: one is a database read, the other is a live query.

While nothing has failed, the two are identical, and a resource list that flags the overlap is telling you exactly that: the traffic is on the planned path.

## What happens at a failure

With source-based restoration, the backup path is not reserved in advance. It is computed when the failure is detected, from whatever capacity is free at that moment, and then signalled into place.

That is efficient: spare capacity is shared by every trail in the network rather than dedicated to one, and a network can survive several failures on the same resources. It is also slower than a protection scheme that had a path ready before the failure, and its outcome depends on what is free when the failure happens. A busy network can restore one trail onto a long path and leave the next one without a good option.

Protection and restoration are different promises. A 1+1 protected trail has a dedicated path, transmits on both, and selects at the receiver: fast, and paid for permanently in capacity. A restored trail has no dedicated path until it needs one: cheap, and slower, and its final route is decided by the network rather than by the planner. Schemes that combine the two exist, and they are a third behaviour again, not a compromise between the first two.

## Locking a link on purpose

The useful operational trick is that a failure can be simulated. Locking a link that the current route uses makes the network behave as if that link had failed: the trail reroutes, and you can watch which resources it takes, how long it takes, and whether the resulting path still has acceptable optical margin.

Doing that before planned maintenance tells you what the network will do during it, instead of finding out afterwards.

## What to record, before and after

1. The protection or restoration type configured on the trail. SBR, 1+1 and combined schemes behave differently, and the plan should say which one this trail has.
2. The nominal route, and the current route, read separately and written down separately.
3. Whether the resource list shows the traffic on the planned path or on something else.
4. After any failure or maintenance: the current route again, and whether the network has re-optimised back to the nominal one.
5. Any trail that has been running on its backup path for weeks. That is capacity and latency nobody planned, and it is invisible unless someone compares the two routes.

A trail view that shows only one path is a trail view that hides the only interesting question: is the network still doing what the design said it would?

*Standards and background: ITU-T G.8080 (architecture for the automatically switched optical network), ITU-T G.7713 (distributed call and connection management), RFC 3945 (generalized multi-protocol label switching architecture).*
