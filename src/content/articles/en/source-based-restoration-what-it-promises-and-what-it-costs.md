---
title: "Source-based restoration: what it promises, and what it quietly costs"
description: "Nothing reserved until a failure, one pool of spare spectrum for every trail, and a recovery path decided by the network. The trade is time and planning, not capacity."
category: "core-360"
tags: ["GMPLS", "Restoration", "ASON", "Survivability", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Every trail in an optical network has to survive something. The question is what you pay for that, and when.

Source-based restoration is the cheap answer, and cheap has a shape: nothing is reserved until the moment it is needed, and the path that saves the traffic is decided by the network at that moment, from whatever is free.

## The mechanism

At provisioning time the network computes a nominal route and reserves resources along it. No standby path is reserved. When a link fails, the node that detects the failure signals the source of the trail, and the source computes a new path using the resources available at that instant, then signals it into place across the nodes.

Two properties follow directly from that:

- **Spare capacity is shared.** One pool of free spectrum serves every trail in the network, instead of each trail holding a dedicated standby path it may never use.
- **Recovery can repeat.** A second failure triggers a second computation, from the state the network is in then. A dedicated protection scheme that has already switched once has nothing left to protect with.

## What it costs

Time. Detection, path computation, signalling and optical turn-up all happen after the failure, and each has a duration. Compare that with a protection scheme that has been transmitting on two paths since the service was commissioned and only has to select the better one at the receiver: that switch is measured in milliseconds, and it is paid for permanently in capacity.

There is also a subtler cost: the outcome depends on the state of the network at the moment of failure. A trail restored onto a long alternate route may close its loss budget and still arrive with less optical margin than the design allowed, and nobody planned that path. Restoration gives you a route; it does not give you the route you designed.

## What has to be true first

Restoration at the optical layer is not a software setting on its own. It needs:

1. **Hardware that can be reconfigured remotely.** A transponder that can retune to another wavelength, and an add/drop that can send it to any line degree. Without both, the computed path cannot be reached.
2. **Free spectrum on the alternate route.** A path with no available channel is not a path.
3. **An optical budget that still closes.** The alternate route is usually longer: more spans, more amplifiers, lower optical signal-to-noise ratio at the receiver. A restore that lights the channel but misses the OSNR requirement is a slow outage.
4. **A control plane that can signal it.** Nodes that exchange routing and signalling information, and a management system that can show you what the network actually did.

## The four options, side by side

| Scheme | Standby capacity | Recovery time | Survives a second failure |
| --- | --- | --- | --- |
| Unprotected | none | none | no |
| 1+1 protection | dedicated, 50% of the service capacity | milliseconds, select at the receiver | only while the standby path is intact |
| Source-based restoration | shared pool, reserved on failure | seconds, computed after the failure | yes, recomputed each time |
| Protection and restoration combined | dedicated path plus shared pool | fast switch, then repair | yes |

None of these is better in the abstract. A hospital link and a backhaul link between two small towns do not deserve the same answer, and the cost difference between them is roughly the capacity column.

## Operating it

- Know which trails are restorable and which are not. The list exists in the management system; the field team usually does not have it.
- Test the behaviour before you need it: lock a link that the current route uses and watch where the trail goes, how long it takes, and what the alternate path's optical margin looks like.
- Watch for trails sitting on a restored path weeks after the event. They work, and they are running on capacity and latency nobody planned.
- Record the restoration priorities. When several trails compete for the same free spectrum, the order is a decision someone made, and it should be findable.

Restoration is a trade: you stop paying in capacity and start paying in time and in planning discipline. That is a good trade for a lot of traffic. It is a bad trade for traffic that cannot wait seconds, and the design should say which is which.

*Standards and background: ITU-T G.8080 (architecture for the automatically switched optical network), ITU-T G.7713 (distributed call and connection management), RFC 3945 (generalized multi-protocol label switching architecture).*
