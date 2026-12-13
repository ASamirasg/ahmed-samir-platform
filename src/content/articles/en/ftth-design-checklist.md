---
title: "What a FTTH design must deliver before the first trench"
description: "The inputs, the rules and the outputs a FTTH design has to produce so the build team can construct it without calling the designer every day."
category: "access-360"
tags: ["FTTH", "design", "ODN", "BOQ", "QGIS", "AutoCAD"]
pubDate: 2026-12-11
lang: "en"
featured: true
---

A design is not a drawing. It is an instruction set that other people will build from, price from and hand over against. If the build team has to phone the designer to find out what a symbol means, the design is not finished.

Here is what a design has to deliver, in the order the work needs it.

## 1. The coverage, address by address

The design starts from a list of who is being served, not from a map. That list has to be traceable: addresses or building IDs, the count of units per building, and the take-up assumption the client agreed to. Everything downstream, from split ratio to cable size, is derived from this list.

If the list is wrong, the design is wrong, however clean the drawing looks.

## 2. The ODN topology

Feeder, distribution and drop, with the split points named:

- Where the OLT sits and which PON ports serve which area.
- Where the primary and secondary splitters go, and the split ratio at each.
- Where the FDT and the FATs are, with their coverage areas.

The topology is where the cost lives. Moving one splitter changes the cable count, the splice count and the BOQ.

## 3. The loss budget, closed and shown

The design must show the calculation, not just the conclusion: transmit power, receiver sensitivity, margin, fibre length, splitter losses, connector and splice counts. A reviewer should be able to check the arithmetic without asking for a spreadsheet.

If the budget closes with less than about 3 dB of margin, say so in the design notes rather than letting it pass silently.

## 4. The routes, checked before they are drawn

Duct and cable routes need to be checked against reality: existing ducts where they exist, road crossings, private land, and the parts of the route that only look short on a map. Google Earth is useful for the first pass; the survey is what confirms it.

Every route carries its length and its duct occupancy, because both feed the BOQ.

## 5. The materials, counted

A design that does not produce quantities produces a procurement argument later. The BOQ should fall out of the design: cable metres by type, duct metres, closures, splitters, FATs, connectors, poles, and the civil work items.

The rule is simple: if a quantity cannot be traced back to a line on the drawing, either the drawing or the quantity is wrong.

## 6. The sheets a builder can read

One drawing per area, at a scale that shows the route and the addresses, with a legend that does not change between sheets. Splicing schematics for each closure. A fibre allocation table. A title block with revision, date and who approved it.

AutoCAD does the sheet. QGIS does the spatial design and the data behind it. The two have to agree.

## 7. The review and the release

A design goes out only after someone other than its author has checked it: topology against the coverage list, budget against the topology, quantities against the drawing. Then it is released with a revision number, and every later change gets a new one.

## The test of a finished design

Give the pack to an engineer who has never seen the area and ask them to build the first 500 metres without calling you. If they can, the design is done. If they cannot, the missing piece is usually one of the seven above, and it is cheaper to find it now than on site.

The Access 360° track covers this end to end: QGIS and AutoCAD, design inputs and rules, quantity calculation, and the practical outside plant work that follows the release to build.
