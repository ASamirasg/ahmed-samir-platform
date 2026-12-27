---
title: "DWDM: the multiplexer is not what made it work"
description: "Dense WDM was understood long before it ran networks. The two devices that changed it were the optical amplifier and the add/drop node, and they set the budget you design to."
category: "core-360"
tags: ["DWDM", "CWDM", "EDFA", "OADM", "OSNR", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

Every DWDM explanation starts with the multiplexer, and the multiplexer is the least interesting part. Putting many wavelengths on one fibre was understood long before DWDM became the default way to build a backbone. What turned it into a network was two other devices: the optical amplifier that carries the whole comb without converting it back to electronics, and the add/drop node that lets one wavelength get on or off in the middle of the line.

## Dense is a statement about spacing

WDM means several wavelengths on one fibre. The word in front of it says how tightly they are packed.

| | CWDM (G.694.2) | DWDM (G.694.1) |
| --- | --- | --- |
| Channel spacing | 20 nm | 100 GHz, 50 GHz (0.8 nm, 0.4 nm) |
| Band | 1271 to 1611 nm | C-band 1530 to 1565 nm, L-band 1570 to 1610 nm |
| Channels | up to 18 | about 80 in the C-band on a 50 GHz grid, roughly double with the L-band |
| Amplification | usually none | optical amplifier, one for all channels |
| Reach | short, metro and access | long haul, metro core |

The DWDM grid is anchored at 193.1 THz, and every channel is an offset from it. That anchor is why a transceiver, a multiplexer port and a management system can all agree on what "channel 34" means without being from the same vendor generation.

## The architecture, in the order the signal meets it

Transponders, one per client signal, each tuned to its own wavelength. A multiplexer, usually an arrayed waveguide grating, combines them. The line carries the composite spectrum. At an intermediate site an add/drop node takes one wavelength out and puts another in. At the far end a demultiplexer separates the comb and the receivers take their channels.

Nothing in that chain needs the client signal to be decoded in the middle. That is the whole point: the wavelength is a pipe that a client protocol rides in, and the optical layer never has to know what is inside.

## Why the amplifier decided the economics

Without amplification, every span is limited by the same loss budget as a single channel, and past a certain distance every channel has to be regenerated: received, retimed, reshaped, retransmitted, one rack unit per channel per site.

An erbium-doped fibre amplifier changes that. It amplifies the whole C-band at once, whatever the bit rate on each channel, and it does it with a pump laser at 980 or 1480 nm rather than with a full receiver and transmitter per wavelength. Single-mode fibre loses about 0.2 dB per kilometre at 1550 nm, so a terrestrial span between amplifiers is commonly around 80 km, and the amplifier replaces what would otherwise be a regeneration site full of cards.

The cost of that trick is noise. Every amplifier adds amplified spontaneous emission, and OSNR falls with every stage. An amplified link has a loss budget and a noise budget, and the noise budget is the one that decides how far a 400G channel can actually go.

## What the add/drop node adds

A pair of terminals joined by a line is a long pipe. An optical add/drop multiplexer turns it into a network: at a site in the middle, one or two wavelengths are dropped to a local client and one or two others are added, while the rest of the comb passes through untouched.

A fixed add/drop does this with filters, permanently. A reconfigurable one does it with wavelength-selective switches, under management control, which is what makes wavelength moves possible without a truck roll. That distinction, and what it does to restoration, is worth its own article.

## Where a DWDM design actually breaks

- **Noise.** Cascaded amplifiers accumulate ASE. The worst channel at the end of the chain is the design case, not the average.
- **Dispersion.** Standard single-mode fibre carries about 17 ps/(nm·km) at 1550 nm. Coherent DSP removed the compensation modules, but it did not remove the effect; it moved it into the receiver's equaliser.
- **Power and nonlinearity.** Turn every channel up and the fibre starts to behave nonlinearly. Per-channel power is a target, not a maximum.
- **Filter narrowing.** Each reconfigurable node narrows the channel a little. A wavelength crossing eight of them is not the same signal that left the transponder.
- **Patch reality.** What is connected at the optical distribution frame and what the management system believes are two different facts until someone checks.

## What to check before you light a channel

1. The grid and spacing in the channel plan match the transponders and the multiplexer ports.
2. Amplifier gain is set per span, from the measured span loss, not one figure for the whole link.
3. OSNR margin is checked at the receiver for the worst channel, after all the stages.
4. The spare channels are known: which are free, and where they can be lit.
5. Add and drop ports are recorded against the wavelengths actually patched, not the ones planned.

The acronym is the least useful thing to memorise. What decides a design is the loss and noise budget, the number of amplifier stages, and where a wavelength has to get on and off.

*Standards behind this: ITU-T G.694.1 (DWDM grid), G.694.2 (CWDM grid), G.652 (single-mode fibre), G.709 (OTN framing).*
