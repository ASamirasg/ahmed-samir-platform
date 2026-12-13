---
title: "VLANs and service flows on access equipment"
description: "How a subscriber's traffic is tagged, mapped and forwarded through a GPON access network, and where the common configuration mistakes sit."
category: "access-360"
tags: ["VLAN", "service flow", "GPON", "OLT", "ONU", "PPPoE"]
pubDate: 2026-12-07
lang: "en"
---

On an access network, a service is a chain of mappings. Break one link in the chain and the customer has no service, even though every device on its own looks healthy. Understanding the chain is what turns "it does not work" into a five-minute fix.

## The chain, from the customer to the uplink

1. **The ONU service interface.** The user port on the ONT/ONU is associated with a service VLAN. Traffic arriving on that port gets tagged with the VLAN ID the operator uses for that service.
2. **The GEM port mapping.** The VLAN is mapped to a GEM port on the PON. GEM is the encapsulation GPON uses to carry Ethernet frames over the optical link.
3. **The T-CONT and the traffic profile.** The GEM port belongs to a T-CONT, and the T-CONT carries the bandwidth profile: fixed, assured or best-effort. This is where upstream capacity is actually allocated.
4. **The service port on the OLT.** On the OLT side, the service port ties the PON and its GEM port to an uplink VLAN.
5. **The uplink.** The traffic leaves the OLT towards the aggregation network with the operator's VLAN, ready for the BNG or the router that terminates PPPoE or hands out DHCP.

Every step has to agree on two things: which VLAN, and which GEM port. A mismatch at any step gives the same symptom, which is why the diagnosis has to be systematic rather than a guess.

## The mistakes that account for most calls

- **VLAN mismatch between ONU and OLT.** The ONU tags the service with one VLAN and the OLT service port expects another. Nothing passes.
- **Service port missing or pointing at the wrong GEM port.** The ONU registers, the PON light is fine, and there is still no service.
- **Traffic profile too small.** The service works and then collapses under load; the profile, not the fibre, is the limit.
- **QinQ confusion.** In a QinQ deployment the outer VLAN identifies the service and the inner one identifies the subscriber. Swapping them produces a service that appears to work for one customer and breaks for the next.
- **VLAN allowed on the uplink but not on the PON**, or the reverse. The tag has to survive both.

## A diagnosis order that works

Work from the layer you can see towards the one you cannot:

1. Is the ONU registered and ranging normally? If not, it is a physical or PON-layer problem, not a VLAN problem.
2. Does the ONU have the right service VLAN on the right user port?
3. Does the OLT have a service port for that VLAN and GEM port?
4. Is the traffic profile adequate for the service sold?
5. Does the uplink carry the VLAN towards the BNG?

Only when all five are yes is it worth looking at the customer's router.

## Why this belongs in the curriculum, not in a ticket

Every one of these faults is a configuration fact that can be taught in an hour and then recognised for years. That is the argument for learning the service flow as a chain rather than as a set of commands: commands differ between platforms, the chain does not.

Chapters 03, 10, 11, 12, 13 and 16 of Access 360° cover this material: VLAN principles, PPP and PPPoE, DHCP, ONU service interfaces, VLANs and service flows on Huawei access equipment, and GPON data service configuration.
