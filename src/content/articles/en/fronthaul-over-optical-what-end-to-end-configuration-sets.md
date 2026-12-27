---
title: "5G fronthaul over optical: what end-to-end configuration actually sets"
description: "Rate, frequency, loopback, in that order. The three settings that stop a lit fronthaul link from carrying a single frame, and how to check them."
category: "core-360"
tags: ["Fronthaul", "5G", "CPRI", "CWDM", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Fronthaul is the link between the baseband unit at a hub site and the radio unit at the tower. It carries a digitised radio signal on a strict timing budget, and the optical layer's job is to hand that signal from one end to the other without adding latency, jitter or a synchronisation problem of its own.

When the physical fibre is in and the optics are lit, the link still does not work until three things are configured on it, in the right order.

## The pieces

A fronthaul link starts with a **grey** interface: an uncoloured client signal on a specific line rate. To share fibre, that grey signal is converted to a **coloured** one, CWDM or DWDM, by a translator card at each end. Between the translators sits the optical layer: filters for a passive design, or an amplified and managed line system for a longer one.

The translator is where nearly all the configuration lives. Its line side carries the coloured wavelength; its client side carries the grey signal to the radio equipment. Between the two, per port pair, sits the rate.

## What end-to-end configuration actually sets

**The line rate on the port pair.** A fronthaul port pair has a configured rate that must match what the radio equipment is sending. A mismatch does not degrade the link, it stops it: the port pair comes up but no traffic passes, and the optics look perfectly healthy while it does.

**The frequency of the coloured side.** Two ends that are not on the same frequency are two ends of different links. In a passive design with filters, the frequency is also constrained by which filter port the translator is patched into.

**Any loopback left over from commissioning.** A port with a loopback still applied will happily pass traffic back to itself, which looks like a working link to anyone watching counters at one end.

## The order, and why

1. Read the rate on both ends of the port pair before changing anything. Compare them.
2. If they differ, shut the pair, set the rate, bring the pair back up. Changing the rate on a live pair is how a maintenance window becomes an outage.
3. Confirm the rate reads correctly on both ends afterwards.
4. Set or confirm the frequency on the coloured side, and confirm the filter port matches the plan.
5. Remove loopbacks on both ends and confirm the far end sees light.
6. Verify end to end with the radio equipment, not just with the optical layer. A link that is up at layer 0 and down at the radio interface is a link that is not up.

Rate first, then frequency, then loopback. Doing it in the other order means troubleshooting three variables at once, and the failure modes overlap: no light and a wrong rate both look like a dead link from a distance.

## Synchronisation is part of the link

Fronthaul carries timing as well as data, and a link that passes traffic while losing its timing reference fails in a way that is much harder to see: the radio works, the clock drifts, and the problem appears as handover failures or throughput that degrades over hours. Whatever carries the timing in a design, the optical layer has to be transparent to it, and the configuration has to leave it alone.

## What to record

- The rate configured on every port pair, both ends, at handover.
- The frequency plan and which filter port each translator uses.
- Which loopbacks were used during commissioning and that they were removed. This is worth an explicit line in the handover pack, because it is the one that gets forgotten.
- The latency and jitter budget of the optical path, for the next time someone wants to add a span.

Fronthaul failures are rarely optical. They are usually a rate that does not match, a frequency that does not match, or a loopback that nobody removed. All three are configuration, and all three are cheaper to find on a checklist than on a tower.

*Standards and background: CPRI and eCPRI interface specifications, ITU-T G.694.1 and G.694.2 (DWDM and CWDM grids), ITU-T G.8275.1 (packet-based time and phase synchronisation profile).*
