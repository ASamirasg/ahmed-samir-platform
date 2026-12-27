---
title: "An OTDR trace is a measurement, not a picture: the five settings that decide it"
description: "Backscatter and reflections, converted to distance by the group index. What each setting does to the trace, and why pulse width decides whether it is useful."
category: "core-360"
tags: ["OTDR", "Fibre testing", "Measurement", "FTTH", "Optical transmission"]
pubDate: 2026-12-27
lang: "en"
---

An OTDR does not photograph the fibre. It sends a pulse of light in, waits for a fraction of it to come back, and draws a line from what returns. Everything on that line is an inference from timing and level, which is why the settings matter more than the trace looks like they should.

## What is actually being measured

Two things come back. Rayleigh backscatter: a tiny fraction of the pulse that scatters off the glass itself and returns continuously along the whole length, which is what draws the sloping line. And reflections: light bouncing off a connector end-face or a mechanical splice, which draws the spikes.

Distance comes from time. The instrument knows when it sent the pulse and when the return arrived, and converts that to metres using the group index of the fibre, which is why one of the settings below changes every number on the screen.

## The four things a trace shows

- **A launch connector:** a reflection peak at zero, because the front panel connector reflects.
- **A splice:** a step down, no spike. The line drops by the splice loss and continues at the new level.
- **A connector pair:** a spike followed by a step. The spike is reflectance, the step is insertion loss, and they are different facts.
- **The end:** a large reflection at a polished end, or nothing but a noise floor if the end is terminated into a refractive-index-matching medium.

## The five settings, in the order they matter

**Index of refraction.** Default 1.5 if the fibre's real value is unknown. Every distance on the trace scales with it, so a wrong index gives distances that are consistently wrong and splices that look out of place.

**Wavelength.** 1310 and 1550 nm are the pair for single-mode acceptance, because the same span behaves differently at each. A bend or a tight connector can pass at 1310 and fail at 1550.

**Range.** Set slightly longer than the fibre under test. Too short and the trace ends before the far end; too long and the trace is squeezed into the left of the screen with less resolution to read.

**Pulse width.** This is the setting that decides whether the trace is useful. A short pulse resolves events that are close together and has less dynamic range, so it cannot see far. A long pulse reaches further and smears nearby events into one. If the span has many splices and connectors close together, go short. If it is a clean long span, go long. If the splice count is unknown, start in the middle.

**Averaging time.** The instrument averages many acquisitions to pull the trace out of the noise. Longer averaging gives a cleaner line and better sensitivity to small losses, and it costs time. On a long span, averaging is what makes a 0.1 dB difference visible at all.

## Reading the event table, not just the picture

The event table lists each event by distance, loss and reflectance. Compare it with the as-built distances: the splice you expect at 1.49 km and the one at 3.2 km should be at 1.49 km and 3.2 km, and if they are not, the difference is the finding.

Acceptance is a comparison, not a number on its own. A 0.3 dB splice in a new build and a 0.3 dB splice on a span with eight previous repairs are different results.

## Two directions, two wavelengths

Measure from both ends and at both wavelengths. A splice that reads 0.4 dB one way can read 0.1 dB the other way, and the honest figure comes from averaging the two directions. Measuring at one wavelength only tells you the span passes at that wavelength, which is not the question a link carrying 1550 nm traffic needs answered.

The trace is evidence. A trace without its settings, its direction and its wavelength is a picture.

*Standards and background: IEC 61280-4-2 (attenuation measurement of installed fibre plant with an OTDR), ITU-T G.650.1 (definitions and test methods for linear attributes of single-mode fibre).*
