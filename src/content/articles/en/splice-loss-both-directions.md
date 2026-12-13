---
title: "A splice is not a number: reading event loss in both directions"
description: "An OTDR reports a splice loss from one end, and the other end can disagree. Why the two readings differ, why one can even show a gain, and how to turn them into one honest figure."
category: "access-360"
tags: ["OTDR", "splice", "loss", "testing", "FTTH", "commissioning"]
pubDate: 2026-12-13
lang: "en"
---

An OTDR does not measure loss. It fires a pulse into the fibre, collects the light that scatters back on the way, and compares the level of that backscatter before an event with the level after it. The step between the two levels is what the event table calls the loss of that event.

That step carries two things at once: the real loss at the joint, and the difference in how strongly the two fibres on either side of it scatter light back toward the instrument. On a good day the second part is small. It is never zero, and on the day it matters it is larger than the loss you are trying to measure.

<figure class="diagram">
<svg viewBox="0 0 360 200" role="img" aria-labelledby="odn-events">
  <title id="odn-events">A link with connectors, a splice and a splitter, each with the loss the design allows it</title>
  <text class="da" x="0" y="13">ONE LINK, FOUR EVENTS</text>
  <rect x="0" y="70" width="44" height="36" rx="7" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="22" y="93" text-anchor="middle">OLT</text>
  <line x1="44" y1="88" x2="316" y2="88" stroke="#9b6bff" stroke-width="2" />
  <rect x="316" y="70" width="44" height="36" rx="7" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="338" y="93" text-anchor="middle">ONU</text>
  <line x1="88" y1="78" x2="88" y2="98" stroke="#ffffff" stroke-width="2.5" />
  <line x1="288" y1="78" x2="288" y2="98" stroke="#ffffff" stroke-width="2.5" />
  <rect x="156" y="80" width="8" height="16" fill="#ffffff" />
  <polygon points="232,80 232,96 248,88" fill="#5b21b6" stroke="#9b6bff" />
  <line x1="88" y1="70" x2="88" y2="54" stroke="#4a5580" stroke-dasharray="2 3" />
  <line x1="232" y1="70" x2="232" y2="54" stroke="#4a5580" stroke-dasharray="2 3" />
  <line x1="160" y1="98" x2="160" y2="112" stroke="#4a5580" stroke-dasharray="2 3" />
  <line x1="288" y1="98" x2="288" y2="112" stroke="#4a5580" stroke-dasharray="2 3" />
  <text class="dm" x="88" y="48" text-anchor="middle">connector</text>
  <text class="da" x="88" y="32" text-anchor="middle">0.5 dB</text>
  <text class="dm" x="232" y="48" text-anchor="middle">1:8 splitter</text>
  <text class="da" x="232" y="32" text-anchor="middle">10.7 dB</text>
  <text class="dm" x="160" y="126" text-anchor="middle">splice</text>
  <text class="da" x="160" y="142" text-anchor="middle">0.1 dB</text>
  <text class="dm" x="288" y="126" text-anchor="middle">connector</text>
  <text class="da" x="288" y="142" text-anchor="middle">0.5 dB</text>
  <text class="dm" x="0" y="176">The figures are the design allowance per event.</text>
  <text class="dm" x="0" y="192">The instrument measures the link that was built.</text>
</svg>
<figcaption><span class="dnum">Fig 1</span> — Four events on one link. Each has an allowance from the design; each will have a reading from the instrument, and they are not the same kind of number.</figcaption>
</figure>

## Why the same splice reads differently from each end

Two fibres joined at a splice are rarely identical. Drawing, glass composition and the way light is guided all vary slightly, and those variations change how much of the pulse's light comes back to the instrument.

If the fibre after the splice scatters back more strongly than the fibre before it, the level after the event sits higher than the real loss would put it. The reported loss comes out smaller, and if the difference is large enough the trace appears to step upward: an event with a negative loss, which engineers call a gainer. Nothing has been amplified. The instrument is comparing two different reference levels.

Read the same splice from the other end and the roles reverse. The fibre that scattered more is now the fibre before the event, so the same difference pushes the reading the other way. One direction overstates, the other understates, by roughly the same amount.

<figure class="diagram">
<svg viewBox="0 0 360 240" role="img" aria-labelledby="odn-bidir">
  <title id="odn-bidir">The same splice measured from each end, and the average that gives its real loss</title>
  <text class="da" x="0" y="13">FROM A TO B · THE STEP LOOKS LARGE</text>
  <polyline points="24,52 180,60 180,74 336,80" fill="none" stroke="#9b6bff" stroke-width="2" />
  <line x1="180" y1="60" x2="180" y2="74" stroke="#ffffff" stroke-width="1" stroke-dasharray="2 2" />
  <text class="da" x="190" y="66">+0.35 dB</text>
  <text class="dm" x="24" y="98">distance along the fibre →</text>
  <text class="da" x="0" y="134">FROM B TO A · THE SAME SPLICE SHOWS A GAIN</text>
  <polyline points="24,176 180,184 180,172 336,166" fill="none" stroke="#9b6bff" stroke-width="2" />
  <line x1="180" y1="184" x2="180" y2="172" stroke="#ffffff" stroke-width="1" stroke-dasharray="2 2" />
  <text class="da" x="196" y="158">−0.05 dB</text>
  <text class="dm" x="24" y="202">distance along the fibre →</text>
  <line x1="0" y1="212" x2="336" y2="212" stroke="#3b4a78" />
  <text class="da" x="0" y="232">Average of the two directions: 0.15 dB</text>
</svg>
<figcaption><span class="dnum">Fig 2</span> — The same joint from each end. The difference between the two readings is the backscatter of the two fibres; the average is the splice's real loss.</figcaption>
</figure>

## The average is the answer

Because the error changes sign between the two directions, adding the two readings and halving the result cancels it. That is the whole method, and it is why a single-direction event table is not a measurement of the splice: it is a measurement of the splice plus the pair of fibres it happens to join.

The practical version is to record both numbers and their average, not only the average. When a joint is argued about later, the pair shows whether the splice is marginal or whether the two fibres simply scatter differently. An average on its own cannot tell you that.

## What the single reading costs in a decision

Two mistakes follow from reading one direction, and they cost differently.

A splice that reads 0.4 dB in one direction may average 0.1 dB. Rejecting it means a crew returns to site, a closure is reopened, the splice is cut out and remade. If the joint was fine, the cost was avoidable and the new splice may be no better.

The other mistake is quieter. A splice that reads 0.05 dB in one direction may hide a real 0.3 dB joint, if the far fibre scatters strongly. It passes acceptance, it enters the as-built, and it spends the margin the design kept for ageing and for the repairs the link will need later. That is the number that comes back as a complaint two winters later.

## What the instrument cannot see at all

Some events are invisible for reasons that have nothing to do with loss. After a strong reflection the receiver is saturated and effectively blind for a short distance, so a splice sitting just behind a connector cannot be resolved no matter how the reading is averaged. The fix is not arithmetic: it is a different pulse width, or a test from the other end, where that connector is far away and no longer in front of the event.

A short pulse resolves events close together; a long pulse reaches further down the fibre. One trace cannot do both well, which is why a serious acceptance pack contains more than one trace per span, with the settings written down next to them.

Connector type matters here too. An angled contact reflects far less light back than a flat one, so the dead zone behind it is shorter. That is a property of the connector, not of the fibre, and it is one more reason the trace records which end it was taken from.

## Allowance, reading and limit

Three numbers live around every event, and they are routinely confused:

- **The allowance** is what the design reserved for that event: a figure per splice, per connector, per splitter. It belongs to the budget.
- **The reading** is what the instrument reports for the joint that was actually made, averaged over both directions. It belongs to the as-built.
- **The limit** is what the acceptance criteria say the link must achieve. It belongs to the handover.

A link can pass its limits while one event exceeds its allowance, and it can meet every allowance while the total still misses the limit. Both are normal, and neither is a reason to quote one number as if it were the other.

## Do this next

For the next span you test, do the following and keep the record with the trace:

1. Test in both directions, at the same wavelength, with the pulse settings written down beside each trace.
2. For every splice, record the two readings and the average. Do not record the average alone.
3. Compare the average with the allowance the design gave that event, and the span total with the acceptance limit. Keep the two verdicts separate.
4. Where only one direction was possible, mark the value provisional in the handover, and say which direction it came from. A provisional number that is labelled stays honest; an unlabelled one gets quoted as fact within a month.
5. Keep the traces, not only the event tables. The table is a summary, and a summary cannot be re-examined when the argument starts.
