/* Rich technical writeups for the 9 planned networking projects, the 2
   cybersecurity lab projects and 2 academic projects. Planned entries are
   written honestly as designs/configuration plans, not completed deployments.
   Lab screenshot slots stay empty for future user uploads. */
window.DETAILS_MORE = {
  /* ============================ PLANNED (11–19) ========================= */
  'acls-filtering': {
    objective: 'I worked out a standard and extended ACL design for filtering traffic at network boundaries. The plan is to allow only the required flows between user, server and management segments and verify permitted and denied traffic in the lab.',
    problem: 'Without access lists, every routed segment can reach every other segment. That leaves servers, management interfaces and guest devices exposed to traffic they should never receive.',
    solution: 'I planned numbered standard ACLs for broad source-based filtering and named extended ACLs for precise source, destination and protocol control, placed close to the source so unwanted traffic is dropped early.',
    architecture: 'A boundary router separates a user VLAN, a server VLAN and a management VLAN. Extended ACLs are applied inbound on user-facing subinterfaces with an implicit deny at the end, while explicit permit statements cover DNS, HTTP/HTTPS, ICMP and required management access.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['ACL', 'Standard ACL', 'Extended ACL', 'Cisco IOS'],
    tasks: [
      { title: 'Define the traffic policy', text: 'List exactly which source/destination/protocol pairs are allowed before writing any ACL lines.', cmd: 'Users 192.168.10.0/24 -> DNS, HTTP/HTTPS, ICMP\nUsers 192.168.10.0/24 -> Server VLAN 192.168.20.0/24 (specific ports)\nDeny all other cross-segment traffic' },
      { title: 'Write a named extended ACL', text: 'Use explicit permit lines followed by the implicit deny behaviour of Cisco ACLs.', cmd: 'R1(config)# ip access-list extended USERS-TO-SERVERS\nR1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443\nR1(config-ext-nacl)# permit udp 192.168.10.0 0.0.0.255 any eq domain\nR1(config-ext-nacl)# permit icmp 192.168.10.0 0.0.0.255 any' },
      { title: 'Add a standard ACL for management', text: 'Restrict VTY access to the administrative workstation subnet only.', cmd: 'R1(config)# access-list 10 permit 192.168.30.0 0.0.0.255\nR1(config)# line vty 0 4\nR1(config-line)# access-class 10 in' },
      { title: 'Apply ACLs close to the source', text: 'Bind the extended ACL inbound on the user gateway subinterface.', cmd: 'R1(config)# interface gigabitEthernet0/0.10\nR1(config-subif)# ip access-group USERS-TO-SERVERS in' },
      { title: 'Plan verification', text: 'Test one permitted and one denied flow from a user PC and inspect ACL hit counters.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned ACL verification commands',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show access-lists',
        'kumar# show ip interface gigabitEthernet0/0.10 | include access list',
        'kumar# ping 192.168.20.10 source 192.168.10.10',
        'kumar# telnet 192.168.20.10 443',
        'kumar# clear access-list counters'
      ]
    },
    verification: [
      'show access-lists to confirm entries and match counters.',
      'show ip interface to confirm ACL direction and binding.',
      'Ping permitted hosts and confirm denied hosts time out.',
      'Check that VTY access is restricted to the management subnet.'
    ],
    outcomes: [
      'A clear least-privilege access policy for user, server and management segments.',
      'Consistent use of wildcard masks and ACL placement close to traffic sources.',
      'Verification steps ready for when the lab build is executed.'
    ],
    learnings: [
      { icon: '🚧', title: 'Implicit Deny', text: 'Every ACL ends with an implicit deny, so permitted traffic must be listed explicitly.' },
      { icon: '📍', title: 'Placement Matters', text: 'Standard ACLs go close to the destination; extended ACLs go close to the source.' },
      { icon: '🔢', title: 'Wildcard Masks', text: 'Wildcards are inverted subnet masks — accuracy here decides what the ACL actually matches.' },
      { icon: '📊', title: 'Hit Counters', text: 'show access-lists counters tell you which lines are working and which are unused.' }
    ],
    screenshots: [
      { label: 'ACL boundary topology', file: 'acl-topology.png' },
      { label: 'Extended ACL configuration', file: 'acl-config.png' },
      { label: 'Permitted / denied flow tests', file: 'acl-tests.png' },
      { label: 'show access-lists hit counters', file: 'acl-counters.png' }
    ]
  },

  'ipsec-site-to-site': {
    objective: 'I planned a site-to-site IPsec VPN so two private LANs can communicate securely across an untrusted transit network. The design covers IKE Phase 1, IPsec Phase 2 and the NAT exemption needed so VPN traffic is not translated.',
    problem: 'Sending private branch traffic across a public or shared network in clear text exposes internal addresses and payloads. Simple encryption at the application layer does not protect all the protocols a site needs.',
    solution: 'I worked out a mirrored ISAKMP/IKE policy with pre-shared keys, a matching ESP transform set, a crypto ACL defining interesting traffic, and a crypto map applied to the outside interface, plus a deny statement in the NAT ACL.',
    architecture: 'Two edge routers with public-facing outside interfaces sit in front of private LANs. Phase 1 (ISAKMP/IKE) authenticates the peers and creates a secure management channel; Phase 2 negotiates IPsec SAs for the traffic matched by the mirrored crypto ACLs.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['IPsec', 'IKE', 'ISAKMP', 'ESP', 'AES-256', 'SHA-256', 'DH Group 14'],
    tasks: [
      { title: 'Define interesting traffic', text: 'Match only the subnet-to-subnet flows that should be protected; the far-end ACL must be an exact mirror.', cmd: 'R1(config)# ip access-list extended VPN-TRAFFIC\nR1(config-ext-nacl)# permit ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255' },
      { title: 'Configure IKE Phase 1 policy', text: 'Use modern AES-256, SHA-256 and DH group 14 with a pre-shared key on both peers.', cmd: 'R1(config)# crypto isakmp policy 10\nR1(config-isakmp)# encryption aes 256\nR1(config-isakmp)# hash sha256\nR1(config-isakmp)# authentication pre-share\nR1(config-isakmp)# group 14\nR1(config)# crypto isakmp key LABKEY address 203.0.113.2' },
      { title: 'Configure the IPsec transform set', text: 'Set ESP with AES-256 encryption and SHA-256 integrity in tunnel mode.', cmd: 'R1(config)# crypto ipsec transform-set VPN-TS esp-aes 256 esp-sha256-hmac\nR1(cfg-crypto-trans)# mode tunnel' },
      { title: 'Assemble and apply the crypto map', text: 'Tie together peer, transform set and crypto ACL, then bind it to the outside interface.', cmd: 'R1(config)# crypto map CMAP 10 ipsec-isakmp\nR1(config-crypto-map)# set peer 203.0.113.2\nR1(config-crypto-map)# set transform-set VPN-TS\nR1(config-crypto-map)# match address VPN-TRAFFIC\nR1(config)# interface gigabitEthernet0/0\nR1(config-if)# crypto map CMAP' },
      { title: 'Exempt VPN traffic from NAT', text: 'Place a deny line above the NAT permit so protected subnets keep their original addresses.', cmd: 'R1(config)# ip access-list extended NAT-ACL\nR1(config-ext-nacl)# deny ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255\nR1(config-ext-nacl)# permit ip 192.168.1.0 0.0.0.255 any' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned IPsec verification',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show crypto isakmp policy',
        'kumar# show crypto isakmp sa',
        'kumar# show crypto ipsec sa',
        'kumar# show crypto session',
        'kumar# show crypto map',
        '! Expected: QM_IDLE for IKE SA and UP-ACTIVE for the crypto session'
      ]
    },
    verification: [
      'show crypto isakmp sa should show QM_IDLE and ACTIVE.',
      'show crypto ipsec sa should show active inbound and outbound SAs with increasing packet counters.',
      'show crypto session should report UP-ACTIVE with the correct peer.',
      'Traffic initiated from the remote LAN should bring up the tunnel.'
    ],
    outcomes: [
      'A complete, mirrored IPsec design with modern cryptographic parameters.',
      'Awareness of the NAT exemption rule that breaks most first-time VPN labs.',
      'A concrete verification checklist ready for lab execution.'
    ],
    learnings: [
      { icon: '🔐', title: 'Two Phases', text: 'IKE establishes the authenticated management SA; IPsec protects the actual data flows.' },
      { icon: '🪞', title: 'Mirrored ACLs', text: 'The crypto ACL on the far end must reverse source and destination exactly.' },
      { icon: '🚫', title: 'NAT Exemption', text: 'VPN traffic must be denied in the NAT ACL or the peer will not match its crypto ACL.' },
      { icon: '⚡', title: 'Interesting Traffic', text: 'The tunnel only comes up when a packet matches the crypto ACL.' }
    ],
    screenshots: [
      { label: 'Site-to-site VPN topology', file: 'ipsec-topology.png' },
      { label: 'ISAKMP & transform-set config', file: 'ipsec-config.png' },
      { label: 'IKE / IPsec SA status', file: 'ipsec-sa.png' },
      { label: 'Encrypted traffic test', file: 'ipsec-ping.png' }
    ]
  },

  'firewall-dmz': {
    objective: 'I planned an enterprise firewall and DMZ layout with three security zones — inside, DMZ and outside — so public-facing services sit in an isolated segment instead of inside the internal LAN.',
    problem: 'Placing a public web or mail server directly on the corporate LAN means a compromise of that server gives an attacker direct Layer 2/3 reachability to internal users and databases.',
    solution: 'I designed zone-based policies where outside users can reach only specific DMZ services, DMZ hosts cannot initiate connections to the inside LAN, and internal hosts can reach the DMZ under controlled rules.',
    architecture: 'A zone-based firewall separates three interfaces: inside (trusted), DMZ (public services) and outside (internet). Policy maps inspect and enforce traffic between zone pairs. Public servers use private addressing with static NAT or published addresses in the DMZ.',
    tools: ['GNS3'],
    protocols: ['Firewall', 'DMZ', 'Zone-Based Policy', 'ACL', 'NAT'],
    tasks: [
      { title: 'Define security zones', text: 'Group interfaces into inside, DMZ and outside zones so policies are written between zones rather than individual ports.', cmd: 'FW(config)# zone security INSIDE\nFW(config)# zone security DMZ\nFW(config)# zone security OUTSIDE' },
      { title: 'Assign interfaces to zones', text: 'Bind each physical or subinterface to the correct security zone.', cmd: 'FW(config)# interface gigabitEthernet0/1\nFW(config-if)# zone-member security INSIDE\nFW(config)# interface gigabitEthernet0/2\nFW(config-if)# zone-member security DMZ' },
      { title: 'Allow only required DMZ services', text: 'Permit HTTP/HTTPS from outside to the DMZ web server and deny everything else by default.', cmd: 'FW(config)# ip access-list extended OUT-TO-DMZ\nFW(config-ext-nacl)# permit tcp any host 10.10.20.10 eq 443\nFW(config-ext-nacl)# permit tcp any host 10.10.20.10 eq 80' },
      { title: 'Block DMZ-to-inside initiation', text: 'Enforce that public servers cannot start connections into the internal network.', cmd: '! Zone-pair INSIDE->DMZ allowed; DMZ->INSIDE denied by default' },
      { title: 'Plan policy verification', text: 'Test outside→DMZ, DMZ→inside and inside→outside flows and inspect session logs.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned firewall checks',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show zone security',
        'kumar# show zone-pair security',
        'kumar# show policy-map type inspect zone-pair sessions',
        'kumar# show access-lists OUT-TO-DMZ'
      ]
    },
    verification: [
      'show zone security and show zone-pair security should list all zones and pairs.',
      'Outside host should reach the DMZ web server on allowed ports only.',
      'DMZ host should not be able to initiate a connection to an inside host.',
      'Inspection sessions should appear only for permitted flows.'
    ],
    outcomes: [
      'A three-zone design that keeps public services away from the internal LAN.',
      'Least-privilege rules written per zone pair.',
      'Verification plan covering both allowed and blocked directions.'
    ],
    learnings: [
      { icon: '🛡️', title: 'DMZ Purpose', text: 'A DMZ holds services that must be reachable from outside without exposing the inside LAN.' },
      { icon: '🧱', title: 'Default Deny', text: 'Firewall policy should permit only known required flows and block everything else.' },
      { icon: '🔀', title: 'Stateful Inspection', text: 'Return traffic for an allowed session is permitted automatically without a reverse rule.' },
      { icon: '📋', title: 'Rule Documentation', text: 'Writing the traffic matrix before configuring zones prevents accidental overly-broad rules.' }
    ],
    screenshots: [
      { label: 'Inside / DMZ / Outside topology', file: 'dmz-topology.png' },
      { label: 'Zone & policy-map configuration', file: 'dmz-zones.png' },
      { label: 'Allowed vs blocked flow tests', file: 'dmz-tests.png' },
      { label: 'Session inspection output', file: 'dmz-sessions.png' }
    ]
  },

  'network-monitoring': {
    objective: 'I planned a monitoring setup using SNMP polling for device and interface health, centralised Syslog for event review, and Zabbix dashboards and alerts for threshold breaches.',
    problem: 'Without monitoring, a failing interface, high CPU or repeated link flaps are noticed only when users report an outage. Logs scattered across devices also make incident review slow.',
    solution: 'I designed SNMP community-based polling from a central server, Syslog forwarding from routers and switches to a collector, and Zabbix items, triggers and actions for availability and interface error thresholds.',
    architecture: 'Network devices send traps and Syslog messages to a monitoring server, while Zabbix polls device OIDs on a schedule. Triggers evaluate thresholds such as interface down, high CPU or packet drops, and actions raise alerts for review.',
    tools: ['Zabbix', 'SNMP', 'Syslog'],
    protocols: ['SNMP', 'Syslog', 'Zabbix', 'Monitoring'],
    tasks: [
      { title: 'Enable SNMP on the devices', text: 'Configure an SNMP community with read-only access and contact/location information.', cmd: 'R1(config)# snmp-server community LABRO RO\nR1(config)# snmp-server contact sanjaykumartummala@gmail.com\nR1(config)# snmp-server location Lab-Rack' },
      { title: 'Enable Syslog forwarding', text: 'Send logging messages to the central collector with a consistent source interface.', cmd: 'R1(config)# logging host 192.168.50.10\nR1(config)# logging trap informational\nR1(config)# logging source-interface loopback0' },
      { title: 'Plan Zabbix host and items', text: 'Add devices as hosts and attach SNMP interface and CPU/availability templates.', cmd: 'Zabbix: Configuration → Hosts → Create host → SNMP interface → Templates' },
      { title: 'Define triggers and actions', text: 'Set thresholds for link down, high CPU and interface errors, then map them to notifications.', cmd: 'Trigger example: ifAvg(5m) > 80% CPU → Warning' },
      { title: 'Plan alert validation', text: 'Shut an interface in the lab and confirm the dashboard and alert respond.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned monitoring checks',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show snmp',
        'kumar# show logging | include %LINK|%LINEPROTO',
        'kumar# show snmp mib ifmib ifindex',
        '! Zabbix: Monitoring → Latest data / Problems / Trigger severity'
      ]
    },
    verification: [
      'show snmp should confirm the configured community and contact details.',
      'Zabbix host availability should show SNMP and ICMP as available.',
      'Shutting a lab interface should generate aSyslog message and a Zabbix problem.',
      'Restoring the interface should clear the trigger and log a link-up event.'
    ],
    outcomes: [
      'A practical design combining pulling (SNMP/Zabbix) and pushing (Syslog/traps).',
      'Clear thresholds and alert paths for common device and interface failures.',
      'Structured troubleshooting workflow for future lab implementation.'
    ],
    learnings: [
      { icon: '📈', title: 'Polling vs Traps', text: 'SNMP polling gives steady metrics; Syslog and traps give immediate event notifications.' },
      { icon: '📜', title: 'Centralised Logs', text: 'Sending logs to one collector makes correlation across devices possible.' },
      { icon: '🔔', title: 'Threshold Design', text: 'Triggers need sensible thresholds to avoid alert fatigue from noise.' },
      { icon: '🖥️', title: 'Dashboards', text: 'Interface health and availability views make trend and fault identification faster.' }
    ],
    screenshots: [
      { label: 'Monitoring server & device topology', file: 'monitoring-topology.png' },
      { label: 'SNMP & Syslog device config', file: 'monitoring-snmp-config.png' },
      { label: 'Zabbix host & dashboard view', file: 'monitoring-zabbix.png' },
      { label: 'Trigger / alert test', file: 'monitoring-alert.png' }
    ]
  },

  'network-automation': {
    objective: 'I planned a small network automation workflow using Python and Ansible so repeated configuration and verification tasks become consistent, inventory-driven and version-controlled with Git.',
    problem: 'Configuring multiple devices by hand invites typos and drift. Two routers that should have identical baseline settings slowly diverge, and verification becomes tedious as the lab grows.',
    solution: 'I designed an Ansible inventory of lab devices, idempotent playbooks for baseline configuration, and Python scripts for parsing command output and checking reachability — all stored in Git.',
    architecture: 'A control node holds the inventory, group variables, playbooks and Python helper scripts. Ansible pushes idempotent changes over SSH/NETCONF or IOS modules, while Python handles ad-hoc parsing and verification reports.',
    tools: ['Python', 'Ansible', 'Git'],
    protocols: ['Automation', 'Ansible', 'Python', 'Git', 'Idempotency'],
    tasks: [
      { title: 'Build the inventory', text: 'Group lab routers and switches with device-specific variables for management IP and credentials handled outside the repo.', cmd: '[routers]\nkumar-r1 ansible_host=192.168.50.11\nkumar-r2 ansible_host=192.168.50.12' },
      { title: 'Write an idempotent baseline playbook', text: 'Apply hostname, NTP, logging and SNMP settings using IOS modules rather than raw screen scraping.', cmd: '- name: Baseline IOS config\n  hosts: routers\n  tasks:\n    - cisco.ios.ios_hostname:\n        hostname: "{{ inventory_hostname }}"' },
      { title: 'Add verification with Python', text: 'Collect show command output and parse key fields into a readable check report.', cmd: 'python3 verify_lab.py --inventory inventory.ini --check ospf,interfaces' },
      { title: 'Version and review changes', text: 'Keep playbooks in Git with meaningful commits so every configuration change has a history.', cmd: 'git status\ngit add playbooks/ inventory.ini\ngit commit -m "Add baseline IOS playbook"' },
      { title: 'Plan dry-run validation', text: 'Use check mode first and compare before/after state before pushing real changes.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned Ansible workflow',
      lines: [
        '! Planned workflow — not yet executed in the lab',
        '$ ansible-inventory -i inventory.ini --graph',
        '$ ansible-playbook -i inventory.ini baseline.yml --check',
        '$ ansible-playbook -i inventory.ini baseline.yml',
        '$ python3 verify_lab.py --check ospf,interfaces'
      ]
    },
    verification: [
      'ansible-inventory --graph should show all hosts in the right groups.',
      'Running a playbook twice should report zero changes on the second run (idempotency).',
      'Python verification should flag any neighbour or interface state that differs from expected.',
      'Git diff should show exactly what changed in the configuration.'
    ],
    outcomes: [
      'A repeatable, reviewable approach to device configuration.',
      'Reduced risk of manual typos through idempotent playbooks.',
      'A verification script that turns raw CLI output into clear pass/fail checks.'
    ],
    learnings: [
      { icon: '🤖', title: 'Idempotency', text: 'A good automation task produces the same end state whether it runs once or ten times.' },
      { icon: '📒', title: 'Inventory as Source of Truth', text: 'Group variables keep device-specific details out of task logic.' },
      { icon: '🐍', title: 'Structured Parsing', text: 'Parsing CLI output is more reliable than matching strings blindly with regex.' },
      { icon: '🌿', title: 'Version Control', text: 'Storing network config in Git gives auditability and easy rollback.' }
    ],
    screenshots: [
      { label: 'Automation control-node topology', file: 'automation-topology.png' },
      { label: 'Inventory & playbook files', file: 'automation-playbook.png' },
      { label: 'Ansible check-mode run', file: 'automation-dryrun.png' },
      { label: 'Python verification report', file: 'automation-report.png' }
    ]
  },

  'wireless-lan': {
    objective: 'I planned a controller-based enterprise WLAN design covering AP placement, channel planning, roaming and a separate guest network with client isolation.',
    problem: 'In a busy office, uncoordinated APs on the same channel interfere with each other, guests end up on the corporate LAN, and users lose sessions when moving between access points.',
    solution: 'I designed a centrally managed WLAN with 2.4/5 GHz channel planning, overlapping coverage for roaming, VLAN separation for corporate and guest SSIDs, and WPA2/WPA3 security appropriate to each SSID.',
    architecture: 'A wireless LAN controller manages access points over the wired distribution network. Corporate and guest SSIDs map to separate VLANs and dynamic interfaces, with DHCP and firewall policy controlling guest access to the internet only.',
    tools: ['WLAN', 'Controller', '802.11'],
    protocols: ['WLAN', '802.11', 'Roaming', 'WPA2/WPA3', 'VLAN'],
    tasks: [
      { title: 'Plan AP coverage and channels', text: 'Lay out APs with enough overlap for roaming while keeping adjacent 2.4 GHz APs on non-overlapping channels 1, 6 and 11.', cmd: '2.4 GHz: channels 1 / 6 / 11 only\n5 GHz: 20/40 MHz channels with DFS avoided where needed' },
      { title: 'Separate corporate and guest SSIDs', text: 'Map each WLAN/SSID to its own VLAN and interface on the controller.', cmd: 'WLC(config)# wlan CORP 1 CORP-SSID\nWLC(config-wlan)# vlan 30\nWLC(config)# wlan GUEST 2 GUEST-SSID\nWLC(config-wlan)# vlan 40' },
      { title: 'Apply WLAN security', text: 'Use WPA2/WPA3-Enterprise with RADIUS for staff and a isolated guest policy with client blocking.', cmd: 'WLC(config-wlan)# security wpa akm dot1x\nWLC(config-wlan)# wireless client vlan 40\nWLC(config-wlan)# client-isolation enable' },
      { title: 'Plan roaming validation', text: 'Walk a client between APs and observe reassociation without losing connectivity.' },
      { title: 'Review guest isolation', text: 'Confirm guests can reach the internet but not corporate VLAN resources or other guest clients.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned WLAN checks',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        '(WLC)> show wlan summary',
        '(WLC)> show ap summary',
        '(WLC)> show client summary',
        '(WLC)> show wlan 1',
        '! Client: netsh wlan show interfaces  /  iw dev wlan0 link'
      ]
    },
    verification: [
      'show ap summary should list all APs as registered and up.',
      'show wlan summary should show corporate and guest SSIDs bound to separate VLANs.',
      'A client roaming between APs should keep its IP session alive.',
      'Guest clients should not reach internal corporate subnets.'
    ],
    outcomes: [
      'A channel and coverage plan that reduces co-channel interference.',
      'Clear separation between staff and guest wireless traffic.',
      'Roaming and isolation checks ready for lab validation.'
    ],
    learnings: [
      { icon: '📡', title: 'Channel Planning', text: 'Adjacent APs on 2.4 GHz should use non-overlapping channels 1, 6 and 11.' },
      { icon: '🔐', title: 'Guest Isolation', text: 'Guest SSIDs need their own VLAN and client-to-client blocking.' },
      { icon: '🚶', title: 'Roaming', text: 'Overlapping cell coverage lets clients move between APs without dropping sessions.' },
      { icon: '🏷️', title: 'SSID-to-VLAN Mapping', text: 'One AP can broadcast multiple SSIDs mapped to different VLANs and security policies.' }
    ],
    screenshots: [
      { label: 'Controller & AP floor plan', file: 'wlan-topology.png' },
      { label: 'WLAN / SSID & VLAN config', file: 'wlan-config.png' },
      { label: 'show ap summary', file: 'wlan-aps.png' },
      { label: 'Client roaming & guest isolation', file: 'wlan-roaming.png' }
    ]
  },

  'aws-vpc': {
    objective: 'I planned a cloud network in AWS VPC with public and private subnets, route tables, an internet gateway, a NAT gateway and security groups so public services stay reachable while backend instances remain private.',
    problem: 'Putting every cloud instance in one flat public subnet exposes backend services directly to the internet, while placing everything private breaks updates and outbound package downloads.',
    solution: 'I designed a VPC CIDR split across Availability Zones into public subnets (load balancers / NAT) and private subnets (application / database), with route tables and security groups enforcing least-privilege access.',
    architecture: 'A /16 VPC is subdivided into /24 public and private subnets across two Availability Zones. The public route table sends 0.0.0.0/0 to an Internet Gateway; private route tables send outbound traffic through a NAT gateway in a public subnet. Security groups control traffic at the instance level and NACLs at the subnet boundary.',
    tools: ['AWS', 'VPC'],
    protocols: ['AWS', 'VPC', 'Subnets', 'Route Tables', 'Security Groups', 'NAT Gateway'],
    tasks: [
      { title: 'Plan the VPC CIDR', text: 'Allocate a non-overlapping /16 block and split it into public and private /24 subnets across two AZs.', cmd: 'VPC CIDR: 10.20.0.0/16\nPublic-AZ1: 10.20.1.0/24    Private-AZ1: 10.20.11.0/24\nPublic-AZ2: 10.20.2.0/24    Private-AZ2: 10.20.12.0/24' },
      { title: 'Attach an Internet Gateway', text: 'Create an IGW and add a default route in the public route table.', cmd: 'Public RT: 10.20.0.0/16 → local; 0.0.0.0/0 → igw-xxxx' },
      { title: 'Add NAT gateway for private egress', text: 'Place the NAT gateway in a public subnet and point private route tables to it.', cmd: 'Private RT: 10.20.0.0/16 → local; 0.0.0.0/0 → nat-xxxx' },
      { title: 'Define least-privilege security groups', text: 'Allow 443 from the internet to the load balancer, 8080 from the ALB to app instances, and 3306 only from app to DB.', cmd: 'ALB-SG:   inbound 443 from 0.0.0.0/0\nAPP-SG:   inbound 8080 from ALB-SG\nDB-SG:    inbound 3306 from APP-SG' },
      { title: 'Plan connectivity checks', text: 'Verify public reachability, private outbound updates and blocked direct DB access.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned cloud checks',
      lines: [
        '! Planned cloud design — not yet deployed',
        '$ aws ec2 describe-vpcs --query "Vpcs[].CidrBlock"',
        '$ aws ec2 describe-route-tables',
        '$ aws ec2 describe-security-groups --group-names APP-SG',
        '! Instance checks: curl ifconfig.me / ping / nc -vz <db-host> 3306'
      ]
    },
    verification: [
      'Public subnet instances should reach the internet through the IGW.',
      'Private instances should reach the internet through the NAT gateway only.',
      'Direct internet access to the database security group should be denied.',
      'Route tables should explicitly separate public and private egress paths.'
    ],
    outcomes: [
      'A subnet and route-table layout that mirrors common production VPC patterns.',
      'Security group chaining instead of broad 0.0.0.0/0 rules on backend services.',
      'A clear checklist for validating connectivity after deployment.'
    ],
    learnings: [
      { icon: '☁️', title: 'Public vs Private', text: 'A subnet is "public" because its route table points to an Internet Gateway.' },
      { icon: '🚪', title: 'NAT Gateway Role', text: 'Private instances need outbound updates without becoming reachable from outside.' },
      { icon: '🛡️', title: 'Security Group Chaining', text: 'Reference another security group as a source instead of hardcoding CIDR ranges.' },
      { icon: '🗺️', title: 'CIDR Planning', text: 'Choose VPC and subnet ranges carefully so they never overlap with on-prem networks.' }
    ],
    screenshots: [
      { label: 'VPC subnet & AZ layout', file: 'aws-vpc-topology.png' },
      { label: 'Route tables & IGW / NAT', file: 'aws-routes.png' },
      { label: 'Security group rules', file: 'aws-security-groups.png' },
      { label: 'Connectivity validation', file: 'aws-connectivity.png' }
    ]
  },

  'qos-implementation': {
    objective: 'I planned a QoS implementation that classifies and marks traffic near the source and applies a Low Latency Queue for voice with bandwidth guarantees for critical data on the WAN egress.',
    problem: 'When a WAN link congests, a large file transfer or backup can delay voice packets and video calls equally with bulk traffic, causing jitter and dropped audio.',
    solution: 'I designed class maps matching DSCP EF for voice and CS3/AF for signalling and critical data, a policy map with priority (LLQ) for voice and bandwidth guarantees for other classes, applied outbound on the WAN interface.',
    architecture: 'Classification and marking happen at the LAN access edge; the WAN edge router trusts DSCP markings and applies a hierarchical output policy. Voice RTP gets DSCP EF (46) in a strict priority queue capped to protect other classes from starvation.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['QoS', 'Classification', 'Marking', 'Queuing', 'LLQ', 'DSCP'],
    tasks: [
      { title: 'Classify voice and signalling traffic', text: 'Match DSCP EF for RTP voice and CS3 for call signalling.', cmd: 'R1(config)# class-map match-any VOICE\nR1(config-cmap)# match dscp ef\nR1(config)# class-map match-any SIGNALING\nR1(config-cmap)# match dscp cs3' },
      { title: 'Build the queuing policy', text: 'Give voice a strict priority queue with a percentage cap and other classes guaranteed bandwidth.', cmd: 'R1(config)# policy-map WAN-QOS\nR1(config-pmap)# class VOICE\nR1(config-pmap-c)# priority percent 20\nR1(config-pmap)# class SIGNALING\nR1(config-pmap-c)# bandwidth percent 10' },
      { title: 'Apply the policy outbound', text: 'Attach service-policy on the egress WAN interface where congestion actually occurs.', cmd: 'R1(config)# interface serial0/0/0\nR1(config-if)# service-policy output WAN-QOS' },
      { title: 'Plan verification under load', text: 'Generate competing traffic and check queue counters, priority drops and class-default behaviour.', cmd: 'R1# show policy-map interface serial0/0/0' },
      { title: 'Document trust boundaries', text: 'Only trust DSCP from known access switches; remark untrusted endpoint traffic at ingress.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned QoS verification',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show class-map',
        'kumar# show policy-map WAN-QOS',
        'kumar# show policy-map interface serial0/0/0',
        '! Check: priority queue drop rate should remain 0 for voice under congestion'
      ]
    },
    verification: [
      'show class-map should list VOICE (dscp ef) and SIGNALING (dscp cs3).',
      'show policy-map should show the priority percent and bandwidth allocations.',
      'show policy-map interface should show increasing packet counters per class under test traffic.',
      'Voice priority queue should show zero drops at the tested call volume.'
    ],
    outcomes: [
      'A DSCP-based classification and marking scheme applied close to the source.',
      'LLQ sizing guidance that avoids starving bulk and default traffic.',
      'Verification steps that test behaviour under congestion rather than idle links.'
    ],
    learnings: [
      { icon: '🎚️', title: 'Class → Policy → Interface', text: 'QoS needs classification, a policy defining treatment, and an interface attachment point.' },
      { icon: '⚡', title: 'LLQ Cap', text: 'A strict priority queue also polices its maximum share, commonly kept at or below ~30%.' },
      { icon: '🏷️', title: 'DSCP EF 46', text: 'Expedited Forwarding is the standard marking for low-latency voice RTP.' },
      { icon: '📍', title: 'Egress vs Ingress', text: 'Queuing is applied outbound where packets wait; marking typically happens at ingress.' }
    ],
    screenshots: [
      { label: 'QoS-enabled WAN topology', file: 'qos-topology.png' },
      { label: 'Class-map & policy-map config', file: 'qos-policy.png' },
      { label: 'show policy-map interface counters', file: 'qos-counters.png' },
      { label: 'Congestion test results', file: 'qos-test.png' }
    ]
  },

  'enterprise-voip': {
    objective: 'I planned an enterprise VoIP network architecture covering voice VLAN design, IP phone and call-path addressing, SIP signalling fundamentals and QoS treatment for voice traffic.',
    problem: 'Voice traffic shares cabling with PCs and data applications. Without a separate voice VLAN, marking and QoS, bursty data traffic can introduce delay and jitter that makes calls sound poor.',
    solution: 'I designed a voice VLAN on access switches, separate DHCP scopes for phones and users, SIP signalling toward a call-control server, and DSCP EF marking with LLQ across the WAN.',
    architecture: 'IP phones connect to access switches with a voice VLAN (VLAN 20) and a data VLAN (VLAN 10) on the same port using 802.1Q tagging. A call control / SIP server handles signalling, while RTP media flows between endpoints with DSCP EF priority across routed links.',
    tools: ['GNS3', 'Cisco IOS'],
    protocols: ['VoIP', 'SIP', 'Voice VLAN', 'QoS', 'DHCP', 'RTP'],
    tasks: [
      { title: 'Configure voice and data VLANs', text: 'Create separate VLANs for IP phones and PCs on the same access switchport.', cmd: 'SW1(config)# vlan 10\nSW1(config-vlan)# name DATA\nSW1(config-vlan)# vlan 20\nSW1(config-vlan)# name VOICE\nSW1(config)# interface gigabitEthernet0/1\nSW1(config-if)# switchport access vlan 10\nSW1(config-if)# switchport voice vlan 20' },
      { title: 'Provide DHCP for phones', text: 'Add option 150 (TFTP server) so IP phones discover their call-control configuration.', cmd: 'R1(config)# ip dhcp pool VOICE\nR1(dhcp-config)# network 192.168.20.0 255.255.255.0\nR1(dhcp-config)# option 150 ip 192.168.30.10' },
      { title: 'Trust DSCP from IP phones', text: 'Enable QoS trust on phone-facing ports so RTP markings survive into the network.', cmd: 'SW1(config)# interface gigabitEthernet0/1\nSW1(config-if)# mls qos trust dscp' },
      { title: 'Plan SIP call path and QoS', text: 'Map SIP signalling (CS3) and RTP media (EF) through the WAN policy.' },
      { title: 'Plan call verification', text: 'Check phone registration, Dial tone, end-to-end call setup and RTP packet loss/jitter.' }
    ],
    cli: {
      title: 'kumar@lab-cli — planned VoIP checks',
      lines: [
        '! Planned configuration — not yet applied in the lab',
        'kumar# show vlan brief',
        'kumar# show interfaces gigabitEthernet0/1 switchport | include Voice|Access',
        'kumar# show ip dhcp binding',
        'kumar# show policy-map interface serial0/0/0',
        '! Phone: check registration, SIP 200 OK, RTP jitter and packet loss'
      ]
    },
    verification: [
      'show interfaces switchport should show Access VLAN 10 and Voice VLAN 20.',
      'IP phones should obtain addresses from the VOICE DHCP pool with option 150.',
      'SIP registration should succeed against the call-control server.',
      'RTP traffic should match the DSCP EF class in the QoS policy.'
    ],
    outcomes: [
      'A voice and data VLAN design that works over a single access port.',
      'DHCP option 150 and QoS trust configured for IP phone onboarding.',
      'A complete call-path and verification plan for future lab deployment.'
    ],
    learnings: [
      { icon: '☎️', title: 'Voice VLAN', text: 'A single switchport can carry untagged PC data and tagged voice frames from an IP phone.' },
      { icon: '📋', title: 'Option 150', text: 'DHCP option 150 points IP phones to the TFTP server holding their configuration files.' },
      { icon: '📞', title: 'SIP vs RTP', text: 'SIP sets up, modifies and tears down calls; RTP carries the actual voice media.' },
      { icon: '🎚️', title: 'Voice QoS', text: 'RTP needs low latency and jitter, marked EF and placed in a priority queue.' }
    ],
    screenshots: [
      { label: 'VoIP VLAN & call-path topology', file: 'voip-topology.png' },
      { label: 'Voice VLAN & DHCP option 150', file: 'voip-config.png' },
      { label: 'Phone registration / SIP status', file: 'voip-registration.png' },
      { label: 'RTP QoS verification', file: 'voip-qos.png' }
    ]
  },

  /* ====================== CYBERSECURITY LAB PROJECTS ==================== */
  'traffic-analysis': {
    objective: 'I set up an isolated lab segment to practise capturing and reading network traffic protocol by protocol, and used Nmap for basic host discovery and port scanning against lab targets.',
    problem: 'When a network behaves strangely, knowing that a ping fails is not enough. You need to read the actual packets — ARP resolution, DNS queries, TCP handshakes and ICMP replies — to see where communication breaks down.',
    solution: 'I captured traffic on an isolated lab link, built Wireshark display filters for TCP, UDP, DNS, ARP and ICMP, and ran basic Nmap scans to compare live hosts and open ports against the packet view.',
    architecture: 'An analyst VM with Wireshark and Nmap connects to a lab switch with a SPAN/mirror port, alongside target VMs behind kumar-R1. All captures stay inside the isolated lab; the included visuals are simulated illustrations rather than captured production evidence.',
    tools: ['Wireshark', 'Nmap', 'Lab VMs'],
    protocols: ['TCP/IP', 'DNS', 'ARP', 'ICMP', 'UDP', 'TCP Handshake'],
    tasks: [
      { title: 'Set up the isolated lab segment', text: 'Connected the analyst machine and target VMs to a lab switch behind a gateway router.', cmd: 'Lab subnet: 192.168.100.0/24\nAnalyst VM: 192.168.100.10   Target VM: 192.168.100.20' },
      { title: 'Captured baseline traffic', text: 'Started a Wireshark capture on the SPAN port while generating normal client traffic.', cmd: 'Wireshark: Capture → Interface → Start' },
      { title: 'Filtered protocol by protocol', text: 'Applied display filters to isolate ARP, DNS, TCP and ICMP conversations.', cmd: 'arp || dns || icmp\ntcp.flags.syn == 1 && tcp.flags.ack == 0' },
      { title: 'Ran Nmap host discovery', text: 'Used a ping scan to identify live hosts on the lab subnet.', cmd: 'nmap -sn 192.168.100.0/24' },
      { title: 'Ran basic port scans', text: 'Compared TCP connect and SYN scan results against the target VM.', cmd: 'nmap -sT 192.168.100.20\nnmap -sS 192.168.100.20' },
      { title: 'Correlated scans with packet captures', text: 'Watched the SYN scan packets and responses in Wireshark to understand what Nmap was doing.' }
    ],
    cli: {
      title: 'kumar@lab-cli — lab discovery & capture references',
      lines: [
        'kumar# show ip interface brief',
        'kumar# show arp',
        'kumar# show ip route',
        '',
        '$ nmap -sn 192.168.100.0/24',
        'Nmap scan report for 192.168.100.20',
        'Host is up (0.0021s latency).',
        '',
        '$ tshark -i eth0 -f "arp or icmp or port 53" -c 20',
        '! Wireshark display filter: arp || dns || icmp || tcp'
      ]
    },
    verification: [
      'ARP request/reply pairs showed MAC address resolution for the gateway and target VM.',
      'DNS query and response packets were readable in the capture.',
      'TCP three-way handshake (SYN, SYN-ACK, ACK) was visible for established connections.',
      'Nmap host discovery matched the live hosts seen in the ARP table.',
      'Port scan results correlated with the packets observed in Wireshark.'
    ],
    outcomes: [
      'Built confidence reading packet captures rather than relying only on show commands.',
      'Compared TCP connect and SYN scan behaviour in an isolated lab.',
      'Connected Layer 2 ARP, Layer 3 ICMP and Transport-layer TCP observations into one picture.'
    ],
    learnings: [
      { icon: '🦈', title: 'Display vs Capture Filters', text: 'Capture filters decide what is written to disk; display filters only hide packets on screen.' },
      { icon: '📇', title: 'ARP First', text: 'Before IP traffic can leave the LAN, ARP resolves the next-hop MAC address.' },
      { icon: '🤝', title: 'TCP Handshake', text: 'SYN → SYN-ACK → ACK establishes a session; seeing it live makes troubleshooting concrete.' },
      { icon: '🔍', title: 'Nmap Basics', text: 'Host discovery finds live machines; port scans identify listening services and states.' }
    ],
    screenshots: [
      { label: 'Wireshark packet capture (lab upload)', file: 'wireshark-capture.png' },
      { label: 'Nmap host discovery terminal', file: 'nmap-discovery.png' },
      { label: 'Protocol analysis — TCP / DNS / ARP', file: 'protocol-analysis.png' },
      { label: 'Lab network topology', file: 'traffic-topology.png' }
    ]
  },

  'windows-monitoring': {
    objective: 'I set up a Windows security monitoring lab using Event Viewer and Sysmon, examined Security Event IDs 4624 and 4625, and practised basic Splunk searches over the collected logs.',
    problem: 'Default Windows logging shows that an account signed in or failed to sign in, but without Sysmon there is little visibility into the process that ran, its command line or the network connection it opened.',
    solution: 'I installed Sysmon with a configuration to capture process creation and network connection events, reviewed Security log entries for successful and failed logons, and queried the collected events in Splunk.',
    architecture: 'A Windows lab VM generates Security and Sysmon Operational events. Events are reviewed locally in Event Viewer and forwarded or ingested into Splunk, where basic SPL searches group failed logons by source account and host.',
    tools: ['Sysmon', 'Splunk', 'Windows Event Viewer'],
    protocols: ['Windows Event Log', 'Sysmon', 'Event ID 4624', 'Event ID 4625', 'SPL'],
    tasks: [
      { title: 'Reviewed Windows Security events', text: 'Opened Event Viewer and located successful (4624) and failed (4625) logon entries.', cmd: 'Event Viewer → Windows Logs → Security\nFilter Current Log → Event IDs: 4624, 4625' },
      { title: 'Installed Sysmon', text: 'Installed Sysmon with a process and network monitoring configuration to enrich endpoint telemetry.', cmd: 'sysmon64.exe -i sysmon-config.xml -accepteula' },
      { title: 'Inspected Sysmon Operational log', text: 'Read Event ID 1 (process creation) and Event ID 3 (network connection) entries.', cmd: 'Applications and Services Logs → Microsoft → Windows → Sysmon → Operational' },
      { title: 'Practised basic Splunk searches', text: 'Queried indexed Windows events to count logon failures and list processes.', cmd: 'index=win EventCode=4625 | stats count by user, src_ip\nindex=win EventCode=1 | table _time, Image, CommandLine' },
      { title: 'Correlated sign-in failures', text: 'Compared repeated 4625 events with Event Viewer details to distinguish noisy failures from suspicious patterns.' }
    ],
    cli: {
      title: 'kumar@lab-cli — Windows event & Splunk queries',
      lines: [
        'PS C:\\> Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4624,4625} -MaxEvents 10',
        'PS C:\\> Get-WinEvent -LogName "Microsoft-Windows-Sysmon/Operational" -MaxEvents 10',
        'PS C:\\> wevtutil qe Security /q:"*[System[(EventID=4625)]]" /f:text /c:5',
        '',
        '# Splunk SPL',
        'index=win EventCode=4625 | stats count by user, host, src_ip',
        'index=win EventCode=1 | top limit=10 Image'
      ]
    },
    verification: [
      'Event 4624 entries showed successful logon type and account details.',
      'Event 4625 entries recorded failed logons with failure reason and source information.',
      'Sysmon Operational log displayed process creation and network connection records.',
      'Splunk searches returned the expected events and grouped counts correctly.',
      'Forwarded events matched the entries seen locally in Event Viewer.'
    ],
    outcomes: [
      'Understood the difference between Windows Security logs and Sysmon telemetry.',
      'Recognised Event IDs 4624 and 4625 and the context they provide.',
      'Practised turning raw events into useful questions with basic SPL queries.'
    ],
    learnings: [
      { icon: '🪟', title: '4624 vs 4625', text: '4624 is a successful logon; 4625 is a failed logon with a failure status code.' },
      { icon: '🔎', title: 'Sysmon Adds Context', text: 'Sysmon records process creation, command line and network connections that Security logs alone miss.' },
      { icon: '📊', title: 'Logon Types', text: 'Logon type explains whether a sign-in was interactive, network, batch or a service.' },
      { icon: '📈', title: 'Query Before Conclusion', text: 'Group and count events first; a single failed logon is very different from a burst.' }
    ],
    screenshots: [
      { label: 'Windows Event Viewer — Security log', file: 'event-viewer.png' },
      { label: 'Sysmon Operational events', file: 'sysmon-events.png' },
      { label: 'PowerShell Get-WinEvent queries', file: 'powershell-events.png' },
      { label: 'Splunk search dashboard', file: 'splunk-search.png' }
    ]
  },

  /* ========================= ACADEMIC PROJECTS ========================== */
  'fake-news-detection': {
    objective: 'For my academic research project I investigated how well NLP feature engineering plus classical machine-learning classifiers can separate fake news from genuine reporting on social media, using only the results stated in the project report.',
    problem: 'Social media spreads fabricated stories at the same speed as real reporting. Manual fact-checking cannot keep up with the volume, so the text itself needs to be classified automatically.',
    solution: 'I cleaned and normalised the news text, built Bag of Words and TF-IDF feature representations, then trained and compared six classifiers, evaluating them with accuracy, precision, recall and F1-score.',
    architecture: 'The pipeline moves from raw news text through stop-word removal, tokenization and lemmatization into BOW and TF-IDF vectorization, then into supervised classifiers. PCA, t-SNE and Grid Search were used for exploration and tuning. The accompanying workflow diagram is illustrative, not an experimental screenshot.',
    tools: ['Python', 'NLP', 'BOW', 'TF-IDF', 'Grid Search'],
    protocols: ['NLP', 'Bag of Words', 'TF-IDF', 'Random Forest', 'Logistic Regression', 'SVM', 'Naïve Bayes', 'MLP'],
    verification: [
      'Compared six classifiers over the same engineered text features.',
      'Evaluated models using accuracy, precision, recall and F1-score as reported in the project documentation.',
      'Random Forest achieved 62.93% accuracy with Bag of Words in the project report.',
      'Logistic Regression also performed strongly when BOW was combined with speaker background and political affiliation features.'
    ],
    outcomes: [
      'Reported best configuration: Random Forest with Bag of Words (62.93% accuracy).',
      'Showed that feature choice (BOW vs TF-IDF vs enriched features) materially affects results.',
      'Documented dataset bias and misinformation-detection challenges honestly without inventing unreported metrics.'
    ],
    learnings: [
      { icon: '🧹', title: 'Preprocessing Matters', text: 'Tokenization, stop-word removal and lemmatization shape the feature space before a model ever sees it.' },
      { icon: '🔤', title: 'BOW vs TF-IDF', text: 'Word counts and term weighting represent document meaning very differently to a classifier.' },
      { icon: '⚖️', title: 'Evaluation Beyond Accuracy', text: 'Precision, recall and F1 matter when false positives and false negatives have different costs.' },
      { icon: '⚠️', title: 'Dataset Bias', text: 'A classifier learns the biases of its dataset, so results need careful interpretation.' }
    ],
    screenshots: [
      { label: 'Model comparison / evaluation output', file: 'fakenews-results.png' },
      { label: 'Feature extraction notebook', file: 'fakenews-features.png' },
      { label: 'Confusion matrix & metrics', file: 'fakenews-metrics.png' },
      { label: 'Project report excerpt', file: 'fakenews-report.png' }
    ]
  },

  'deepfake-detection': {
    objective: 'My academic deep learning project focused on image-based real/fake classification. I built a custom CNN baseline first and then compared it with transfer learning using the pre-trained Xception architecture.',
    problem: 'Manipulated and AI-generated images are increasingly hard to tell apart by eye. An automated image classifier is needed to distinguish genuine photographs from manipulated ones with measurable accuracy.',
    solution: 'I extracted faces with Dlib, resized images to 224 × 224, trained a custom CNN with convolutional, pooling, dense and dropout layers, and then applied Xception transfer learning with ImageNet weights and a sigmoid output layer.',
    architecture: 'A two-stage comparison pipeline: Stage 1 establishes a custom CNN baseline; Stage 2 replaces the feature extractor with pre-trained Xception and trains a binary real/fake output. Experiments ran on Google Colab GPU with Nadam and SGD optimizers. The scope is image-based classification only — not real-time video, audio or multimodal detection.',
    tools: ['TensorFlow', 'Keras', 'Python', 'Dlib', 'Google Colab'],
    protocols: ['CNN', 'Xception', 'Transfer Learning', 'ImageNet', 'Sigmoid', 'Nadam', 'SGD'],
    verification: [
      'Compared the custom CNN baseline with Xception transfer learning on the same binary task.',
      'Evaluated classification accuracy as reported in the project documentation.',
      'Xception transfer learning achieved approximately 82.66% accuracy per the report, improving on the custom CNN baseline.',
      'Standardised inputs with Dlib face extraction and 224 × 224 resizing.'
    ],
    outcomes: [
      'Reported result: Xception transfer learning ≈82.66% accuracy.',
      'Showed that pre-trained ImageNet features outperform a small custom CNN baseline in this setup.',
      'Compared Nadam and SGD optimiser experiments on Colab GPU without claiming unreported metrics.'
    ],
    learnings: [
      { icon: '🧠', title: 'Transfer Learning', text: 'Pre-trained convolution layers already capture useful visual features, reducing training effort.' },
      { icon: '👤', title: 'Consistent Preprocessing', text: 'Dlib face extraction and fixed 224 × 224 inputs make the classification pipeline repeatable.' },
      { icon: '⚙️', title: 'Optimiser Choice', text: 'Nadam and SGD converge differently; optimiser selection is a practical training lever.' },
      { icon: '🎯', title: 'Scope Discipline', text: 'Stating that the work covers image-based detection only keeps the claims accurate.' }
    ],
    screenshots: [
      { label: 'Training accuracy / loss curves', file: 'deepfake-curves.png' },
      { label: 'Xception model summary', file: 'deepfake-model.png' },
      { label: 'Sample preprocessing output', file: 'deepfake-preprocessing.png' },
      { label: 'Evaluation metrics', file: 'deepfake-metrics.png' }
    ]
  }
};
