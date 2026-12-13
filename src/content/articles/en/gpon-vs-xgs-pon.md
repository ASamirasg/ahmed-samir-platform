---
title: "GPON vs XG(S)-PON: what actually changes"
description: "The wavelengths, rates, split ratios and loss budgets that differ between GPON and XG(S)-PON, and what stays the same on site."
category: "access-360"
tags: ["GPON", "XGS-PON", "PON", "FTTH", "OLT", "ONT"]
pubDate: 2026-12-13
lang: "en"
featured: true
---

Most "GPON vs XG-PON" comparisons list speeds and stop there. On a rollout, the speed is rarely what decides the design. What decides it is whether the existing fibre, splitters and closures can carry the new wavelength plan, and whether the loss budget still closes after you change the optics.

## The numbers that matter

| | GPON (G.984) | XG-PON (G.987) | XGS-PON (G.9807.1) |
| --- | --- | --- | --- |
| Downstream rate | 2.488 Gbit/s | 10 Gbit/s | 10 Gbit/s |
| Upstream rate | 1.244 Gbit/s | 2.5 Gbit/s | 10 Gbit/s |
| Downstream wavelength | 1490 nm | 1577 nm | 1577 nm |
| Upstream wavelength | 1310 nm | 1270 nm | 1270 nm |
| Encapsulation | GEM | XGEM | XGEM |
| Typical split | 1:32 to 1:64 | 1:64 to 1:128 | 1:64 to 1:128 |

XGS-PON is the symmetric member of the family: 10 Gbit/s in both directions. XG-PON gives 10 Gbit/s downstream but keeps the upstream at 2.5 Gbit/s. If a design needs symmetric capacity, XG-PON is not a cheaper XGS-PON; it is a different service profile.

## The same fibre, four wavelengths

The reason GPON and XG(S)-PON can share an ODN is wavelength division: GPON uses 1310/1490 nm, XG(S)-PON uses 1270/1577 nm. A coexistence element at the OLT side separates the bands, and the same feeder fibre carries both.

That is the theory. In practice, coexistence is where designs fail:

- **Splitter passband.** A splitter specified only for 1310/1490 nm may not perform to spec at 1577 nm. Check the component's wavelength range, not just its split ratio.
- **Connectors and adapters.** The same physical contact is fine, but loss at 1577 nm is not identical to 1490 nm. Measure, do not assume.
- **Existing splices.** A splice that was acceptable at 1490 nm can be marginal at 1577 nm. The bidirectional OTDR test at the new wavelength is the only honest check.

## What the loss budget does to split ratio

The loss budget is a subtraction, and the optics set both ends of it:

```
budget = OLT transmit power - ONT receiver sensitivity - margin
```

Then you subtract the fibre (about 0.35 dB/km at 1310 nm, about 0.25 dB/km at 1490 nm and above), the splitters, the connectors and the splices. If the result is negative, the split ratio or the reach has to change. This is why a design that closed at 1:64 on GPON does not automatically close at 1:64 on XGS-PON: the optics class, the splitter count and the wavelength all move at once.

Keep the margin explicit. A budget that only just closes on paper will not survive a dirty connector in a cabinet.

## What stays the same on site

A great deal, and this is the part worth telling a team that is nervous about the migration:

- The ODN is still passive: feeder, distribution, drop, splitters, closures, FATs.
- Splicing, testing and handover discipline do not change. Neither does the need for a clean as-built.
- The service model is still a VLAN-to-GEM mapping with a traffic profile behind it.
- Fault-finding still starts at the same three places: the drop, the splitter, the feeder.

What changes is the equipment at both ends, the wavelength plan, and the capacity you can sell per splitter. Those three are enough to plan for.

## A short checklist before you commit

1. Confirm the splitter and closure specification covers the new wavelength band.
2. Recalculate the loss budget with the new optics class, not the old one.
3. Decide the split ratio from the budget and the service mix, not from habit.
4. Plan coexistence at the OLT side before the first ONT is swapped.
5. Test at the new wavelength, bidirectionally, on a sample of existing spans.

If you want the full path through PON principles, service flows and OLT/ONU operations, that is what the Access 360° track covers chapter by chapter.
