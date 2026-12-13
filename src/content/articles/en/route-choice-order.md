---
title: "Why traffic takes the path it does: prefix, then preference, then metric"
description: "A router does not pick the shortest path. It picks the most specific route, breaks the tie by where the route came from, and only then compares cost."
category: "core-360"
tags: ["routing", "longest prefix match", "BGP", "OSPF", "forwarding", "core network"]
pubDate: 2026-12-13
lang: "en"
---

Almost every argument about a route that "should" go another way comes from applying the rules in the wrong order. The router is not choosing the best path in the sense an engineer means it. It is following a fixed sequence, and the sequence stops at the first step that produces a single answer.

Two tables are involved, and they are not the same table. The routing table holds what the router has learned and considers usable. The forwarding table holds the winners, the entries actually used to move packets. Everything below is about how a route gets from the first to the second.

<figure class="diagram">
<svg viewBox="0 0 360 220" role="img" aria-labelledby="rib-lpm">
  <title id="rib-lpm">Three routes to one destination address, and the most specific one that wins</title>
  <text class="da" x="0" y="13">ONE DESTINATION, THREE ROUTES</text>
  <rect x="0" y="24" width="206" height="26" rx="6" fill="#17264f" stroke="#7c3aed" />
  <text class="mono" x="10" y="42" fill="#d7dcec">destination 10.20.30.7</text>
  <rect x="0" y="62" width="300" height="30" rx="5" fill="#101a3a" stroke="#2a3a6a" />
  <text class="mono" x="10" y="82" fill="#8d97b6">10.0.0.0/8</text>
  <text class="dm" x="170" y="82">next hop A</text>
  <rect x="0" y="100" width="300" height="30" rx="5" fill="#101a3a" stroke="#2a3a6a" />
  <text class="mono" x="10" y="120" fill="#8d97b6">10.20.0.0/16</text>
  <text class="dm" x="170" y="120">next hop B</text>
  <rect x="0" y="138" width="300" height="30" rx="5" fill="#3b1f7a" stroke="#9b6bff" />
  <text class="mono" x="10" y="158" fill="#ffffff">10.20.30.0/24</text>
  <text class="dl" x="170" y="158">next hop C</text>
  <text class="dm" x="0" y="192">The /24 matches more bits, so it wins.</text>
  <text class="dm" x="0" y="208">The cost of the other two is never compared.</text>
</svg>
<figcaption><span class="dnum">Fig 1</span> — All three routes cover the destination. The router takes the one with the longest match, and the others are not in the decision at all.</figcaption>
</figure>

## Step one: the longest match wins

For every packet, the router compares the destination address against every route it holds and takes the one that matches the most leading bits. A /24 beats a /16, and a /16 beats a /8, no matter what any of them cost.

This is where most surprises come from. A more specific route learned from a source the team trusts less still wins over a summary from a source it trusts more, because trust is not consulted yet. If a host route for a single address appears in the table, it takes that address away from the summary, and it will keep it for as long as it is there.

The practical question is therefore not "which path is best" but "which routes cover this address, and which one is the most specific".

## Step two: where the route came from

When the same prefix arrives from more than one source, the router has to choose, and it uses a fixed order of trust between route sources: connected, static, then the interior protocols, then the exterior ones. Each platform numbers that order its own way, and the numbers are local to the device. The order is the part worth knowing; the numbers are the part people quote at each other.

Two consequences matter on a live network:

- A static route for a prefix will not be replaced by the same prefix learned from a routing protocol. It stays until the static is removed, or until the interface it points at goes down.
- A prefix learned from an exterior protocol does not displace the same prefix learned from an interior one, even when the exterior path looks shorter in hop count.

## Step three: the metric, inside one protocol

Only when the prefix and the source are both identical does cost come into it. The metric is whatever that protocol counts: a link cost, a hop count, a composite value. This is the step engineers usually reach for first, and it is third in line.

## Step four: equal cost

If two paths are equal after all three steps, most platforms install both and share traffic between them, per flow rather than per packet. That explains a related puzzle: two paths are in use, but one session still crosses the network on a single path, because a single flow is hashed to a single next hop.

<figure class="diagram">
<svg viewBox="0 0 360 260" role="img" aria-labelledby="rib-order">
  <title id="rib-order">The order in which a router chooses between routes</title>
  <defs>
    <marker id="ah-rib" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L8 4 L0 8 z" fill="#9b6bff" />
    </marker>
  </defs>
  <circle cx="14" cy="26" r="11" fill="#5b21b6" />
  <text class="dl" x="14" y="30" text-anchor="middle">1</text>
  <text class="dl" x="34" y="24">Longest prefix match</text>
  <text class="dm" x="34" y="41">the most specific route wins, whatever it costs</text>
  <line x1="14" y1="40" x2="14" y2="72" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-rib)" />
  <circle cx="14" cy="86" r="11" fill="#5b21b6" />
  <text class="dl" x="14" y="90" text-anchor="middle">2</text>
  <text class="dl" x="34" y="84">Route source</text>
  <text class="dm" x="34" y="101">same prefix from two sources: the local order decides</text>
  <line x1="14" y1="100" x2="14" y2="132" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-rib)" />
  <circle cx="14" cy="146" r="11" fill="#5b21b6" />
  <text class="dl" x="14" y="150" text-anchor="middle">3</text>
  <text class="dl" x="34" y="144">Metric</text>
  <text class="dm" x="34" y="161">same prefix, same source: the lower cost wins</text>
  <line x1="14" y1="160" x2="14" y2="192" stroke="#9b6bff" stroke-width="1.4" marker-end="url(#ah-rib)" />
  <circle cx="14" cy="206" r="11" fill="#5b21b6" />
  <text class="dl" x="14" y="210" text-anchor="middle">4</text>
  <text class="dl" x="34" y="204">Equal cost</text>
  <text class="dm" x="34" y="221">both paths installed, traffic shared per flow</text>
  <text class="da" x="0" y="250">Only the winner goes into the forwarding table.</text>
</svg>
<figcaption><span class="dnum">Fig 2</span> — The sequence stops at the first step that leaves one answer. Reaching step three means the first two could not decide.</figcaption>
</figure>

## Why the backup path is not in the table

A floating static route, configured to take over when the primary fails, is usually invisible in the routing table while the primary is up. That is not a fault and not a mistake in the configuration. The router holds the best route for the prefix; the backup is a candidate that becomes best only when the primary is withdrawn.

The same logic explains a common false alarm during an incident: the table looks exactly as it did yesterday, and the path is still the one everybody wanted to change. Nothing is broken. The candidate with the worse preference was never eligible.

## The return path is somebody else's decision

Forwarding is decided hop by hop, and each router makes its own choice from its own table. The path a packet takes towards a destination says nothing about the path the reply takes back, because the reply is being routed by different devices with different tables.

Asymmetry is therefore normal, and it is not by itself a fault. It becomes a problem in three specific cases: a stateful device that expects to see both directions, a policy that only allows one direction, and a measurement that quietly assumes both directions took the same path.

## What the table does not tell you

A route that is missing from the table was removed by something: a filter, a policy, a session that never established, a neighbour that never formed. The table shows the result of that decision, never the reason. When a prefix is absent, the question moves to the control plane: what should have advertised it, and did it arrive.

## Do this next

Take one destination that people say takes the wrong path, and work the sequence in order:

1. List every route that covers the address, with its prefix length. The most specific one is the one in use; stop there if there is only one.
2. If two routes have the same prefix, check their sources, then the local order of trust between those sources on that device.
3. Only then compare metrics, and only between routes from the same source.
4. Check the forwarding table, not just the routing table, to confirm which entry is actually installed.
5. Then check the return direction on the far side, as a separate question with its own answer.

Written down in that order, the answer is usually visible before anyone opens a second terminal.
