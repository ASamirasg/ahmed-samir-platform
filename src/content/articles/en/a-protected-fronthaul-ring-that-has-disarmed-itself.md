---
title: "A protected fronthaul ring that has quietly disarmed itself"
description: "Both spans lit, traffic flowing, protection blocked. The three settings that let a protection switch stop protecting without anyone noticing."
category: "core-360"
tags: ["Fronthaul", "Protection switching", "5G", "Operations", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

A protected fronthaul ring has a failure mode that looks like success. The traffic keeps flowing, every link is up, and the protection has quietly disarmed itself. Nobody notices until the day a fibre is cut and nothing happens.

The device responsible is the optical protection switch at each end of the ring, and what disarms it is a set of settings that no longer agree with each other.

## How the protection works

At each end of the ring there is a protection switch with one aggregated port facing the filters and two ports facing the two spans of the ring: a working side and a protection side.

In the transmit direction the signal is split onto both spans, so both are always carrying traffic. In the receive direction the switch selects one of the two, based on the alarms it sees and on how it is configured. Because selection happens at the receive end, the two ends of a ring can be on different spans without breaking traffic in one direction, which is exactly how an inconsistent configuration stays hidden.

A hub can host several protection modules, one per ring, so a single card protects several remote sites. Each remote site needs its own switch.

## What the settings decide

**Which side is working.** Each end is configured with a working side and a protection side. If the two ends disagree about which is which, the ring is still passing traffic on both spans and no longer protecting either.

**How many switches it will allow.** The switch counts its own operations, and a maximum switch count stops it switching at all once the count is reached. A ring that has switched repeatedly during a series of minor faults will eventually refuse to switch during the one that matters.

**Whether the ends are synchronised.** The two switches compare state. When they disagree, the pair raises a synchronisation alarm, which is the only warning the design gives you before the protection is useless.

## The failure pattern, in order

1. An alarm at both ends that the protection pair is not synchronised.
2. One end reporting that it is forced to the working side, the other forced to the protection side.
3. A switch count at or near its maximum, so the switch is blocked.
4. A dependent timing or packet layer raising its own alarm because the protection path it expected is not the one in use.

Traffic is still up through all four steps. That is why this fault is found during a maintenance review and not during an outage.

## What to do about it

- Read the alarms at both ends first, and read the protection state of both switches before changing either.
- Make the two ends agree on the working and protection side. Do it as a planned change, not in the middle of a fault.
- Clear forced states deliberately, and record who forced what and why.
- Reset the switch count only when you know why it climbed, otherwise you will be back at the maximum in a month.
- Then test: force a switch on one end and confirm the traffic moves and comes back, and that the count increments once.

## The operational point

Protection that has blocked itself is worse than no protection, because it comes with documentation that says the service is protected. Whatever monitoring exists should alarm on the protection state, not only on traffic, and the maintenance routine should include reading the switch counts.

A fronthaul ring is usually built for sites nobody visits. That is precisely why the state of its protection has to be visible from somewhere else.

*Standards and background: ITU-T G.808.1 (generic protection switching), G.798 (optical equipment functional blocks), G.709 (OTN framing and monitoring).*
