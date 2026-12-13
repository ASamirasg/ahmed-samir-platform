---
title: "Upstream is shared: how a PON gives every subscriber a turn"
description: "Downstream reaches every ONU at once; upstream is a queue of turns. What the OLT schedules, what the ONU reports, and why the upload number collapses at eight in the evening."
category: "access-360"
tags: ["PON", "GPON", "DBA", "T-CONT", "upstream", "OLT", "ONU"]
pubDate: 2026-12-13
lang: "en"
featured: true
---

The two directions of a PON are not built the same way, and that difference explains most of the arguments about speed.

Downstream, the OLT sends one stream down one fibre and every ONU on that port receives all of it. Each ONU keeps the frames addressed to its own ports and throws the rest away. That is why adding subscribers to a PON port costs them nothing downstream until the port's capacity is used up.

Upstream, there is one fibre and one wavelength, and it carries one transmitter at a time. Two ONUs sending together do not slow each other down; they destroy each other's bursts. So upstream is not a stream at all. It is a sequence of turns, and the OLT hands them out.

<figure class="diagram">
<svg viewBox="0 0 360 240" role="img" aria-labelledby="pon-dir">
  <title id="pon-dir">Downstream is one stream every ONU receives; upstream is a strip of scheduled bursts</title>
  <defs>
    <marker id="ah-pon1" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L8 4 L0 8 z" fill="#9b6bff" />
    </marker>
  </defs>
  <text class="da" x="0" y="12">DOWNSTREAM · EVERY ONU RECEIVES IT</text>
  <rect x="0" y="26" width="48" height="32" rx="7" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="24" y="47" text-anchor="middle">OLT</text>
  <line x1="48" y1="42" x2="132" y2="42" stroke="#9b6bff" stroke-width="1.6" />
  <polygon points="132,30 132,54 152,42" fill="#5b21b6" stroke="#9b6bff" />
  <line x1="152" y1="42" x2="288" y2="24" stroke="#9b6bff" stroke-width="1.3" />
  <line x1="152" y1="42" x2="288" y2="46" stroke="#9b6bff" stroke-width="1.3" />
  <line x1="152" y1="42" x2="288" y2="68" stroke="#9b6bff" stroke-width="1.3" />
  <rect x="288" y="14" width="64" height="20" rx="5" fill="#101a3a" stroke="#3b4a78" />
  <text class="dm" x="320" y="28" text-anchor="middle">ONU 1</text>
  <rect x="288" y="36" width="64" height="20" rx="5" fill="#101a3a" stroke="#3b4a78" />
  <text class="dm" x="320" y="50" text-anchor="middle">ONU 2</text>
  <rect x="288" y="58" width="64" height="20" rx="5" fill="#101a3a" stroke="#3b4a78" />
  <text class="dm" x="320" y="72" text-anchor="middle">ONU 3</text>
  <text class="dm" x="0" y="98">Each ONU receives every frame and keeps</text>
  <text class="dm" x="0" y="113">only the ones addressed to its own ports.</text>
  <text class="da" x="0" y="140">UPSTREAM · ONE BURST AT A TIME</text>
  <line x1="352" y1="162" x2="14" y2="162" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-pon1)" />
  <text class="dm" x="176" y="155" text-anchor="middle">toward the OLT</text>
  <rect x="0" y="172" width="96" height="34" rx="4" fill="#5b21b6" stroke="#9b6bff" />
  <text class="dl" x="48" y="194" text-anchor="middle">ONU 1</text>
  <rect x="96" y="172" width="20" height="34" fill="#101a3a" stroke="#2a3a6a" />
  <rect x="116" y="172" width="96" height="34" rx="4" fill="#5b21b6" stroke="#9b6bff" />
  <text class="dl" x="164" y="194" text-anchor="middle">ONU 2</text>
  <rect x="212" y="172" width="20" height="34" fill="#101a3a" stroke="#2a3a6a" />
  <rect x="232" y="172" width="96" height="34" rx="4" fill="#5b21b6" stroke="#9b6bff" />
  <text class="dl" x="280" y="194" text-anchor="middle">ONU 3</text>
  <rect x="328" y="172" width="24" height="34" fill="#101a3a" stroke="#2a3a6a" />
  <text class="dm" x="0" y="226">The gaps are guard time. Two ONUs sending</text>
  <text class="dm" x="0" y="240">at once lose both bursts.</text>
</svg>
<figcaption><span class="dnum">Fig 1</span> — Downstream is a single stream that every ONU receives. Upstream is a strip of turns, one burst at a time, on one fibre.</figcaption>
</figure>

## The ONU reports before it is asked

An ONU cannot simply transmit when it has something to send, so the OLT has to know how much is waiting. Each upstream burst carries a report of the queue depth in the ONU's own containers. In GPON this is the dynamic bandwidth report sent in the header of the upstream frame.

That detail matters on site: the scheduler is not measuring the customer's traffic, it is trusting the ONU's own count. An ONU whose counters or queue mapping are wrong will report a comfortable number while the customer's traffic sits in a buffer. The symptom is upstream that is slow for one subscriber while the PON port is half idle.

## The OLT decides, and the map is the contract

From those reports the OLT builds the bandwidth map for the next frame. For every allocation identifier it writes a start time and a length. The ONU may transmit only inside its own window; outside it, the laser stays off.

A GPON frame is 125 microseconds long, and the map for the next frame is built while the current one is being used. That is why the loop below repeats thousands of times a second, and why a badly configured container shows up as a steady problem rather than an occasional glitch.

<figure class="diagram">
<svg viewBox="0 0 360 250" role="img" aria-labelledby="pon-dba">
  <title id="pon-dba">The scheduling loop: the ONU reports its queues, the OLT grants a window, the ONU transmits</title>
  <defs>
    <marker id="ah-pon2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L8 4 L0 8 z" fill="#9b6bff" />
    </marker>
  </defs>
  <rect x="0" y="10" width="160" height="46" rx="8" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="12" y="31">ONU buffers traffic</text>
  <text class="dm" x="12" y="48">one queue per T-CONT</text>
  <rect x="200" y="10" width="160" height="46" rx="8" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="212" y="31">ONU reports the queue</text>
  <text class="dm" x="212" y="48">in the burst header</text>
  <rect x="200" y="132" width="160" height="46" rx="8" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="212" y="153">OLT builds the map</text>
  <text class="dm" x="212" y="170">Alloc-ID · start · length</text>
  <rect x="0" y="132" width="160" height="46" rx="8" fill="#17264f" stroke="#7c3aed" />
  <text class="dl" x="12" y="153">ONU sends in its slot</text>
  <text class="dm" x="12" y="170">outside it, laser off</text>
  <line x1="160" y1="33" x2="196" y2="33" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-pon2)" />
  <line x1="280" y1="56" x2="280" y2="128" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-pon2)" />
  <line x1="200" y1="155" x2="164" y2="155" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-pon2)" />
  <line x1="80" y1="132" x2="80" y2="60" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-pon2)" />
  <text class="dm" x="0" y="210">One loop per 125 µs frame.</text>
  <text class="dm" x="0" y="226">Nothing is sent that the OLT did not schedule.</text>
  <text class="dm" x="0" y="242">The report is the ONU's own count.</text>
</svg>
<figcaption><span class="dnum">Fig 2</span> — The scheduling loop. The ONU reports, the OLT grants, the ONU transmits inside the grant, and the next report starts again.</figcaption>
</figure>

## Ranging: why the turns do not collide

The map counts time at the OLT, but the ONUs sit at different distances from it. A burst from a cabinet ONU arrives earlier than a burst from an ONU at the end of a long drop. Ranging measures each ONU's round trip once and gives it an equalization delay, so that every burst arrives at the OLT aligned to its own slot.

Two consequences follow. A newly connected ONU is ranged before it is allowed to carry traffic, which is why it appears on the port before it appears in service. And when an ONU is replaced, the distance has changed, so the ranging has to happen again; skipping it produces a link that reports up and drops traffic.

## The containers inside the ONU

Inside each ONU the traffic is sorted into traffic containers, and the type of container is what the scheduler promises it. Five types are defined, and the difference between them is what happens when the port is busy.

| Type | What the OLT guarantees it |
| --- | --- |
| 1 | Fixed bandwidth, allocated whether the queue is full or empty |
| 2 | Assured bandwidth, available whenever it is needed |
| 3 | Assured bandwidth plus a share of whatever is left |
| 4 | Best effort only: whatever is spare |
| 5 | All of the above in one container, each part scheduled separately |

The mistake that shows up most often is a service sold as a committed rate and configured on a best-effort container. The link tests well at ten in the morning and the customer calls at nine at night, when every other container on the port is also asking for the spare capacity.

## What the upload number actually is

The upstream line rate belongs to the PON port, not to the subscriber. A GPON port carries 1.244 Gbit/s upstream for every ONU behind it; XG-PON carries 2.5 Gbit/s and XGS-PON 10 Gbit/s, again shared. Whatever a customer measures is a share of that number, after the scheduler, after their own container limits, and after their router and Wi-Fi.

That gives a short list of reasons for a slow upload, and they are not interchangeable:

- **The port is busy.** Many ONUs asking at once; the share per subscriber falls, and it falls first for best-effort traffic.
- **The container is capped.** A rate limit on the ONU's traffic profile, applied by the OLT, looks exactly like congestion to the customer.
- **The report is wrong.** Queue mapping or counters on the ONU, so the scheduler never learns there is traffic waiting.
- **The customer's own equipment.** A router doing its own shaping, or Wi-Fi that cannot carry the upstream the line can.

## Do this next

When a subscriber reports a slow upload, run the same four checks in this order and write the numbers down:

1. Test at two times of day, one quiet and one busy, from a wired connection. If the two numbers differ, the port is sharing capacity and the case is capacity, not fault.
2. Read the ONU's upstream rate limit and its container type on the OLT. Compare the committed rate on the order with what is configured.
3. Check the PON port's upstream utilisation over the same hours as the complaint. A port that is not busy rules out congestion and points at the ONU or the customer's equipment.
4. Only then test the optical layer. A clean optical link with a slow upload is a scheduling or configuration question, and an OTDR will not find it.

The order matters: three of the four checks cost nothing, and they eliminate most of the wrong answers before anyone is sent to site.
