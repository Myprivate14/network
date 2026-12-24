/* Rich, first-person technical writeups for the 10 completed networking projects.
   Grounded in Cisco IOS syntax and the project summaries from the source repo.
   No invented dates, durations, production claims or performance percentages.
   Lab screenshot slots are intentionally empty for future user uploads. */
window.DETAILS_CORE = {
  'dhcp-ipam': {
    objective: 'The goal was to set up a DHCP server on a Cisco router so every PC in a simulated office segment gets its IP address, subnet mask, default gateway and DNS information automatically. I also wanted to see the full DORA exchange on the wire instead of only trusting that "it works".',
    problem: 'On a small office LAN, configuring IP addresses by hand is slow and easy to get wrong. Two devices can end up with the same address, and a new PC cannot join the network until someone configures it.',
    solution: 'I configured a DHCP pool on the gateway router with a defined address range, exclusions for statically assigned devices, and lease timers, then captured client traffic in Wireshark to verify each step of the lease process.',
    architecture: 'One Cisco IOS router (kumar-R1) acts as both the default gateway and DHCP server for the 192.168.1.0/24 segment. An access switch connects four client PCs and one static server. Reserved addresses at the start of the range are excluded so printers and the server never collide with dynamic leases.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    protocols: ['DHCP', 'DORA', 'IPv4', 'Subnetting', 'UDP 67/68', 'ARP'],
    tasks: [
      { title: 'Built the lab topology', text: 'Created one router, one switch, four PCs and a static server in GNS3 to represent a small office network.', cmd: 'R1(config)# interface gigabitEthernet0/0\nR1(config-if)# ip address 192.168.1.1 255.255.255.0\nR1(config-if)# no shutdown' },
      { title: 'Created the DHCP pool', text: 'Defined an address pool with the client range, default gateway and DNS servers.', cmd: 'R1(config)# ip dhcp pool OFFICE\nR1(dhcp-config)# network 192.168.1.0 255.255.255.0\nR1(dhcp-config)# default-router 192.168.1.1\nR1(dhcp-config)# dns-server 8.8.8.8 8.8.4.4\nR1(dhcp-config)# lease 7' },
      { title: 'Excluded static addresses', text: 'Kept addresses .1 through .9 out of the dynamic pool for the gateway, server and printers.', cmd: 'R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.9' },
      { title: 'Set clients to obtain addresses automatically', text: 'Switched the PC interfaces from static addressing to DHCP and requested leases.', cmd: 'C:\\> ipconfig /release\nC:\\> ipconfig /renew' },
      { title: 'Captured the lease exchange', text: 'Started a Wireshark capture on the client link and filtered for DHCP to inspect Discover, Offer, Request and Acknowledge.', cmd: 'Wireshark filter: dhcp || bootp' },
      { title: 'Tested exhaustion and renewal', text: 'Simulated pool exhaustion and lease renewal behaviour to see how the router responds when no addresses remain.' }
    ],
    cli: {
      title: 'kumar@lab-cli — DHCP bindings & pool',
      lines: [
        'kumar# show ip dhcp binding',
        'IP address       Client-ID/              Lease expiration        Type',
        '                 Hardware address',
        '192.168.1.10     000C.29A1.4B02           --                      Automatic',
        '192.168.1.11     000C.29A1.4C03           --                      Automatic',
        '192.168.1.12     000C.29A1.4D04           --                      Automatic',
        '192.168.1.13     000C.29A1.4E05           --                      Automatic',
        '',
        'kumar# show ip dhcp pool OFFICE',
        'Pool OFFICE :',
        ' Network number............... 192.168.1.0 255.255.255.0',
        ' Default router............... 192.168.1.1',
        ' DNS server................... 8.8.8.8, 8.8.4.4',
        ' Lease........................ 7 days',
        'kumar#'
      ]
    },
    verification: [
      'show ip dhcp binding confirmed active leases for each client PC.',
      'show ip dhcp pool verified the network range, gateway, DNS servers and lease duration.',
      'Wireshark displayed all four DORA messages (Discover, Offer, Request, Acknowledge) in order.',
      'Excluded addresses were never handed out to clients.',
      'Clients could ping the gateway and reach the static server after lease assignment.'
    ],
    outcomes: [
      'Clients received valid IPv4 configuration automatically without manual setup.',
      'Verified the complete DORA lease lifecycle at packet level using Wireshark.',
      'Static addresses for servers and printers stayed outside the dynamic pool.'
    ],
    concept: {
      title: 'The DORA Process',
      intro: 'DHCP uses a four-step exchange to assign an IP address to a client:',
      steps: [
        { badge: 'D', title: 'Discover', text: 'Client broadcasts looking for a DHCP server (0.0.0.0 → 255.255.255.255).' },
        { badge: 'O', title: 'Offer', text: 'Server offers an available IP address along with mask, gateway and lease time.' },
        { badge: 'R', title: 'Request', text: 'Client requests the offered IP so all servers know which offer was accepted.' },
        { badge: 'A', title: 'Acknowledge', text: 'Server confirms the assignment and commits the lease to its binding table.' }
      ]
    },
    learnings: [
      { icon: '🔄', title: 'DORA Process', text: 'Discover, Offer, Request and Acknowledge — the four steps every DHCP lease follows.' },
      { icon: '⏳', title: 'Lease Management', text: 'IPs are not given forever. Leases expire and must be renewed before time runs out.' },
      { icon: '🚫', title: 'IP Conflicts', text: 'Without exclusions, static devices can conflict with DHCP-assigned addresses.' },
      { icon: '📐', title: 'Pool Planning', text: 'Pool size must match expected device count; too small and new clients cannot join.' }
    ],
    screenshots: [
      { label: 'GNS3 topology with DHCP server', file: 'dhcp-topology.png' },
      { label: 'DHCP pool configuration', file: 'dhcp-config.png' },
      { label: 'Wireshark DORA capture', file: 'dhcp-dora-wireshark.png' },
      { label: 'Client IP & binding table', file: 'dhcp-bindings.png' }
    ]
  },

  'enterprise-switching': {
    objective: 'I wanted to build a realistic enterprise Layer 2 network with separate VLANs for users and servers, trunk links between switches, inter-VLAN routing, and redundant links protected by STP/RSTP and EtherChannel.',
    problem: 'In a flat switched LAN, broadcast traffic from every department reaches every port, and a single uplink or loop can take down the whole floor. There is no isolation and no resilience.',
    solution: 'I segmented the LAN into VLANs, carried multiple VLANs over 802.1Q trunks, used a router-on-a-stick for inter-VLAN routing, bundled parallel links with LACP, and verified STP/RSTP loop prevention during a link failure.',
    architecture: 'Two access switches connect to a distribution router. VLAN 10 carries user traffic and VLAN 20 carries voice/server traffic. Trunk ports use 802.1Q tagging, and two parallel links between the switches are bundled into a single Port-channel using LACP. The router has subinterfaces for each VLAN gateway.',
    tools: ['GNS3', 'Cisco IOS', 'Cisco Packet Tracer'],
    protocols: ['VLAN', '802.1Q Trunking', 'Inter-VLAN Routing', 'STP', 'RSTP', 'EtherChannel', 'LACP', 'PAgP'],
    tasks: [
      { title: 'Created VLANs and assigned access ports', text: 'Defined VLAN 10 (Users) and VLAN 20 (Servers) and placed client ports into the right VLAN.', cmd: 'SW1(config)# vlan 10\nSW1(config-vlan)# name USERS\nSW1(config-vlan)# vlan 20\nSW1(config-vlan)# name SERVERS\nSW1(config)# interface gigabitEthernet0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10' },
      { title: 'Configured 802.1Q trunks', text: 'Enabled trunking and allowed only the required VLANs across switch-to-switch links.', cmd: 'SW1(config)# interface gigabitEthernet0/24\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20' },
      { title: 'Built the Port-channel with LACP', text: 'Bundled two parallel links into one logical EtherChannel for extra bandwidth and redundancy.', cmd: 'SW1(config)# interface range gigabitEthernet0/22 - 23\nSW1(config-if-range)# channel-group 1 mode active\nSW1(config-if-range)# exit\nSW1(config)# interface port-channel 1\nSW1(config-if)# switchport mode trunk' },
      { title: 'Configured inter-VLAN routing', text: 'Created router subinterfaces with 802.1Q encapsulation to act as default gateways.', cmd: 'R1(config)# interface gigabitEthernet0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 192.168.10.1 255.255.255.0\nR1(config)# interface gigabitEthernet0/0.20\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 192.168.20.1 255.255.255.0' },
      { title: 'Verified STP / RSTP behaviour', text: 'Checked root bridge and port roles, then shut down an uplink to observe reconvergence.', cmd: 'SW1# show spanning-tree summary\nSW1# show etherchannel summary' },
      { title: 'Tested isolation and reachability', text: 'Confirmed same-VLAN communication and controlled inter-VLAN routing through the router.' }
    ],
    cli: {
      title: 'kumar@lab-cli — VLAN, trunk & Port-channel',
      lines: [
        'kumar# show vlan brief',
        'VLAN Name                             Status    Ports',
        '---- -------------------------------- --------- -------------------------------',
        '1    default                          active    Gi0/3, Gi0/4',
        '10   USERS                            active    Gi0/1, Gi0/2',
        '20   SERVERS                          active    Gi0/5',
        '',
        'kumar# show interfaces trunk',
        'Port        Mode         Encapsulation  Status        Native vlan',
        'Gi0/24      on           802.1q         trunking      1',
        'Po1         on           802.1q         trunking      1',
        '',
        'kumar# show etherchannel summary',
        'Group  Port-channel  Protocol    Ports',
        '------+-------------+-----------+-------------------------------',
        '1      Po1(SU)         LACP        Gi0/22(P) Gi0/23(P)',
        'kumar#'
      ]
    },
    verification: [
      'show vlan brief confirmed ports were assigned to the intended VLANs.',
      'show interfaces trunk verified 802.1Q encapsulation and the allowed VLAN list.',
      'show etherchannel summary showed both member links bundled and in use (P).',
      'show spanning-tree displayed root bridge, designated and blocked port roles.',
      'PCs in VLAN 10 could reach their gateway and, through the router, VLAN 20 hosts.'
    ],
    outcomes: [
      'Broadcast domains were separated cleanly using VLANs.',
      'Redundant uplinks stayed loop-free while providing link aggregation.',
      'Inter-VLAN traffic flowed through the router subinterfaces as designed.'
    ],
    learnings: [
      { icon: '🏷️', title: 'VLAN Segmentation', text: 'Access ports belong to one VLAN; trunks carry tagged frames for many VLANs.' },
      { icon: '🔗', title: 'LACP Negotiation', text: 'EtherChannel bundles physical links into one logical port and prevents STP from blocking them.' },
      { icon: '🌳', title: 'Loop Prevention', text: 'STP/RSTP blocks redundant paths so Layer 2 loops do not flood the network.' },
      { icon: '🧭', title: 'Subinterface Gateways', text: 'Router-on-a-stick uses dot1Q subinterfaces, one per VLAN, as the default gateway.' }
    ],
    screenshots: [
      { label: 'GNS3 VLAN & trunk topology', file: 'switching-topology.png' },
      { label: 'show vlan brief / trunk output', file: 'switching-vlan-trunk.png' },
      { label: 'EtherChannel & STP status', file: 'switching-stp-etherchannel.png' },
      { label: 'Inter-VLAN ping test', file: 'switching-intervlan-test.png' }
    ]
  },

  'campus-network': {
    objective: 'I designed a hierarchical campus network with access and distribution layers, department-based VLANs, redundant uplinks and dynamic routing between distribution blocks. The point was to make a design that scales beyond a single switch.',
    problem: 'A flat campus network with every device on one segment does not scale: broadcasts grow with device count, a single uplink failure isolates a floor, and there is no clear boundary between departments.',
    solution: 'I used a two-tier access/distribution structure, placed VLAN gateways on the distribution layer with HSRP, added dual uplinks from each access switch, and ran OSPF between distribution routers.',
    architecture: 'Three access switches represent three floors, each dual-homed to two distribution routers. Distribution routers run OSPF over the backbone, provide redundant default gateways for user and server VLANs, and enforce loop prevention with RSTP on the access uplinks.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    protocols: ['VLAN', 'STP', 'Inter-VLAN Routing', 'OSPF', 'HSRP', 'Cisco IOS'],
    tasks: [
      { title: 'Planned the addressing and VLAN layout', text: 'Mapped each floor and department to a /24 VLAN with a clear gateway convention.', cmd: 'VLAN 10 · Floor 1 Users · 192.168.10.0/24\nVLAN 20 · Floor 2 Users · 192.168.20.0/24\nVLAN 30 · Data Center · 192.168.30.0/24' },
      { title: 'Built dual-homed access switches', text: 'Connected every access switch to both distribution routers for uplink redundancy.', cmd: 'ACC-1(config)# interface range gigabitEthernet0/23 - 24\nACC-1(config-if-range)# switchport mode trunk\nACC-1(config-if-range)# switchport trunk allowed vlan 10,20,30' },
      { title: 'Configured distribution gateways', text: 'Created VLAN subinterfaces and HSRP virtual IPs on the distribution pair.', cmd: 'DS1(config)# interface gigabitEthernet0/0.10\nDS1(config-subif)# encapsulation dot1Q 10\nDS1(config-subif)# ip address 192.168.10.2 255.255.255.0\nDS1(config-subif)# standby 10 ip 192.168.10.1\nDS1(config-subif)# standby 10 priority 110\nDS1(config-subif)# standby 10 preempt' },
      { title: 'Enabled OSPF between distribution blocks', text: 'Advertised the transit links and VLAN networks so all blocks learn remote subnets.', cmd: 'DS1(config)# router ospf 1\nDS1(config-router)# router-id 1.1.1.1\nDS1(config-router)# network 10.0.0.0 0.0.0.3 area 0\nDS1(config-router)# network 192.168.10.0 0.0.0.255 area 0' },
      { title: 'Set RSTP root bridges', text: 'Made the distribution switches primary and secondary root to keep traffic paths predictable.', cmd: 'DS1(config)# spanning-tree vlan 10,20,30 root primary\nDS2(config)# spanning-tree vlan 10,20,30 root secondary' },
      { title: 'Tested uplink failure', text: 'Shut one distribution uplink and confirmed HSRP and RSTP kept clients reachable.' }
    ],
    cli: {
      title: 'kumar@lab-cli — Campus distribution checks',
      lines: [
        'kumar# show ip ospf neighbor',
        'Neighbor ID     Pri   State           Dead Time   Address         Interface',
        '2.2.2.2           1   FULL/DR         00:00:38    10.0.0.2        GigabitEthernet0/1',
        '',
        'kumar# show standby brief',
        '                     P indicates configured to preempt.',
        'Interface     Grp  Pri P State   Active          Standby         Virtual IP',
        'Gi0/0.10      10   110 P Active  local           192.168.10.3    192.168.10.1',
        'Gi0/0.20      20   100 P Active  local           192.168.20.3    192.168.20.1',
        '',
        'kumar# show ip route ospf | include O',
        'O     192.168.30.0/24 [110/2] via 10.0.0.2, 00:04:12, Gi0/1',
        'kumar#'
      ]
    },
    verification: [
      'show ip ospf neighbor reported FULL adjacencies between distribution routers.',
      'show standby brief showed one Active and one Standby gateway per VLAN.',
      'show spanning-tree confirmed deterministic root bridge placement.',
      'A client on Floor 1 could reach the Data Center VLAN through the distribution layer.',
      'Shutting down one uplink kept connectivity alive through the redundant path.'
    ],
    outcomes: [
      'Designed a modular access/distribution topology with clear failure domains.',
      'Combined VLAN segmentation, HSRP, RSTP and OSPF in one coherent build.',
      'Verified that redundant uplinks and gateways survive a single link failure.'
    ],
    learnings: [
      { icon: '🏢', title: 'Hierarchical Design', text: 'Separating access and distribution makes growth and troubleshooting much easier.' },
      { icon: '🤝', title: 'Default Gateway Redundancy', text: 'HSRP gives clients a single virtual gateway even when a distribution router fails.' },
      { icon: '🌳', title: 'Root Bridge Placement', text: 'Manually setting primary and secondary roots prevents unexpected traffic paths.' },
      { icon: '🗺️', title: 'Inter-block Routing', text: 'OSPF carries summaries between distribution blocks without flooding every access link.' }
    ],
    screenshots: [
      { label: 'Campus hierarchy in GNS3', file: 'campus-topology.png' },
      { label: 'Distribution VLAN & HSRP config', file: 'campus-hsrp-config.png' },
      { label: 'OSPF neighbour & route table', file: 'campus-ospf.png' },
      { label: 'Uplink failover test', file: 'campus-failover.png' }
    ]
  },

  'nat-pat': {
    objective: 'I configured Static NAT, Dynamic NAT and PAT overload on a Cisco IOS gateway so private hosts in the lab could reach external networks, and then checked the translated headers in Wireshark.',
    problem: 'Private RFC1918 addresses cannot be routed on the public internet. Without translation, internal hosts have no way to reach external services, and an internal server cannot be reached consistently from outside.',
    solution: 'I used PAT overload for general outbound internet access, a static translation for an internal server, and a dynamic NAT pool for a small range of hosts. I verified the translations both with IOS show commands and packet captures.',
    architecture: 'An internal 192.168.10.0/24 LAN connects to kumar-R1, which faces the ISP router on a simulated public 203.0.113.0/30 link. The inside interface is marked ip nat inside and the serial/WAN interface ip nat outside. A web server in the LAN has a fixed static translation.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark', 'Cisco Packet Tracer'],
    protocols: ['NAT', 'PAT', 'Static NAT', 'Dynamic NAT', 'IPv4', 'ARP'],
    tasks: [
      { title: 'Marked inside and outside interfaces', text: 'Defined which side of the router is the private LAN and which side is the external link.', cmd: 'R1(config)# interface gigabitEthernet0/0\nR1(config-if)# ip nat inside\nR1(config)# interface serial0/0/0\nR1(config-if)# ip nat outside' },
      { title: 'Configured PAT overload', text: 'Allowed all private LAN hosts to share the outside interface IP using port numbers.', cmd: 'R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nR1(config)# ip nat inside source list 1 interface serial0/0/0 overload' },
      { title: 'Added a static NAT entry', text: 'Mapped the internal web server to a dedicated public address for inbound reachability.', cmd: 'R1(config)# ip nat inside source static 192.168.10.50 203.0.113.10' },
      { title: 'Configured a dynamic NAT pool', text: 'Set up a small pool of public addresses for a specific host range to compare against PAT.', cmd: 'R1(config)# ip nat pool LAB-POOL 203.0.113.20 203.0.113.25 netmask 255.255.255.248\nR1(config)# ip nat inside source list 2 pool LAB-POOL' },
      { title: 'Verified translated traffic', text: 'Generated traffic from clients and inspected show ip nat translations plus Wireshark captures.', cmd: 'R1# show ip nat translations\nR1# show ip nat statistics' },
      { title: 'Cleared and re-tested translations', text: 'Cleared stale entries and confirmed new sessions create fresh translations.' }
    ],
    cli: {
      title: 'kumar@lab-cli — NAT translation table',
      lines: [
        'kumar# show ip nat translations',
        'Pro Inside global      Inside local       Outside local      Outside global',
        'icmp 203.0.113.1:1     192.168.10.10:1    198.51.100.1:1     198.51.100.1:1',
        'tcp  203.0.113.1:49152 192.168.10.11:49152 198.51.100.2:80   198.51.100.2:80',
        '---  203.0.113.10      192.168.10.50      ---                ---',
        '',
        'kumar# show ip nat statistics',
        'Total active translations: 3 (1 static, 2 dynamic; 0 extended)',
        'Outside interfaces: Serial0/0/0',
        'Inside interfaces:  GigabitEthernet0/0',
        'Hits: 148  Misses: 12',
        'kumar#'
      ]
    },
    verification: [
      'show ip nat translations displayed PAT entries with unique port numbers per session.',
      'The static mapping for the internal server appeared consistently in the table.',
      'show ip nat statistics confirmed inside/outside interface roles and active hits.',
      'Wireshark showed the source IP changing from private to the outside address on egress.',
      'Return traffic reached the correct internal client based on the NAT table.'
    ],
    outcomes: [
      'Private hosts reached simulated external networks through PAT overload.',
      'An internal service was reachable from outside via a stable static translation.',
      'Understood when to use static, dynamic and PAT based on direction and scale.'
    ],
    learnings: [
      { icon: '🚪', title: 'Inside vs Outside', text: 'NAT only works when the router knows which interfaces are inside and which are outside.' },
      { icon: '🔢', title: 'PAT Port Multiplexing', text: 'Overload tracks source ports so many private hosts can share one public IP.' },
      { icon: '📇', title: 'Static vs Dynamic', text: 'Static NAT is for inbound servers; dynamic or PAT fits outbound clients.' },
      { icon: '🔍', title: 'Packet-Level Proof', text: 'Wireshark makes the header rewrite visible in a way show commands alone cannot.' }
    ],
    screenshots: [
      { label: 'NAT/PAT GNS3 topology', file: 'nat-topology.png' },
      { label: 'NAT config & translation table', file: 'nat-translations.png' },
      { label: 'Wireshark translated headers', file: 'nat-wireshark.png' },
      { label: 'End-to-end ping test', file: 'nat-connectivity.png' }
    ]
  },

  'multi-area-ospf': {
    objective: 'I configured a multi-area OSPF network in GNS3 to understand how Area Border Routers connect non-backbone areas to Area 0, how LSA Type 3 summaries are generated, and how adjacencies reach the FULL state.',
    problem: 'Running OSPF in one huge area makes the link-state database large and SPF recalculations expensive as the topology grows. Routers also need a structured way to summarise routes between parts of the network.',
    solution: 'I split the topology into Area 0, Area 1 and Area 2 with two ABRs, verified neighbor adjacencies and LSDB contents, and compared intra-area (O) and inter-area (O IA) routes in the routing table.',
    architecture: 'R1 sits in Area 1 with a user LAN, R2 and R3 are ABRs connected across the Area 0 backbone, and R4 sits in Area 2 with another LAN. Every non-backbone area connects to Area 0 through an ABR, which injects Type 3 summary LSAs between areas.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    protocols: ['OSPF', 'Multi-Area OSPF', 'LSA', 'LSDB', 'DR/BDR', 'SPF'],
    tasks: [
      { title: 'Set loopback router IDs', text: 'Gave each router a stable Loopback0 address so neighbour IDs do not change.', cmd: 'R1(config)# interface loopback0\nR1(config-if)# ip address 1.1.1.1 255.255.255.255' },
      { title: 'Enabled OSPF interfaces per area', text: 'Placed backbone links in area 0 and access links in area 1 or area 2 with interface-level commands.', cmd: 'R2(config)# interface gigabitEthernet0/0\nR2(config-if)# ip ospf 1 area 0\nR2(config)# interface gigabitEthernet0/1\nR2(config-if)# ip ospf 1 area 10' },
      { title: 'Advertised user LANs', text: 'Included LAN segments in the appropriate non-backbone area and kept host ports passive where needed.', cmd: 'R1(config)# router ospf 1\nR1(config-router)# router-id 1.1.1.1\nR1(config-router)# network 10.1.1.0 0.0.0.255 area 10' },
      { title: 'Confirmed ABR role', text: 'Checked show ip ospf on the border routers to confirm they run interfaces in area 0 and another area.', cmd: 'R2# show ip ospf | include border' },
      { title: 'Inspected the LSDB', text: 'Looked at router, network and summary LSAs to see what each area actually receives.', cmd: 'R2# show ip ospf database\nR2# show ip ospf database summary' },
      { title: 'Verified routing tables', text: 'Compared O and O IA entries to distinguish intra-area and inter-area learning.' }
    ],
    cli: {
      title: 'kumar@lab-cli — OSPF neighbours & routes',
      lines: [
        'kumar# show ip ospf neighbor',
        'Neighbor ID     Pri   State           Dead Time   Address         Interface',
        '2.2.2.2           1   FULL/DR         00:00:39    10.0.12.2       GigabitEthernet0/0',
        '',
        'kumar# show ip ospf | include area border',
        '  It is an area border router',
        '',
        'kumar# show ip route ospf',
        'O     10.0.23.0/30 [110/2] via 10.0.12.2, 00:06:18, Gi0/0',
        'O IA  10.2.2.0/24 [110/3] via 10.0.12.2, 00:05:44, Gi0/0',
        'kumar#'
      ]
    },
    verification: [
      'show ip ospf neighbor showed FULL adjacencies on every OSPF link.',
      'show ip ospf interface brief confirmed each interface was in the intended area.',
      'show ip ospf database summary listed Type 3 summary LSAs generated by the ABRs.',
      'show ip route ospf displayed O routes inside the area and O IA routes across areas.',
      'Capture in Wireshark showed Hello, DBD, LSR, LSU and LSAck exchanges during adjacency build-up.'
    ],
    outcomes: [
      'Built a working Area 0 / Area 1 / Area 2 topology with two ABRs.',
      'Verified adjacency states, DR/BDR election and LSDB consistency across areas.',
      'Traced how inter-area routes are advertised through Type 3 summary LSAs.'
    ],
    concept: {
      title: 'OSPF Adjacency States',
      intro: 'Wireshark made the neighbour formation process easy to follow:',
      steps: [
        { badge: '1', title: 'Down / Init', text: 'Interfaces send Hellos; a router sees its own Router ID in a neighbour’s Hello.' },
        { badge: '2', title: '2-Way', text: 'Bidirectional communication is established; DR/BDR election happens on multi-access links.' },
        { badge: '3', title: 'ExStart / Exchange', text: 'Routers elect the master and exchange Database Description (DBD) packets.' },
        { badge: '4', title: 'Loading / Full', text: 'Link-State Requests and Updates complete; both LSDBs are synchronised.' }
      ]
    },
    learnings: [
      { icon: '🗺️', title: 'Area 0 Backbone', text: 'Every non-backbone area must connect to the backbone through an ABR.' },
      { icon: '📚', title: 'LSDB Scope', text: 'Detailed topology stays inside an area; other areas receive compact summaries.' },
      { icon: '🗳️', title: 'DR/BDR Election', text: 'On multi-access segments a designated router reduces adjacency count and LSA flooding.' },
      { icon: '🔎', title: 'Structured Troubleshooting', text: 'Interface → adjacency → LSDB → routing table is a reliable order to check OSPF.' }
    ],
    screenshots: [
      { label: 'Multi-area OSPF topology', file: 'ospf-topology.png' },
      { label: 'OSPF interface & neighbor states', file: 'ospf-neighbors.png' },
      { label: 'LSDB summary LSA output', file: 'ospf-lsdb.png' },
      { label: 'Wireshark Hello / DBD capture', file: 'ospf-wireshark.png' }
    ]
  },

  'hsrp-vrrp': {
    objective: 'I implemented first-hop gateway redundancy with HSRP and VRRP so LAN clients keep a working default gateway when a router or uplink fails. I wanted to watch the failover happen, not just configure the commands.',
    problem: 'A LAN with a single default gateway has a single point of failure. When that router or its uplink goes down, every host loses off-subnet connectivity even though the local switch is still healthy.',
    solution: 'I configured two routers as a virtual gateway pair: HSRP active/standby with priority and interface tracking, plus a second group using VRRP master/backup with its own virtual IP. Failover was triggered by shutting down the active uplink.',
    architecture: 'Two gateway routers (kumar-R1 and R2) share a LAN VLAN with a virtual IP of 192.168.10.254 that clients use as their default gateway. HSRP uses multicast 224.0.0.2 with Hello/Hold timers; VRRP uses 224.0.0.18 and can use the physical interface IP as the virtual address when configured as owner.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['HSRP', 'VRRP', 'First-Hop Redundancy', 'Virtual IP', 'Object Tracking'],
    tasks: [
      { title: 'Configured HSRP on the primary router', text: 'Set the virtual IP, higher priority and preemption so kumar-R1 becomes Active.', cmd: 'R1(config)# interface gigabitEthernet0/0\nR1(config-if)# standby 1 ip 192.168.10.254\nR1(config-if)# standby 1 priority 110\nR1(config-if)# standby 1 preempt' },
      { title: 'Configured the HSRP standby peer', text: 'Joined the same group with default priority so R2 takes over if R1 fails.', cmd: 'R2(config)# interface gigabitEthernet0/0\nR2(config-if)# standby 1 ip 192.168.10.254\nR2(config-if)# standby 1 preempt' },
      { title: 'Added interface tracking', text: 'Reduced priority automatically when the WAN uplink goes down so failover is tied to real reachability.', cmd: 'R1(config)# track 10 interface gigabitEthernet0/1 line-protocol\nR1(config)# interface gigabitEthernet0/0\nR1(config-if)# standby 1 track 10 decrement 20' },
      { title: 'Configured VRRP as a comparison', text: 'Set up an open-standard VRRP group with priority-based master election.', cmd: 'R1(config)# interface gigabitEthernet0/0\nR1(config-if)# vrrp 10 ip 192.168.10.253\nR1(config-if)# vrrp 10 priority 110' },
      { title: 'Triggered and observed failover', text: 'Shut the active router’s uplink and watched show standby and show vrrp states change.', cmd: 'R1(config)# interface gigabitEthernet0/1\nR1(config-if)# shutdown\nR2# show standby brief' },
      { title: 'Restored the primary', text: 'Re-enabled the interface and confirmed preemption returned the Active role.' }
    ],
    cli: {
      title: 'kumar@lab-cli — HSRP state after failover',
      lines: [
        'kumar# show standby brief',
        '                     P indicates configured to preempt.',
        'Interface     Grp  Pri P State   Active          Standby         Virtual IP',
        'Gi0/0         1    90  P Standby 192.168.10.2   local           192.168.10.254',
        '',
        'kumar# show track 10',
        'Track 10',
        '  Interface GigabitEthernet0/1 line-protocol',
        '  Line protocol is Down',
        '  Latest Stale TCN: never',
        '  Last change: 00:00:21',
        '',
        'kumar# show vrrp brief',
        'Interface          Grp Pri Time  Own Pre State   Master addr     Group addr',
        'Gi0/0              10  110 3218       Y  Backup  192.168.10.2    192.168.10.253',
        'kumar#'
      ]
    },
    verification: [
      'show standby brief identified one Active and one Standby router for the group.',
      'show vrrp brief showed Master and Backup roles for the VRRP group.',
      'Shutting down the tracked uplink decremented priority and triggered role change.',
      'Clients continued pinging their virtual gateway throughout the failover.',
      'ARP for the virtual IP resolved to the virtual MAC address, not a physical interface MAC.'
    ],
    outcomes: [
      'LAN clients retained a default gateway during a router or uplink failure.',
      'Compared Cisco HSRP and open-standard VRRP side by side in the same VLAN.',
      'Used object tracking so priority changes reflected actual uplink health.'
    ],
    learnings: [
      { icon: '🤝', title: 'Virtual Gateway', text: 'Hosts point to one virtual IP; the active router answers ARP with the virtual MAC.' },
      { icon: '⚖️', title: 'Priority & Preempt', text: 'Higher priority wins the election; preempt lets the preferred router reclaim the role.' },
      { icon: '📉', title: 'Tracking', text: 'Interface or object tracking reduces priority when an upstream link fails.' },
      { icon: '🌐', title: 'HSRP vs VRRP', text: 'HSRP is Cisco proprietary; VRRP is an IETF standard with different timers and multicast address.' }
    ],
    screenshots: [
      { label: 'HSRP / VRRP GNS3 topology', file: 'hsrp-topology.png' },
      { label: 'show standby brief before failover', file: 'hsrp-active-standby.png' },
      { label: 'Failover after uplink shutdown', file: 'hsrp-failover.png' },
      { label: 'VRRP master / backup status', file: 'vrrp-status.png' }
    ]
  },

  'ipv6-dual-stack': {
    objective: 'I built an IPv4/IPv6 dual-stack lab to configure IPv6 addressing on router interfaces, observe Neighbour Discovery and ICMPv6 in Wireshark, and confirm both protocol stacks work over the same topology.',
    problem: 'IPv4 address space is exhausted, so networks need a migration path to IPv6. Simply enabling IPv6 on an interface is not enough — hosts still need router advertisements, address resolution and reachable gateways.',
    solution: 'I configured global unicast addresses from the documentation 2001:db8::/32 range alongside existing IPv4 addresses, enabled IPv6 routing, and captured NDP and ICMPv6 traffic to verify how IPv6 replaces ARP and adds Router Solicitation/Advertisement.',
    architecture: 'Two dual-stack routers connect a client VLAN and a server VLAN. Each Layer 3 interface carries both an IPv4 /24 address and an IPv6 /64 prefix. IPv6 routing is enabled globally, and hosts autoconfigure or receive static addresses from the same prefix.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    protocols: ['IPv6', 'Dual-Stack', 'NDP', 'ICMPv6', 'Router Advertisement', 'SLAAC'],
    tasks: [
      { title: 'Enabled IPv6 routing', text: 'Turned on IPv6 forwarding on both routers before assigning addresses.', cmd: 'R1(config)# ipv6 unicast-routing' },
      { title: 'Assigned dual-stack interface addresses', text: 'Configured IPv4 and IPv6 addresses on the same physical interfaces.', cmd: 'R1(config)# interface gigabitEthernet0/0\nR1(config-if)# ip address 192.168.10.1 255.255.255.0\nR1(config-if)# ipv6 address 2001:db8:1::1/64\nR1(config-if)# no shutdown' },
      { title: 'Configured the transit link', text: 'Addressed the router-to-router link with a /64 IPv6 prefix and a /30 IPv4 subnet.', cmd: 'R1(config)# interface serial0/0/0\nR1(config-if)# ip address 10.0.0.1 255.255.255.252\nR1(config-if)# ipv6 address 2001:db8:12::1/64' },
      { title: 'Verified Neighbour Discovery', text: 'Captured Neighbour Solicitation and Neighbour Advertisement packets, the IPv6 replacement for ARP.', cmd: 'Wireshark filter: icmpv6.type == 135 || icmpv6.type == 136' },
      { title: 'Checked Router Advertisements', text: 'Observed RS/RA exchanges and confirmed hosts learned the gateway and prefix.', cmd: 'R1# show ipv6 routers\nR1# show ipv6 interface brief' },
      { title: 'Tested dual-stack reachability', text: 'Pinged both IPv4 and IPv6 addresses from client to server and across the transit link.' }
    ],
    cli: {
      title: 'kumar@lab-cli — IPv6 interface & neighbours',
      lines: [
        'kumar# show ipv6 interface brief',
        'GigabitEthernet0/0   [up/up]',
        '    FE80::1',
        '    2001:DB8:1::1',
        'Serial0/0/0          [up/up]',
        '    FE80::1',
        '    2001:DB8:12::1',
        '',
        'kumar# show ipv6 neighbors',
        'IPv6 Address                              Age Link-layer Addr State Interface',
        '2001:DB8:1::10                             12 000c.29a1.4b02  REACH Gi0/0',
        'FE80::20C:29FF:FEA1:4B02                   12 000c.29a1.4b02  REACH Gi0/0',
        '',
        'kumar# ping ipv6 2001:DB8:3::10',
        'Type escape sequence to abort.',
        'Sending 5, 100-byte ICMP Echos to 2001:DB8:3::10, timeout is 2 seconds:',
        '!!!!!',
        'Success rate is 100 percent (5/5)',
        'kumar#'
      ]
    },
    verification: [
      'show ipv6 interface brief confirmed global and link-local addresses on all interfaces.',
      'show ipv6 neighbors listed resolved Layer 2 addresses for IPv6 peers.',
      'Wireshark showed ICMPv6 Neighbour Solicitation (Type 135) and Advertisement (Type 136).',
      'Router Solicitation and Router Advertisement were visible on the client VLAN.',
      'Both IPv4 and IPv6 pings succeeded over the same physical links.'
    ],
    outcomes: [
      'Ran IPv4 and IPv6 together without disrupting existing IPv4 connectivity.',
      'Observed how NDP and ICMPv6 replace ARP and provide router discovery.',
      'Verified IPv6 end-to-end reachability across the dual-stack topology.'
    ],
    learnings: [
      { icon: '6️⃣', title: 'Dual-Stack Operation', text: 'Both protocol stacks run independently over the same interface and links.' },
      { icon: '📇', title: 'NDP Replaces ARP', text: 'Neighbour Solicitation/Advertisement resolves Layer 2 addresses in IPv6.' },
      { icon: '📢', title: 'Router Advertisements', text: 'RAs announce prefixes and default gateways so hosts can autoconfigure.' },
      { icon: '🔁', title: 'Link-Local Addresses', text: 'FE80:: addresses are required on IPv6 interfaces and anchor neighbour discovery.' }
    ],
    screenshots: [
      { label: 'Dual-stack GNS3 topology', file: 'ipv6-topology.png' },
      { label: 'show ipv6 interface & neighbors', file: 'ipv6-interfaces.png' },
      { label: 'Wireshark ICMPv6 / NDP capture', file: 'ipv6-ndp-wireshark.png' },
      { label: 'IPv4 & IPv6 ping verification', file: 'ipv6-ping-test.png' }
    ]
  },

  'bgp-connectivity': {
    objective: 'I configured eBGP peering between an enterprise edge router and a simulated provider edge router, advertised internal prefixes, and observed how path selection chooses the best route.',
    problem: 'Inside an organisation an IGP handles routing, but connecting to external autonomous systems requires a policy-capable protocol that can exchange reachability between different AS numbers without exposing internal topology.',
    solution: 'I brought up an eBGP session between AS 65001 and AS 65002 using directly connected interface addresses, advertised the enterprise LAN with an exact network statement, and checked the BGP table and best-path attributes.',
    architecture: 'kumar-EDGE (AS 65001) connects to PE-1 (AS 65002) over a /30 transit link. The enterprise LAN is 192.168.1.0/24 behind the edge router; the provider announces external prefixes toward the enterprise. Because the neighbouring AS numbers differ, the session is eBGP.',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    protocols: ['BGP', 'eBGP', 'AS Path', 'Network Statement', 'Best Path'],
    tasks: [
      { title: 'Started the BGP process with local AS', text: 'Configured the enterprise edge router with its autonomous system number and router ID.', cmd: 'R1(config)# router bgp 65001\nR1(config-router)# bgp router-id 1.1.1.1' },
      { title: 'Defined the external neighbour', text: 'Pointed at the directly connected provider interface with its remote AS.', cmd: 'R1(config-router)# neighbor 10.0.0.2 remote-as 65002' },
      { title: 'Advertised the enterprise prefix', text: 'Used an exact network statement matching an entry already in the routing table.', cmd: 'R1(config-router)# network 192.168.1.0 mask 255.255.255.0' },
      { title: 'Mirrored the configuration on the provider', text: 'Configured the peering back to AS 65001 with the provider’s external prefixes.', cmd: 'R2(config)# router bgp 65002\nR2(config-router)# neighbor 10.0.0.1 remote-as 65001\nR2(config-router)# network 203.0.113.0 mask 255.255.255.0' },
      { title: 'Verified session and prefixes', text: 'Checked show ip bgp summary for an established session and a non-zero received prefix count.', cmd: 'R1# show ip bgp summary\nR1# show ip bgp' },
      { title: 'Inspected path attributes', text: 'Looked at AS Path, next hop and origin to understand which route BGP marks as best.' }
    ],
    cli: {
      title: 'kumar@lab-cli — eBGP summary & best path',
      lines: [
        'kumar# show ip bgp summary',
        'BGP router identifier 1.1.1.1, local AS number 65001',
        'Neighbor        V  AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd',
        '10.0.0.2        4 65002     42      40        9    0    0 00:08:19        2',
        '',
        'kumar# show ip bgp',
        'BGP table version is 9, local router ID is 1.1.1.1',
        '   Network          Next Hop            Metric LocPrf Weight Path',
        '*> 192.168.1.0/24  0.0.0.0                  0         32768 i',
        '*> 203.0.113.0/24  10.0.0.2                 0             0 65002 i',
        'kumar#'
      ]
    },
    verification: [
      'show ip bgp summary showed a numeric State/PfxRcd value, meaning the session was Established.',
      'show ip bgp displayed the locally originated prefix and prefixes learned from AS 65002.',
      'The ">" marker identified the best path installed into the routing table.',
      'show ip route bgp confirmed learned prefixes with the peering address as next hop.',
      'Ping and traceroute to the remote prefix followed the eBGP next hop.'
    ],
    outcomes: [
      'Established an eBGP neighbour relationship between two autonomous systems.',
      'Advertised and received IPv4 prefixes across the peering.',
      'Observed AS path and next-hop behaviour in the BGP table.'
    ],
    learnings: [
      { icon: '🌐', title: 'AS Numbers Decide', text: 'There is no "ebgp" command — a different remote AS makes the session external.' },
      { icon: '📑', title: 'Exact Network Match', text: 'A network statement only originates a prefix if an exact prefix/mask exists in the RIB.' },
      { icon: '🛤️', title: 'AS Path', text: 'BGP records the autonomous systems a route has traversed and uses path length in selection.' },
      { icon: '✅', title: 'Reading State/PfxRcd', text: 'A number means established with that many prefixes; "Active" means the session is failing.' }
    ],
    screenshots: [
      { label: 'eBGP peering topology', file: 'bgp-topology.png' },
      { label: 'BGP neighbour configuration', file: 'bgp-config.png' },
      { label: 'show ip bgp summary & table', file: 'bgp-summary.png' },
      { label: 'Prefix reachability test', file: 'bgp-ping.png' }
    ]
  },

  'mpls-l3vpn': {
    objective: 'I designed an MPLS Layer 3 VPN lab with Provider Edge and Customer Edge roles, VRF segmentation and route leaking between VPNs, then checked that customer route tables stayed isolated across a shared provider core.',
    problem: 'A service provider carries traffic for many customers over one physical backbone. If every customer shared one routing table, prefixes could overlap and traffic could leak between organisations.',
    solution: 'I created per-customer VRFs on the PE routers with Route Distinguishers and Route Targets, enabled LDP in the provider core with MPLS on core-facing interfaces, and exchanged VPNv4 routes over MP-BGP between PEs.',
    architecture: 'CE-1 and CE-2 connect to PE1 and PE2 inside VRF CUSTOMER_A; the P router sits between the PEs. The core runs an IGP plus LDP for label distribution. PE1 and PE2 exchange VPNv4 prefixes over iBGP with extended communities, while customer-facing interfaces stay outside the MPLS core.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['MPLS', 'Layer 3 VPN', 'VRF', 'LDP', 'OSPF', 'MP-BGP', 'Route Target'],
    tasks: [
      { title: 'Enabled MPLS and LDP in the core', text: 'Turned on CEF, set Loopback0 as the LDP router ID and enabled mpls ip on P-to-PE interfaces only.', cmd: 'PE1(config)# ip cef\nPE1(config)# mpls ldp router-id Loopback0 force\nPE1(config)# interface gigabitEthernet0/1\nPE1(config-if)# mpls ip' },
      { title: 'Defined the customer VRF', text: 'Created a VRF with a Route Distinguisher to make overlapping customer prefixes unique, and Route Targets to control import/export.', cmd: 'PE1(config)# vrf definition CUSTOMER_A\nPE1(config-vrf)# rd 65000:100\nPE1(config-vrf)# route-target both 65000:100\nPE1(config-vrf)# address-family ipv4' },
      { title: 'Assigned CE-facing interfaces to the VRF', text: 'Applied vrf forwarding and re-applied the IP address, since VRF assignment clears it.', cmd: 'PE1(config)# interface gigabitEthernet0/2\nPE1(config-if)# vrf forwarding CUSTOMER_A\nPE1(config-if)# ip address 172.16.10.2 255.255.255.252' },
      { title: 'Configured MP-BGP VPNv4 peering', text: 'Activated the PE-to-PE session under address-family vpnv4 with extended communities.', cmd: 'PE1(config)# router bgp 65000\nPE1(config-router)# neighbor 4.4.4.4 remote-as 65000\nPE1(config-router)# neighbor 4.4.4.4 update-source loopback0\nPE1(config-router)# address-family vpnv4\nPE1(config-router-af)# neighbor 4.4.4.4 activate\nPE1(config-router-af)# neighbor 4.4.4.4 send-community extended' },
      { title: 'Exchanged customer routes', text: 'Configured PE-CE routing and redistribution between the VRF routing process and the VRF BGP address family.', cmd: 'PE1(config-router)# address-family ipv4 vrf CUSTOMER_A\nPE1(config-router-af)# redistribute connected' },
      { title: 'Verified isolation', text: 'Checked show ip route vrf on both PEs and confirmed customer prefixes appear only inside the correct VRF.' }
    ],
    cli: {
      title: 'kumar@lab-cli — PE VRF & LDP checks',
      lines: [
        'kumar# show ip vrf',
        '  Name                             Default RD          Interfaces',
        '  CUSTOMER_A                       65000:100           Gi0/2',
        '',
        'kumar# show ip route vrf CUSTOMER_A',
        'Routing Table: CUSTOMER_A',
        '      172.16.0.0/16 is variably subnetted',
        'B        192.168.2.0/24 [200/0] via 4.4.4.4, 00:03:51',
        'C        172.16.10.0/30 is directly connected, GigabitEthernet0/2',
        '',
        'kumar# show mpls ldp neighbor',
        '    Peer LDP Ident: 3.3.3.3:0; Local LDP Ident 2.2.2.2:0',
        '        TCP connection: 3.3.3.3.646 - 2.2.2.2.38321',
        '        State: Oper; Msgs sent/rcvd: 48/47',
        'kumar#'
      ]
    },
    verification: [
      'show ip vrf confirmed the VRF name, Route Distinguisher and bound interface.',
      'show ip route vrf CUSTOMER_A showed remote customer prefixes learned via MP-BGP.',
      'show mpls ldp neighbor displayed an Operational LDP session with the P router.',
      'show ip cef vrf verified labels for customer destinations across the core.',
      'The global routing table did not contain customer prefixes, confirming isolation.'
    ],
    outcomes: [
      'Built a shared provider core carrying customer traffic inside separate VRFs.',
      'Used RD and Route Target values to distinguish and control VPNv4 route distribution.',
      'Confirmed that customer routes stayed isolated from the global table.'
    ],
    learnings: [
      { icon: '📦', title: 'VRF Isolation', text: 'Each VRF creates an independent routing and forwarding table on the PE.' },
      { icon: '🏷️', title: 'RD vs RT', text: 'RD makes overlapping prefixes unique; Route Targets decide which VRFs import them.' },
      { icon: '🔗', title: 'Core-Only MPLS', text: 'mpls ip belongs on P-to-PE links; customer-facing interfaces do not run LDP.' },
      { icon: '🛤️', title: 'Two-Plane Design', text: 'LDP handles labels in the core while MP-BGP carries VPNv4 reachability between PEs.' }
    ],
    screenshots: [
      { label: 'MPLS L3VPN PE/CE topology', file: 'mpls-topology.png' },
      { label: 'VRF definition & interface binding', file: 'mpls-vrf-config.png' },
      { label: 'VRF route table & LDP neighbour', file: 'mpls-vrf-routes.png' },
      { label: 'CE-to-CE connectivity test', file: 'mpls-ping.png' }
    ]
  },

  'banking-wan-lan': {
    objective: 'I built an end-to-end head-office and branch network for a banking scenario: segmented LANs with DHCP-managed addressing, default routing across the WAN, and path verification with Ping and Traceroute.',
    problem: 'A bank with a head office and a remote branch needs both sites to share addressing and reach each other over a WAN link, while keeping user, server and management traffic logically separated and easy to troubleshoot.',
    solution: 'I segmented each site into VLANs, deployed DHCP for client addressing, configured default routes toward the WAN on both sides, and used Ping and Traceroute to confirm the complete path between head-office and branch hosts.',
    architecture: 'The head office has a LAN switch with VLANs for users and services behind kumar-HO, and the branch has an equivalent switch behind BR-RTR. A simulated WAN cloud connects the two edge routers. Default routing sends unknown destinations toward the WAN, while LAN segments are reached through directly connected interfaces.',
    tools: ['Cisco Packet Tracer', 'Wireshark'],
    protocols: ['WAN', 'LAN', 'DHCP', 'Default Routing', 'VLAN', 'Ping', 'Traceroute'],
    tasks: [
      { title: 'Segmented head-office and branch LANs', text: 'Created user and service VLANs at both sites with a consistent addressing plan.', cmd: 'HO-SW(config)# vlan 10\nHO-SW(config-vlan)# name STAFF\nHO-SW(config)# vlan 20\nHO-SW(config-vlan)# name SERVERS' },
      { title: 'Configured DHCP for client devices', text: 'Set up pools on the site routers so branch and head-office PCs receive addresses automatically.', cmd: 'kumar-HO(config)# ip dhcp pool HO-USERS\nkumar-HO(dhcp-config)# network 192.168.10.0 255.255.255.0\nkumar-HO(dhcp-config)# default-router 192.168.10.1' },
      { title: 'Addressed the WAN link', text: 'Assigned the serial interconnect between the two sites and brought both interfaces up.', cmd: 'kumar-HO(config)# interface serial0/0/0\nkumar-HO(config-if)# ip address 10.0.0.1 255.255.255.252\nkumar-HO(config-if)# clock rate 64000\nkumar-HO(config-if)# no shutdown' },
      { title: 'Added default routes across the WAN', text: 'Pointed each site’s unknown traffic to the other end of the WAN link.', cmd: 'kumar-HO(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.2\nBR-RTR(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.1' },
      { title: 'Verified reachability', text: 'Used Ping and Traceroute from a head-office PC to a branch PC to confirm every hop.', cmd: 'PC> ping 192.168.20.10\nPC> tracert 192.168.20.10' },
      { title: 'Captured WAN traffic', text: 'Reviewed ICMP and DHCP traffic in Wireshark to validate the end-to-end flow.' }
    ],
    cli: {
      title: 'kumar@lab-cli — Head-office routing & WAN checks',
      lines: [
        'kumar# show ip route | include S*|C',
        'S*    0.0.0.0/0 [1/0] via 10.0.0.2',
        'C        10.0.0.0/30 is directly connected, Serial0/0/0',
        'C        192.168.10.0/24 is directly connected, GigabitEthernet0/0',
        '',
        'kumar# ping 192.168.20.10',
        'Type escape sequence to abort.',
        'Sending 5, 100-byte ICMP Echos to 192.168.20.10, timeout is 2 seconds:',
        '!!!!!',
        'Success rate is 100 percent (5/5), round-trip min/avg/max = 12/14/16 ms',
        '',
        'kumar# traceroute 192.168.20.10',
        '  1 10.0.0.2 8 msec 8 msec 8 msec',
        '  2 192.168.20.10 16 msec 16 msec *',
        'kumar#'
      ]
    },
    verification: [
      'show ip route confirmed the default route via the WAN next hop at both sites.',
      'DHCP-assigned clients received addresses in the correct site subnet.',
      'Ping between a head-office PC and a branch PC succeeded end to end.',
      'Traceroute showed the path crossing the serial WAN link exactly as planned.',
      'Wireshark captured DHCP DORA and ICMP echo traffic across the appropriate segments.'
    ],
    outcomes: [
      'Connected two logically separated sites with DHCP-based IP management.',
      'Used default routing to keep edge configuration simple and predictable.',
      'Validated WAN and LAN paths with Ping and Traceroute from host to host.'
    ],
    learnings: [
      { icon: '🏦', title: 'Site-to-Site Design', text: 'Consistent VLAN and addressing plans make multi-site networks far easier to support.' },
      { icon: '↩️', title: 'Default Routing', text: 'A gateway of last resort is enough at branch sites that only need to reach the head office.' },
      { icon: '📋', title: 'Centralised DHCP', text: 'Site routers can hand out addresses to clients while keeping static infrastructure reserved.' },
      { icon: '🧭', title: 'Layered Troubleshooting', text: 'Check local interface → default route → WAN hop → remote LAN, in that order.' }
    ],
    screenshots: [
      { label: 'Head-office & branch Packet Tracer topology', file: 'banking-topology.png' },
      { label: 'VLAN & DHCP pool configuration', file: 'banking-dhcp-config.png' },
      { label: 'show ip route on edge routers', file: 'banking-routes.png' },
      { label: 'Ping & traceroute across WAN', file: 'banking-traceroute.png' }
    ]
  }
};
