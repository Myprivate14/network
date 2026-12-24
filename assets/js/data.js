window.PORTFOLIO = {
  "profile": {
    "name": "Sanjay Kumar",
    "firstName": "Sanjay",
    "role": "Network Engineer | NOC | Routing & Switching | Network Troubleshooting",
    "location": "Hyderabad, Telangana, India",
    "email": "sanjaykumartummala@gmail.com",
    "github": "https://github.com/Myprivate14",
    "linkedin": "https://www.linkedin.com/in/sanjaykumarcs/",
    "aboutParagraphs": [
      "I am a Computer Science graduate focused on network engineering and IT infrastructure. I enjoy understanding how networks communicate, configuring routing and switching environments, and troubleshooting connectivity through hands-on lab practice.",
      "My practical learning includes IPv4 addressing, subnetting, VLANs, DHCP, static routing, OSPF and packet analysis using GNS3, Cisco Packet Tracer and Wireshark.",
      "Alongside networking, I have foundational exposure to cybersecurity, Windows security monitoring and public-source OSINT research. I am continuously improving my technical skills through practical labs and independent projects."
    ],
    "education": {
      "degree": "B.Tech Computer Science & Engineering",
      "university": "Amrita Vishwa Vidyapeetham, Chennai",
      "graduation": "December 2024"
    },
    "focus": [
      "Routing & Switching",
      "NOC Operations",
      "Network Troubleshooting",
      "IT Infrastructure Support"
    ],
    "learningThrough": [
      "GNS3 labs",
      "Cisco Packet Tracer",
      "Wireshark packet analysis"
    ],
    "resume": {
      "available": true,
      "file": "https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view?usp=drive_link",
      "page": "https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view?usp=drive_link",
      "note": "Open the resume in a new tab"
    }
  },
  "navLinks": [
    {
      "id": "home",
      "label": "Home"
    },
    {
      "id": "about",
      "label": "About"
    },
    {
      "id": "skills",
      "label": "Skills"
    },
    {
      "id": "networking-projects",
      "label": "Projects"
    },
    {
      "id": "labs",
      "label": "Labs"
    },
    {
      "id": "research",
      "label": "Research"
    },
    {
      "id": "training",
      "label": "Experience"
    },
    {
      "id": "certifications",
      "label": "Certifications"
    },
    {
      "id": "contact",
      "label": "Contact"
    }
  ],
  "footerNote": "Networking-first portfolio · Built with React, Vite & Framer Motion",
  "skillGroups": [
    {
      "id": "fundamentals",
      "icon": "network",
      "title": "Networking Fundamentals",
      "skills": [
        "OSI Model",
        "TCP/IP",
        "IPv4 Addressing",
        "Subnetting",
        "LAN/WAN",
        "DNS",
        "DHCP",
        "NAT",
        "ARP",
        "ICMP"
      ]
    },
    {
      "id": "routing",
      "icon": "route",
      "title": "Routing",
      "skills": [
        "Static Routing",
        "Default Routing",
        "OSPF",
        "Multi-Area OSPF",
        "Basic EIGRP and BGP concepts"
      ]
    },
    {
      "id": "switching",
      "icon": "layers",
      "title": "Switching",
      "skills": [
        "VLANs",
        "Trunking",
        "Inter-VLAN Routing",
        "STP/RSTP",
        "EtherChannel",
        "LACP/PAgP concepts"
      ]
    },
    {
      "id": "tools",
      "icon": "terminal",
      "title": "Tools",
      "skills": [
        "GNS3",
        "Cisco Packet Tracer",
        "Wireshark",
        "Nmap",
        "Splunk",
        "Sysmon"
      ]
    },
    {
      "id": "operating-systems",
      "icon": "monitor",
      "title": "Operating Systems",
      "skills": [
        "Windows",
        "Linux",
        "RHEL fundamentals"
      ]
    }
  ],
  "skillsFootnote": "Skill levels reflect hands-on lab practice only — no self-assigned percentages or invented experience durations.",
  "networkingLevels": [
    {
      "level": 1,
      "name": "Networking Foundations"
    },
    {
      "level": 2,
      "name": "Enterprise Network Implementation"
    },
    {
      "level": 3,
      "name": "Advanced Network Engineering"
    },
    {
      "level": 4,
      "name": "Service Provider & Enterprise Architecture"
    }
  ],
  "networkingProjects": [
    {
      "id": "dhcp-ipam",
      "index": "01",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 1,
      "status": "completed",
      "title": "Enterprise DHCP & IP Address Management",
      "points": [
        "DHCP scopes, exclusions and reservations configured across simulated network segments.",
        "Full DORA lease lifecycle verified at packet level using Wireshark.",
        "Client connectivity tested and DHCP troubleshooting practised."
      ],
      "summary": "Configured DHCP services to automate IP address allocation across simulated network segments, then verified the full lease lifecycle down to the packet level.",
      "activities": [
        "Configured DHCP services to automate IP address allocation across network segments.",
        "Practised DHCP scopes, excluded addresses, lease durations and reservations.",
        "Analysed DHCP DORA packet exchanges using Wireshark.",
        "Tested client connectivity and practised DHCP troubleshooting."
      ],
      "technologies": [
        "DHCP",
        "IPv4",
        "Subnetting",
        "GNS3",
        "Wireshark",
        "Cisco IOS"
      ],
      "topologySeed": 41,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "enterprise-switching",
      "index": "02",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 1,
      "status": "completed",
      "title": "Advanced Enterprise Switching – VLAN, STP & EtherChannel",
      "points": [
        "Enterprise LAN built with VLAN segmentation and trunking.",
        "Inter-VLAN routing plus STP/RSTP behaviour configured and tested.",
        "EtherChannel practised with LACP/PAgP concepts."
      ],
      "summary": "Built a simulated enterprise LAN with VLAN-based segmentation, trunking, inter-VLAN routing and redundant link behaviour.",
      "activities": [
        "Built a simulated enterprise LAN with VLAN-based segmentation.",
        "Practised trunking and inter-VLAN routing.",
        "Configured and tested STP/RSTP concepts.",
        "Practised EtherChannel using LACP/PAgP concepts."
      ],
      "technologies": [
        "GNS3",
        "VLAN",
        "Trunking",
        "Inter-VLAN Routing",
        "STP",
        "RSTP",
        "EtherChannel",
        "LACP",
        "PAgP"
      ],
      "topologySeed": 129,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "campus-network",
      "index": "03",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 2,
      "status": "completed",
      "title": "Enterprise Campus Network Design",
      "points": [
        "Hierarchical campus design with access and distribution layers.",
        "VLAN segmentation and inter-VLAN routing planned per floor and department.",
        "Redundant uplinks and loop prevention designed into the topology."
      ],
      "summary": "Designed a hierarchical enterprise campus network with segmented switching layers, inter-VLAN routing and dynamic routing between distribution blocks.",
      "activities": [
        "Planned a hierarchical access/distribution campus topology.",
        "Designed VLAN addressing and inter-VLAN routing per segment.",
        "Placed redundant uplinks with loop prevention."
      ],
      "technologies": [
        "GNS3",
        "VLAN",
        "STP",
        "Inter-VLAN Routing",
        "OSPF",
        "Cisco IOS",
        "Wireshark"
      ],
      "topologySeed": 311,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "nat-pat",
      "index": "04",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 2,
      "status": "completed",
      "title": "NAT/PAT – Enterprise Internet Access",
      "points": [
        "Static NAT, dynamic NAT and PAT overload configured for internet access.",
        "Translation behaviour verified with show commands and Wireshark captures.",
        "Private hosts confirmed reaching external networks end to end."
      ],
      "summary": "Implemented Static NAT, Dynamic NAT and PAT overload so private hosts reach external networks, with translation verified at packet level.",
      "activities": [
        "Configured Static NAT, Dynamic NAT and PAT overload.",
        "Verified translations and analysed translated headers.",
        "Tested end-to-end connectivity from private hosts outward."
      ],
      "technologies": [
        "GNS3",
        "NAT",
        "PAT",
        "Cisco IOS",
        "Wireshark",
        "Cisco Packet Tracer"
      ],
      "topologySeed": 417,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "multi-area-ospf",
      "index": "05",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 2,
      "status": "completed",
      "title": "Multi-Area OSPF – Enterprise & Service Provider",
      "points": [
        "Multi-area OSPF configured across simulated routers.",
        "Neighbor adjacencies, LSDB and LSA propagation inspected.",
        "Routing tables verified and connectivity troubleshooting practised."
      ],
      "summary": "Configured a simulated multi-area OSPF network and inspected neighbor adjacencies, the LSDB and LSA propagation end to end.",
      "activities": [
        "Configured a simulated multi-area OSPF network.",
        "Established and verified OSPF neighbor adjacencies.",
        "Examined routing tables, LSDB and LSA propagation.",
        "Practised connectivity testing and routing troubleshooting."
      ],
      "technologies": [
        "GNS3",
        "OSPF",
        "Multi-Area OSPF",
        "Dynamic Routing",
        "LSDB",
        "LSA",
        "Cisco IOS"
      ],
      "topologySeed": 203,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "hsrp-vrrp",
      "index": "06",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 3,
      "status": "completed",
      "title": "HSRP/VRRP – Gateway Redundancy",
      "points": [
        "HSRP active/standby roles configured for seamless gateway failover.",
        "VRRP master/backup election practised with virtual IP addressing.",
        "Failover behaviour validated with connectivity tests during failures."
      ],
      "summary": "Implemented gateway redundancy using HSRP and VRRP so LAN clients keep a first-hop gateway through router or link failures.",
      "activities": [
        "Configured HSRP active/standby router pairs.",
        "Practised VRRP priority-based master/backup election.",
        "Simulated failures and observed gateway switchover."
      ],
      "technologies": [
        "HSRP",
        "VRRP",
        "GNS3",
        "Cisco IOS",
        "First-Hop Redundancy"
      ],
      "topologySeed": 523,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "ipv6-dual-stack",
      "index": "07",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 3,
      "status": "completed",
      "title": "IPv6 Dual-Stack Network Implementation",
      "points": [
        "IPv6 addressing and prefix assignment configured alongside IPv4.",
        "Neighbour Discovery and ICMPv6 behaviour observed in captures.",
        "Dual-stack reachability verified between hosts and gateways."
      ],
      "summary": "Built a dual-stack IPv6/IPv4 network implementation with addressing, neighbour discovery and verification alongside existing IPv4 services.",
      "activities": [
        "Configured IPv6 addressing on links and interfaces.",
        "Practised neighbour discovery and ICMPv6 exchanges.",
        "Verified dual-stack reachability end to end."
      ],
      "technologies": [
        "IPv6",
        "Dual-Stack",
        "NDP",
        "ICMPv6",
        "GNS3",
        "Cisco IOS",
        "Wireshark"
      ],
      "topologySeed": 617,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "bgp-connectivity",
      "index": "08",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 3,
      "status": "completed",
      "title": "BGP Routing – Enterprise Internet Connectivity",
      "points": [
        "eBGP peering established between enterprise edge and provider edge.",
        "Prefix advertisement and path selection fundamentals observed.",
        "Reachability verified across the peering with routing table checks."
      ],
      "summary": "Configured BGP peering for enterprise internet connectivity, covering neighbour establishment, prefix exchange and path selection fundamentals.",
      "activities": [
        "Configured eBGP neighbour relationships.",
        "Advertised and received prefixes across the peering.",
        "Observed AS-path selection behaviour."
      ],
      "technologies": [
        "BGP",
        "eBGP",
        "AS Path",
        "GNS3",
        "Cisco IOS",
        "Wireshark"
      ],
      "topologySeed": 719,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "mpls-l3vpn",
      "index": "09",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 4,
      "status": "completed",
      "title": "MPLS Layer 3 VPN Architecture",
      "points": [
        "Provider and customer edge roles designed with VRF segmentation.",
        "Label distribution and route leaking between VPNs planned and reviewed.",
        "Customer isolation verified across the shared provider core."
      ],
      "summary": "Designed an MPLS Layer 3 VPN architecture with provider and customer edge roles, VRF segmentation and route leaking between VPNs.",
      "activities": [
        "Designed PE/CE roles and per-customer VRFs.",
        "Practised label distribution across the provider core.",
        "Verified separation between customer route tables."
      ],
      "technologies": [
        "MPLS",
        "Layer 3 VPN",
        "VRF",
        "LDP",
        "OSPF",
        "Cisco IOS"
      ],
      "topologySeed": 823,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "banking-wan-lan",
      "index": "10",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": 4,
      "status": "completed",
      "title": "Enterprise Banking WAN/LAN Network Architecture",
      "points": [
        "Head-office and branch LAN segmentation with DHCP-based IP management.",
        "Default routing across the WAN for head-office and branch connectivity.",
        "Path verification with Ping and Traceroute across WAN and LAN segments."
      ],
      "summary": "End-to-end bank WAN/LAN architecture: head-office and branch LAN segmentation with DHCP-based IP management and default routing across the WAN.",
      "activities": [
        "Designed the head-office and branch LAN segmentation.",
        "Configured default routing between sites across the WAN.",
        "Deployed DHCP addressing for client devices on the LAN.",
        "Verified reachability across WAN and LAN segments."
      ],
      "technologies": [
        "WAN",
        "LAN",
        "DHCP",
        "Default Routing",
        "VLAN",
        "Cisco Packet Tracer",
        "Wireshark"
      ],
      "topologySeed": 929,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "acls-filtering",
      "index": "11",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Access Control Lists – Network Traffic Filtering",
      "points": [
        "Plan standard and extended ACLs applied at network boundaries.",
        "Filter traffic by source, destination and protocol.",
        "Verify permitted and denied flows during practice."
      ],
      "summary": "Planned: standard and extended ACLs to filter traffic at network boundaries and protect segment access.",
      "activities": [],
      "technologies": [
        "ACL",
        "Cisco IOS",
        "GNS3"
      ],
      "topologySeed": 1031,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "ipsec-site-to-site",
      "index": "12",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Site-to-Site IPsec VPN",
      "points": [
        "Plan IKE phase negotiation and IPsec SA establishment.",
        "Design encrypted site-to-site tunnel connectivity.",
        "Verify tunnel formation and protected flows during practice."
      ],
      "summary": "Planned: site-to-site IPsec VPN tunnel design with IKE phase negotiation and encrypted site connectivity.",
      "activities": [],
      "technologies": [
        "IPsec",
        "IKE",
        "VPN",
        "GNS3",
        "Cisco IOS"
      ],
      "topologySeed": 1133,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "firewall-dmz",
      "index": "13",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Enterprise Firewall & DMZ Architecture",
      "points": [
        "Plan firewall policy zones for internal, DMZ and external segments.",
        "Place public services safely inside the DMZ.",
        "Review rule sets for least-privilege access during practice."
      ],
      "summary": "Planned: enterprise firewall policy design with DMZ placement for public services and internal segmentation.",
      "activities": [],
      "technologies": [
        "Firewall",
        "DMZ",
        "Zone-Based Policy",
        "GNS3"
      ],
      "topologySeed": 1237,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "network-monitoring",
      "index": "14",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Network Monitoring – SNMP, Syslog & Zabbix",
      "points": [
        "Plan SNMP polling for device and interface health.",
        "Centralise syslogs for event review.",
        "Design Zabbix dashboards and alerting during practice."
      ],
      "summary": "Planned: network monitoring with SNMP polling, Syslog centralisation and Zabbix dashboards for device health.",
      "activities": [],
      "technologies": [
        "SNMP",
        "Syslog",
        "Zabbix",
        "Monitoring"
      ],
      "topologySeed": 1339,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "network-automation",
      "index": "15",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Network Automation with Python & Ansible",
      "points": [
        "Plan repeatable configuration workflows with Ansible playbooks.",
        "Practise inventory-driven network changes.",
        "Automate verification tasks with Python during practice."
      ],
      "summary": "Planned: network automation using Python and Ansible for repeatable configuration and inventory-driven changes.",
      "activities": [],
      "technologies": [
        "Python",
        "Ansible",
        "Automation",
        "Git"
      ],
      "topologySeed": 1447,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "wireless-lan",
      "index": "16",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Enterprise Wireless LAN Architecture",
      "points": [
        "Plan controller-based AP placement and channel planning.",
        "Design roaming and guest access segments.",
        "Review WLAN security options during practice."
      ],
      "summary": "Planned: enterprise WLAN architecture with controller-based AP management, roaming and guest access design.",
      "activities": [],
      "technologies": [
        "WLAN",
        "Wireless",
        "Controller",
        "802.11"
      ],
      "topologySeed": 1553,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "aws-vpc",
      "index": "17",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "AWS VPC – Cloud Network Architecture",
      "points": [
        "Plan VPC CIDR layout with public and private subnets.",
        "Design route tables, gateways and security groups.",
        "Review cloud connectivity patterns during practice."
      ],
      "summary": "Planned: cloud network architecture in AWS VPC with subnets, route tables, gateways and security groups.",
      "activities": [],
      "technologies": [
        "AWS",
        "VPC",
        "Subnets",
        "Route Tables",
        "Security Groups"
      ],
      "topologySeed": 1657,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "qos-implementation",
      "index": "18",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Quality of Service (QoS) Implementation",
      "points": [
        "Plan classification and marking for traffic classes.",
        "Design queuing strategies for latency-sensitive flows.",
        "Review policy placement across interfaces during practice."
      ],
      "summary": "Planned: QoS implementation with classification, marking and queuing strategies for latency-sensitive traffic.",
      "activities": [],
      "technologies": [
        "QoS",
        "Classification",
        "Marking",
        "Queuing"
      ],
      "topologySeed": 1769,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "enterprise-voip",
      "index": "19",
      "kind": "networking",
      "kindLabel": "Networking Project",
      "level": null,
      "status": "planned",
      "title": "Enterprise VoIP Network Architecture",
      "points": [
        "Plan voice VLAN design and call-path addressing.",
        "Review SIP signalling fundamentals.",
        "Design QoS treatment for voice traffic during practice."
      ],
      "summary": "Planned: enterprise VoIP network architecture with voice VLAN design, call signalling fundamentals and QoS for voice traffic.",
      "activities": [],
      "technologies": [
        "VoIP",
        "SIP",
        "Voice VLAN",
        "QoS"
      ],
      "topologySeed": 1871,
      "image": null,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    }
  ],
  "cybersecurityProjects": [
    {
      "id": "traffic-analysis",
      "index": "01",
      "kind": "cyber",
      "kindLabel": "Security Lab Project",
      "title": "Network Traffic Analysis Using Wireshark and Nmap",
      "status": "completed",
      "points": [
        "Packet capture and analysis practised in an isolated lab.",
        "TCP, UDP, DNS, ARP and ICMP examined protocol by protocol.",
        "Nmap used for basic host discovery and port scanning."
      ],
      "summary": "Practised capturing and reading network traffic protocol by protocol in an isolated lab.",
      "activities": [
        "Practised network traffic capture and analysis.",
        "Examined TCP, UDP, DNS, ARP and ICMP.",
        "Used Nmap for basic host discovery and port scanning in a lab.",
        "Reviewed packet-level information."
      ],
      "technologies": [
        "Wireshark",
        "Nmap",
        "TCP/IP",
        "DNS",
        "ARP",
        "ICMP"
      ],
      "topologySeed": 311,
      "image": null,
      "blankMedia": true,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    },
    {
      "id": "windows-monitoring",
      "index": "02",
      "kind": "cyber",
      "kindLabel": "Security Lab Project",
      "title": "Windows Security Monitoring Using Sysmon and Splunk",
      "status": "completed",
      "points": [
        "Windows security monitoring lab set up with Event Viewer and Sysmon.",
        "Security Event IDs 4624 and 4625 examined.",
        "Basic Splunk searches and security log analysis practised."
      ],
      "summary": "Set up a Windows security monitoring lab and practised reading security telemetry.",
      "activities": [
        "Set up a Windows security monitoring lab.",
        "Explored Windows Event Viewer and Sysmon logs.",
        "Examined Security Event IDs 4624 and 4625.",
        "Practised basic Splunk searches and security log analysis."
      ],
      "technologies": [
        "Sysmon",
        "Splunk",
        "Windows Event Viewer",
        "Log Analysis"
      ],
      "topologySeed": 457,
      "image": null,
      "blankMedia": true,
      "repo": {
        "url": null,
        "note": "GitHub repository link will be added here once published."
      }
    }
  ],
  "academicProjects": [
    {
      "id": "fake-news-detection",
      "index": "01",
      "kind": "academic",
      "kindLabel": "Academic Project",
      "emoji": "📰",
      "accent": "cyan",
      "status": "completed",
      "category": "Artificial Intelligence | Machine Learning | Natural Language Processing",
      "title": "Fake News Detection Using Machine Learning and NLP",
      "summary": "Academic research project detecting fake news on social media with NLP feature engineering and machine-learning classification, comparing six algorithms over BOW and TF-IDF pipelines.",
      "result": "Reported: Random Forest — 62.93% accuracy with Bag of Words",
      "points": [
        "NLP preprocessing, BOW and TF-IDF feature engineering.",
        "Compared Naïve Bayes, Decision Tree, Random Forest, Logistic Regression, SVM and MLP.",
        "Reported result: Random Forest 62.93% accuracy (BOW) per the project report."
      ],
      "activities": [
        "Text preprocessing, stop-word removal, tokenization and lemmatization.",
        "BOW vectorization and TF-IDF feature extraction.",
        "Trained and compared six machine-learning classifiers.",
        "Evaluated with accuracy, precision, recall and F1-score."
      ],
      "technologies": [
        "NLP",
        "BOW",
        "TF-IDF",
        "Random Forest",
        "Logistic Regression",
        "SVM",
        "MLP",
        "Naïve Bayes",
        "PCA",
        "t-SNE"
      ],
      "image": null,
      "repo": {
        "url": null,
        "note": null
      }
    },
    {
      "id": "deepfake-detection",
      "index": "02",
      "kind": "academic",
      "kindLabel": "Academic Project",
      "emoji": "🎭",
      "accent": "violet",
      "status": "completed",
      "category": "Artificial Intelligence | Deep Learning | Computer Vision",
      "title": "Deepfake Detection Using Deep Learning",
      "summary": "Academic deepfake image detection research using a two-stage pipeline: a custom CNN baseline followed by Xception transfer learning for real/fake image classification.",
      "result": "Reported: Xception transfer learning — ≈82.66% accuracy",
      "points": [
        "Two-stage approach: custom CNN baseline, then Xception transfer learning.",
        "Dlib face extraction, 224 × 224 inputs, Nadam and SGD experiments.",
        "Reported result: ≈82.66% accuracy with Xception per the project report."
      ],
      "activities": [
        "Built a custom CNN with convolutional, pooling, dense and dropout layers.",
        "Applied transfer learning with pre-trained Xception and ImageNet weights.",
        "Dlib-based face extraction and 224 × 224 image resizing.",
        "Nadam and SGD optimizer experiments on Google Colab GPU."
      ],
      "technologies": [
        "TensorFlow",
        "Keras",
        "Python",
        "Xception",
        "CNN",
        "Transfer Learning",
        "Dlib",
        "Google Colab",
        "ImageNet"
      ],
      "image": null,
      "repo": {
        "url": null,
        "note": null
      }
    }
  ],
  "academicDetails": {
    "fake-news-detection": {
      "meta": [
        "🏷️ Category: Artificial Intelligence | Machine Learning | Natural Language Processing",
        "✅ Status: Completed"
      ],
      "sections": [
        {
          "type": "prose",
          "title": "Project Overview",
          "paras": [
            "Developed an academic research project investigating the detection of fake news on social media using Natural Language Processing and machine-learning classification techniques.",
            "The study compares classical machine-learning classifiers over engineered text features and reports the strongest configuration from the project report."
          ]
        },
        {
          "type": "prose",
          "title": "Problem Statement",
          "paras": [
            "Social media distributes huge volumes of news content, mixing genuine reporting with fabricated stories. Manual verification cannot keep up with the volume and speed of sharing, so fake and real news need to be separated automatically from the text itself."
          ]
        },
        {
          "type": "prose",
          "title": "Research Objective",
          "paras": [
            "Investigate how well Natural Language Processing features (Bag of Words and TF-IDF) combined with machine-learning classifiers can detect fake news, and compare the explored algorithms to identify the strongest reported model."
          ]
        },
        {
          "type": "steps",
          "title": "Methodology",
          "items": [
            {
              "n": "01",
              "title": "Text preprocessing & data cleaning",
              "text": "Prepare raw news text for modelling."
            },
            {
              "n": "02",
              "title": "Stop-word removal, tokenization & lemmatization",
              "text": "Normalize the text corpus into analysis-ready tokens."
            },
            {
              "n": "03",
              "title": "Bag of Words (BOW) vectorization",
              "text": "Represent documents as word-count feature vectors."
            },
            {
              "n": "04",
              "title": "TF-IDF feature extraction",
              "text": "Weight terms by importance across the corpus."
            },
            {
              "n": "05",
              "title": "Machine-learning classification",
              "text": "Train and compare the explored classifiers on the engineered features."
            },
            {
              "n": "06",
              "title": "Tuning & evaluation",
              "text": "PCA, t-SNE, Grid Search and learning-curve analysis, with performance evaluated using accuracy, precision, recall and F1-score."
            }
          ]
        },
        {
          "type": "diagram",
          "title": "System Architecture / Workflow",
          "diagram": "fake-news"
        },
        {
          "type": "chips",
          "title": "Technologies & Tools",
          "items": [
            "Natural Language Processing",
            "Bag of Words",
            "TF-IDF",
            "Tokenization",
            "Lemmatization",
            "Stop-word Removal",
            "PCA",
            "t-SNE",
            "Grid Search",
            "Learning Curves"
          ]
        },
        {
          "type": "chips",
          "title": "Algorithms & Models",
          "items": [
            "Naïve Bayes",
            "Decision Tree",
            "Random Forest",
            "Logistic Regression",
            "Support Vector Machine (SVM)",
            "Multi-Layer Perceptron (MLP)"
          ]
        },
        {
          "type": "prose",
          "title": "Experimental Results",
          "paras": [
            "Random Forest achieved 62.93% accuracy using Bag of Words according to the project report.",
            "Logistic Regression also showed strong performance when Bag of Words was combined with speaker background and political affiliation features.",
            "No other numerical results are reported here — unsupported metrics for the remaining algorithms are intentionally not displayed."
          ]
        },
        {
          "type": "checks",
          "title": "Key Findings",
          "items": [
            "Random Forest with Bag of Words is the strongest configuration reported in the project report (62.93% accuracy).",
            "Logistic Regression performs strongly when BOW features are enriched with speaker background and political affiliation.",
            "Six machine-learning algorithms were compared over the same NLP feature pipelines.",
            "Feature engineering choice (BOW vs TF-IDF vs enriched features) materially influences classification performance."
          ]
        },
        {
          "type": "checks",
          "title": "Key Learning Outcomes",
          "items": [
            "NLP preprocessing and feature engineering.",
            "Text classification with classical machine-learning models.",
            "Machine-learning algorithm comparison.",
            "Model evaluation and interpretation (accuracy, precision, recall, F1-score).",
            "Challenges involving dataset bias and misinformation detection."
          ]
        }
      ]
    },
    "deepfake-detection": {
      "meta": [
        "🏷️ Category: Artificial Intelligence | Deep Learning | Computer Vision",
        "✅ Status: Completed"
      ],
      "sections": [
        {
          "type": "prose",
          "title": "Project Overview",
          "paras": [
            "Developed an academic deepfake image detection research project using deep-learning techniques to distinguish genuine images from manipulated or AI-generated images.",
            "The research focuses on image-based real/fake classification — it does not claim real-time video, audio or multimodal deepfake detection."
          ]
        },
        {
          "type": "prose",
          "title": "Problem Statement",
          "paras": [
            "Manipulated and AI-generated images (deepfakes) are increasingly difficult to distinguish from genuine photographs by eye. An automated image-based approach is needed to classify images as real or fake with measurable accuracy."
          ]
        },
        {
          "type": "prose",
          "title": "Research Objective",
          "paras": [
            "Build and compare a two-stage deep-learning pipeline for deepfake image detection: a custom CNN baseline versus transfer learning with the pre-trained Xception architecture, and quantify which approach classifies real/fake images better."
          ]
        },
        {
          "type": "steps",
          "title": "Methodology",
          "items": [
            {
              "n": "S1",
              "title": "Stage 1 — Custom CNN baseline",
              "text": "Build a custom Convolutional Neural Network with convolutional, pooling, dense and dropout layers; extract visual features from images and evaluate a baseline classification model."
            },
            {
              "n": "S2",
              "title": "Stage 2 — Transfer learning",
              "text": "Use the pre-trained Xception architecture with ImageNet weights for real/fake image classification, finished with a dense output layer using sigmoid activation."
            },
            {
              "n": "03",
              "title": "Data preparation",
              "text": "Dlib-based face extraction and image resizing to 224 × 224 for binary real/fake classification."
            },
            {
              "n": "04",
              "title": "Training experiments",
              "text": "Nadam and SGD optimizer experiments on Google Colab GPU infrastructure."
            }
          ]
        },
        {
          "type": "diagram",
          "title": "System Architecture / Workflow",
          "diagram": "deepfake"
        },
        {
          "type": "chips",
          "title": "Technologies & Tools",
          "items": [
            "TensorFlow",
            "Keras",
            "Python",
            "Dlib",
            "Google Colab (GPU)",
            "ImageNet Pre-trained Weights",
            "224 × 224 Image Resizing",
            "Binary Classification"
          ]
        },
        {
          "type": "chips",
          "title": "Algorithms & Models",
          "items": [
            "Custom CNN (convolution, pooling, dense, dropout)",
            "Xception Transfer Learning",
            "Sigmoid Output Layer",
            "Nadam Optimizer",
            "SGD Optimizer"
          ]
        },
        {
          "type": "prose",
          "title": "Experimental Results",
          "paras": [
            "The research report states that the Xception transfer-learning approach achieved approximately 82.66% classification accuracy, improving on the custom CNN baseline.",
            "No other numerical results are reported here — unsupported metrics are intentionally not displayed."
          ]
        },
        {
          "type": "checks",
          "title": "Key Findings",
          "items": [
            "Transfer learning with Xception (~82.66% accuracy per the report) improves on the custom CNN baseline.",
            "A two-stage design — custom CNN first, then pre-trained architectures — gives a clear comparison path.",
            "Face extraction with Dlib and fixed 224 × 224 inputs standardize the classification pipeline.",
            "Optimizer choice (Nadam vs SGD) is a practical lever for deep-learning training performance."
          ]
        },
        {
          "type": "checks",
          "title": "Key Learning Outcomes",
          "items": [
            "CNN architecture and feature extraction.",
            "Deep-learning model training.",
            "Transfer learning with pre-trained architectures.",
            "Image classification (binary real/fake).",
            "Model evaluation and optimization.",
            "Challenges involving dataset size and computational resources."
          ]
        }
      ]
    }
  },
  "academicWorkflows": {
    "fake-news": {
      "accent": "cyan",
      "caption": "Illustrative workflow diagram — not a screenshot or experimental evidence",
      "nodes": [
        {
          "icon": "📰",
          "label": "News Text"
        },
        {
          "icon": "🧹",
          "label": "Data Preprocessing"
        },
        {
          "icon": "🔤",
          "label": "Tokenization"
        },
        {
          "icon": "🔢",
          "label": "BOW / TF-IDF"
        },
        {
          "icon": "🤖",
          "label": "ML Classification"
        },
        {
          "icon": "✅",
          "label": "Fake / Real Prediction"
        }
      ]
    },
    "deepfake": {
      "accent": "violet",
      "caption": "Illustrative workflow diagram — not a screenshot or experimental evidence",
      "nodes": [
        {
          "icon": "🖼️",
          "label": "Input Image"
        },
        {
          "icon": "👤",
          "label": "Face Extraction"
        },
        {
          "icon": "📐",
          "label": "Image Preprocessing"
        },
        {
          "icon": "🧠",
          "label": "CNN / Xception"
        },
        {
          "icon": "✨",
          "label": "Feature Extraction"
        },
        {
          "icon": "🔍",
          "label": "Real / Fake Classification"
        }
      ]
    }
  },
  "securityGalleries": {
    "traffic-analysis": [
      {
        "src": "images/security-projects/sp-01/project-thumbnail.svg",
        "caption": "Project thumbnail — SP-01 workstation overview"
      },
      {
        "src": "images/security-projects/sp-01/wireshark-packet-capture.svg",
        "caption": "Wireshark packet capture (simulated lab visual)"
      },
      {
        "src": "images/security-projects/sp-01/nmap-terminal.svg",
        "caption": "Nmap host discovery & port scan terminal (simulated)"
      },
      {
        "src": "images/security-projects/sp-01/network-topology.svg",
        "caption": "Lab network topology (illustrative diagram)"
      },
      {
        "src": "images/security-projects/sp-01/protocol-analysis.svg",
        "caption": "Protocol analysis — TCP, UDP, DNS, ARP, ICMP"
      },
      {
        "src": "images/security-projects/sp-01/project-workflow.svg",
        "caption": "Project workflow (illustrative diagram)"
      }
    ],
    "windows-monitoring": [
      {
        "src": "images/security-projects/sp-02/project-thumbnail.svg",
        "caption": "Project thumbnail — SP-02 monitoring workstation"
      },
      {
        "src": "images/security-projects/sp-02/event-viewer.svg",
        "caption": "Windows Event Viewer — Security log, Events 4624/4625 (simulated)"
      },
      {
        "src": "images/security-projects/sp-02/sysmon-monitoring.svg",
        "caption": "Sysmon Operational events (sample data)"
      },
      {
        "src": "images/security-projects/sp-02/powershell-events.svg",
        "caption": "PowerShell Get-WinEvent queries (simulated)"
      },
      {
        "src": "images/security-projects/sp-02/splunk-dashboard.svg",
        "caption": "Splunk security monitoring dashboard (sample data)"
      },
      {
        "src": "images/security-projects/sp-02/security-workflow.svg",
        "caption": "Security monitoring workflow (illustrative diagram)"
      }
    ]
  },
  "labs": [
    {
      "id": "static-default-routing",
      "title": "Static & Default Routing Configuration",
      "category": "Routing",
      "status": "completed",
      "tools": [
        "GNS3",
        "Cisco IOS",
        "Ping / Traceroute"
      ],
      "emoji": "lucide:CornerDownRight",
      "objective": "Configure static and default routes across GNS3 topologies and verify how routers choose paths to remote networks.",
      "outcome": "Configured and verified static and default routing across the topology, with every hop confirmed using Ping and Traceroute.",
      "points": [
        "Configured static routes to reach specific remote networks",
        "Set default routes as the gateway of last resort",
        "Verified path selection with show ip route",
        "Tested reachability end-to-end with Ping and Traceroute"
      ]
    },
    {
      "id": "multi-area-ospf",
      "title": "Multi-Area OSPF Configuration",
      "category": "Routing",
      "status": "completed",
      "tools": [
        "GNS3",
        "Cisco IOS",
        "Wireshark"
      ],
      "emoji": "lucide:Waypoints",
      "objective": "Configure OSPF multi-area networks and analyze the neighbor adjacency process, LSA types, and LSDB to understand dynamic route propagation.",
      "outcome": "Mastered OSPF adjacency states, DR/BDR election mechanics, and LSA type behavior across standard, stub, and NSSA areas.",
      "points": [
        "Configured OSPF neighbor relationships and observed Hello/DBD/LSR/LSU exchanges",
        "Verified OSPF adjacency states from Init to Full using show ip ospf neighbor",
        "Analyzed LSA Types 1–5 propagation across multi-area topologies",
        "Tested DR/BDR election on multi-access segments",
        "Verified LSDB consistency using show ip ospf database across areas"
      ]
    },
    {
      "id": "eigrp-fundamentals",
      "title": "EIGRP Fundamentals and Routing Practice",
      "category": "Routing",
      "status": "practising",
      "tools": [
        "GNS3",
        "Cisco IOS"
      ],
      "emoji": "lucide:Zap",
      "objective": "Build EIGRP adjacencies and practise the fundamentals of Cisco’s advanced distance-vector routing protocol.",
      "outcome": "EIGRP neighbours and routes verified in the lab; practice continuing on advanced scenarios such as summarisation and variance.",
      "points": [
        "Configured EIGRP processes and advertised networks",
        "Verified neighbour relationships with show ip eigrp neighbors",
        "Observed feasible distance and successor route selection",
        "Practised route verification and basic troubleshooting"
      ]
    },
    {
      "id": "vlan-trunking-intervlan",
      "title": "VLAN, Trunking & Inter-VLAN Routing",
      "category": "Switching",
      "status": "completed",
      "tools": [
        "GNS3",
        "Cisco IOS"
      ],
      "emoji": "lucide:Layers",
      "objective": "Segment a network with VLANs, carry traffic across trunk links, and route traffic between VLANs.",
      "outcome": "Configured and verified VLANs, trunks and Inter-VLAN routing — segmented traffic confirmed between VLANs.",
      "points": [
        "Created and assigned VLANs across switches",
        "Configured trunk links and verified VLAN tagging",
        "Practised Inter-VLAN routing between segments",
        "Verified separation and connectivity between VLANs"
      ]
    },
    {
      "id": "stp-rstp-etherchannel",
      "title": "STP/RSTP and EtherChannel Practice",
      "category": "Switching",
      "status": "practising",
      "tools": [
        "GNS3",
        "Cisco IOS",
        "LACP / PAgP"
      ],
      "emoji": "lucide:GitBranch",
      "objective": "Build redundant Layer 2 topologies, observe Spanning Tree root bridge election, port role assignment, and measure RSTP convergence time during link failures.",
      "outcome": "Understood STP/RSTP loop prevention mechanisms, root bridge manipulation, and how to design loop-free switched networks with fast failover.",
      "points": [
        "Built redundant L2 topologies and observed STP root bridge election",
        "Modified bridge priorities to control root bridge placement",
        "Simulated link failures and measured RSTP convergence time",
        "Identified Designated, Root, and Blocked port roles across the topology",
        "Compared STP vs RSTP convergence behavior under identical failure scenarios"
      ]
    },
    {
      "id": "dhcp-implementation",
      "title": "DHCP Implementation, Scopes, Reservations & DORA Analysis",
      "category": "Network Services",
      "status": "completed",
      "tools": [
        "GNS3",
        "Cisco IOS",
        "Wireshark"
      ],
      "emoji": "lucide:ServerCog",
      "objective": "Configure DHCP scopes, exclusions and reservations, and observe the full DORA lease lifecycle at packet level.",
      "outcome": "Configured the DHCP service and verified the complete DORA lease lifecycle using Wireshark captures.",
      "points": [
        "Configured DHCP pools, exclusions and reservations",
        "Observed the DORA process in Wireshark captures",
        "Verified client lease acquisition and renewal",
        "Practised DHCP troubleshooting scenarios"
      ]
    },
    {
      "id": "dns-resolution",
      "title": "DNS Resolution and Network Services Testing",
      "category": "Network Services",
      "status": "practising",
      "tools": [
        "GNS3",
        "Wireshark"
      ],
      "emoji": "lucide:GlobeLock",
      "objective": "Practise DNS name resolution and verify DNS traffic while testing network services in the lab.",
      "outcome": "Core DNS resolution verified with packet captures; practice continuing on further network-service tests.",
      "points": [
        "Configured DNS resolution in the lab",
        "Captured DNS query and response traffic in Wireshark",
        "Verified name-to-address resolution from clients",
        "Practised network-service testing alongside DNS"
      ]
    },
    {
      "id": "connectivity-troubleshooting",
      "title": "Connectivity Troubleshooting Using Ping, Traceroute and Routing Tables",
      "category": "Troubleshooting & Packet Analysis",
      "status": "completed",
      "tools": [
        "GNS3",
        "Cisco IOS"
      ],
      "emoji": "lucide:Radar",
      "objective": "Diagnose connectivity issues systematically using Ping, Traceroute and routing tables.",
      "outcome": "Located and resolved connectivity issues using Ping, Traceroute and routing-table analysis.",
      "points": [
        "Verified reachability hop-by-hop with Ping",
        "Traced paths and located failure points with Traceroute",
        "Inspected routing tables for missing or incorrect entries",
        "Applied a structured troubleshooting method to restore connectivity"
      ]
    },
    {
      "id": "wireshark-protocols",
      "title": "Wireshark Analysis of TCP, UDP, DNS, ARP and ICMP",
      "category": "Troubleshooting & Packet Analysis",
      "status": "completed",
      "tools": [
        "Wireshark",
        "GNS3"
      ],
      "emoji": "logo:images/tech/wireshark.svg",
      "objective": "Understand how ARP resolves MAC addresses and how ICMP (ping) behaves across same-network and cross-network communication, using packet-level analysis.",
      "outcome": "Gained deep understanding of Layer 2/3 address resolution, gateway behavior, and how to diagnose connectivity issues through packet captures.",
      "points": [
        "Investigated ARP and ICMP behavior across same-network and cross-network scenarios",
        "Captured ARP request/reply and ICMP echo packets in Wireshark",
        "Analyzed MAC-to-IP resolution process and gateway ARP interactions",
        "Compared ARP tables before and after communication to observe dynamic learning",
        "Troubleshot communication issues using packet-level inspection"
      ]
    },
    {
      "id": "nmap-discovery",
      "title": "Nmap Host Discovery and Port Scanning Basics",
      "category": "Troubleshooting & Packet Analysis",
      "status": "completed",
      "tools": [
        "Nmap",
        "Lab VMs"
      ],
      "emoji": "logo:images/tech/nmap.svg",
      "objective": "Perform host discovery and basic port scanning against lab targets with Nmap.",
      "outcome": "Discovered live hosts and identified open ports with Nmap against the lab targets.",
      "points": [
        "Discovered live hosts on the lab network",
        "Ran basic TCP connect and SYN scans",
        "Identified open ports and running services",
        "Compared results across targets to validate findings"
      ]
    },
    {
      "id": "sysmon-event-viewer",
      "title": "Windows Event Viewer and Sysmon Analysis",
      "category": "Security Monitoring",
      "status": "completed",
      "tools": [
        "Sysmon",
        "Windows",
        "Event Viewer"
      ],
      "emoji": "logo:images/tech/windows.svg",
      "objective": "Monitor Windows activity with Event Viewer and Sysmon, and review key security events.",
      "outcome": "Collected and analysed Windows event and Sysmon logs, including the key sign-in events 4624 and 4625.",
      "points": [
        "Collected Windows events in Event Viewer",
        "Configured and reviewed Sysmon logging",
        "Examined Security events 4624 and 4625",
        "Practised reading process and network activity from Sysmon"
      ]
    },
    {
      "id": "splunk-basic-searches",
      "title": "Splunk Basic Searches and Security Log Review",
      "category": "Security Monitoring",
      "status": "practising",
      "tools": [
        "Splunk",
        "Sysmon"
      ],
      "emoji": "logo:images/tech/splunk.svg",
      "objective": "Ingest, index, and analyze security logs from multiple sources using Splunk. Build queries and dashboards for real-time security monitoring and threat detection.",
      "outcome": "Built functional Splunk dashboards for security monitoring, capable of detecting brute-force attacks, anomalous logins, and correlating events across log sources.",
      "points": [
        "Ingested and indexed Windows event logs, syslog, and firewall logs into Splunk",
        "Created SPL queries to detect brute-force login attempts and anomalous traffic",
        "Built real-time dashboards for security event monitoring and alerting",
        "Correlated events across multiple log sources to identify attack patterns",
        "Configured scheduled alerts for high-severity security events"
      ]
    }
  ],
  "labCategories": [
    "Routing",
    "Switching",
    "Network Services",
    "Troubleshooting & Packet Analysis",
    "Security Monitoring"
  ],
  "labStatuses": {
    "completed": {
      "label": "Completed",
      "className": "status-completed"
    },
    "practising": {
      "label": "Practising",
      "className": "status-practising"
    },
    "planned": {
      "label": "Planned",
      "className": "status-planned"
    }
  },
  "publications": [
    {
      "id": "advanced-fake-news",
      "title": "Advanced Fake News Detection in Social Media Using Machine Learning Models and Natural Language Processing",
      "status": "Completed",
      "points": [
        "Focused on detecting fake news circulating on social media platforms using machine-learning models.",
        "Combined natural-language-processing techniques with ML classifiers for text-based credibility analysis.",
        "Research completed — paper PDF or official link can be added here when available."
      ],
      "technologies": [
        "Machine Learning",
        "NLP",
        "Python",
        "Text Classification"
      ],
      "url": null,
      "pdf": null
    },
    {
      "id": "deepfake-detection",
      "title": "Deepfake Detection Using Deep Learning",
      "status": "Completed",
      "points": [
        "Explored deep-learning approaches for identifying deepfake media content.",
        "Studied model-driven detection methods as part of academic research.",
        "Research completed — paper PDF or official link can be added here when available."
      ],
      "technologies": [
        "Deep Learning",
        "Python",
        "Neural Networks",
        "Media Forensics"
      ],
      "url": null,
      "pdf": null
    },
    {
      "id": "osint-research",
      "title": "OSINT Research for Cybercrime Awareness and Social Media Investigation",
      "status": "Ongoing",
      "points": [
        "Ongoing public-source intelligence research using openly available information and online investigation resources.",
        "Connected to the cybercrime awareness and social-media investigation work from my volunteer experience.",
        "Findings and write-up will be added here once the research is complete."
      ],
      "technologies": [
        "OSINT",
        "Open-Source Research",
        "Social Media Investigation"
      ],
      "url": null,
      "pdf": null
    }
  ],
  "training": {
    "org": "Tungabhadra Networks",
    "title": "Hands-on Networking Training",
    "type": "Training Program",
    "duration": "45 days",
    "period": "October 2025",
    "bullets": [
      "Practised networking fundamentals.",
      "Worked on GNS3-based routing and switching exercises.",
      "Configured simulated networking environments."
    ],
    "note": "Listed under Training — not employment."
  },
  "volunteer": {
    "org": "WingCode Partner / CyberHelps",
    "title": "Cybercrime Research & Awareness Volunteer",
    "type": "Unpaid Volunteer Experience",
    "period": "January 2026 – August 2026",
    "bullets": [
      "Supported individuals seeking assistance with cybercrime-related concerns by clarifying queries and explaining relevant reporting procedures.",
      "Contributed to cybercrime awareness initiatives through educational presentations and awareness materials.",
      "Conducted open-source intelligence (OSINT) research using publicly available information and online investigation resources.",
      "Assisted with social media investigations involving suspicious, fraudulent and impersonation profiles.",
      "Supported victims in reporting suspicious social media accounts through appropriate platform reporting channels; some reported accounts were subsequently removed following platform action.",
      "Assisted with digital evidence identification, documentation and research report preparation.",
      "Prepared investigation summaries and supporting documentation for cybercrime awareness and victim-support activities."
    ],
    "disclaimer": "Unpaid community volunteer engagement. This role did not involve law-enforcement authority or official investigative powers."
  },
  "certifications": [
    {
      "name": "Introduction to Cybersecurity",
      "issuer": "Cisco Networking Academy",
      "type": "Certification",
      "url": null,
      "note": "Credential link pending verification"
    },
    {
      "name": "AWS Academy Cloud Foundations (AWS Academy Graduate)",
      "issuer": "AWS Academy",
      "type": "Certification",
      "url": null,
      "note": "Credential link pending verification"
    },
    {
      "name": "CCNA Training",
      "issuer": "Simplilearn",
      "type": "Training",
      "url": null,
      "note": "Credential link pending verification"
    },
    {
      "name": "Multipass VM Security",
      "issuer": "Udemy",
      "type": "Course",
      "url": null,
      "note": "Credential link pending verification"
    },
    {
      "name": "SOC Analyst",
      "issuer": "Udemy",
      "type": "Course",
      "url": null,
      "note": "Credential link pending verification"
    },
    {
      "name": "ISO 27001 / Cybersecurity Training",
      "issuer": "IHACK Academy",
      "type": "Training",
      "url": null,
      "note": "Credential link pending verification"
    }
  ],
  "syms": {
    "DHCP": "📋",
    "IPv4": "4️⃣",
    "Subnetting": "✂️",
    "GNS3": "🖥️",
    "Wireshark": "🦈",
    "Cisco IOS": "⌨️",
    "VLAN": "🏷️",
    "Trunking": "🔗",
    "Inter-VLAN Routing": "🔗",
    "STP": "🌳",
    "RSTP": "🌳",
    "EtherChannel": "⛓️",
    "LACP": "⛓️",
    "PAgP": "⛓️",
    "OSPF": "🗺️",
    "NAT": "🚪",
    "PAT": "🚪",
    "Cisco Packet Tracer": "🧪",
    "Multi-Area OSPF": "🗺️",
    "Dynamic Routing": "🔄",
    "LSDB": "📚",
    "LSA": "🧾",
    "HSRP": "🤝",
    "VRRP": "🤝",
    "First-Hop Redundancy": "🤝",
    "IPv6": "6️⃣",
    "Dual-Stack": "🔁",
    "NDP": "📇",
    "ICMPv6": "📶",
    "BGP": "🌐",
    "eBGP": "🌐",
    "AS Path": "🛤️",
    "MPLS": "🚇",
    "Layer 3 VPN": "🔐",
    "VRF": "📦",
    "LDP": "🔗",
    "WAN": "🌐",
    "LAN": "🏠",
    "Default Routing": "↩️",
    "ACL": "🚧",
    "IPsec": "🔐",
    "IKE": "🔑",
    "VPN": "🔐",
    "Firewall": "🧱",
    "DMZ": "🛡️",
    "Zone-Based Policy": "🛡️",
    "SNMP": "📈",
    "Syslog": "📜",
    "Zabbix": "📊",
    "Monitoring": "👁️",
    "Python": "🐍",
    "Ansible": "⚙️",
    "Automation": "🤖",
    "Git": "🌿",
    "WLAN": "📡",
    "Wireless": "📡",
    "Controller": "🎛️",
    "802.11": "📡",
    "AWS": "☁️",
    "VPC": "☁️",
    "Subnets": "✂️",
    "Route Tables": "📑",
    "Security Groups": "🛡️",
    "QoS": "🎚️",
    "Classification": "🏷️",
    "Marking": "🏷️",
    "Queuing": "⏳",
    "VoIP": "☎️",
    "SIP": "📞",
    "Voice VLAN": "🏷️",
    "Nmap": "🔍",
    "TCP/IP": "📶",
    "DNS": "📇",
    "ARP": "📇",
    "ICMP": "📶",
    "Sysmon": "🪟",
    "Splunk": "📊",
    "Windows Event Viewer": "🪟",
    "Log Analysis": "🔎",
    "NLP": "💬",
    "BOW": "🔤",
    "TF-IDF": "🔢",
    "Random Forest": "🌲",
    "Logistic Regression": "📈",
    "SVM": "➗",
    "MLP": "🧠",
    "Naïve Bayes": "🎲",
    "PCA": "📉",
    "t-SNE": "🌀",
    "TensorFlow": "🧮",
    "Keras": "🧬",
    "Xception": "🖼️",
    "CNN": "🧠",
    "Transfer Learning": "🔄",
    "Dlib": "👤",
    "Google Colab": "🧪",
    "ImageNet": "🖼️",
    "Lab VMs": "🧰",
    "Windows": "🪟",
    "Linux": "🐧",
    "RHEL fundamentals": "🐧"
  },
  "maskedLogos": {
    "Wireshark": "images/tech/wireshark.svg",
    "Python": "images/tech/python.svg",
    "Cisco IOS": "images/tech/cisco.svg",
    "Cisco Packet Tracer": "images/tech/cisco.svg",
    "Splunk": "images/tech/splunk.svg",
    "Ansible": "images/tech/ansible.svg",
    "TensorFlow": "images/tech/tensorflow.svg",
    "Keras": "images/tech/keras.svg",
    "Git": "images/tech/git.svg",
    "Google Colab": "images/tech/googlecolab.svg",
    "AWS": "images/tech/amazonwebservices.svg",
    "VPC": "images/tech/amazonwebservices.svg",
    "Windows": "images/tech/windows.svg",
    "Sysmon": "images/tech/windows.svg",
    "Windows Event Viewer": "images/tech/windows.svg"
  },
  "imageLogos": {
    "Nmap": "images/tech/nmap.svg",
    "Zabbix": "images/tech/zabbix.svg"
  }
};
