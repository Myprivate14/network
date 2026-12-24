/* Realistic, locally generated technical visuals for project detail views.
   - Topology diagrams are illustrative network diagrams (clearly captioned).
   - Terminal panels use the hostname `kumar` in Cisco IOS prompts.
   - Lab screenshot slots are intentionally left empty for user uploads. */
(() => {
  'use strict';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const NODES = {
    router: { icon: '◉', color: '#38bdf8', label: 'Router' },
    switch: { icon: '⇄', color: '#34d399', label: 'Switch' },
    pc:     { icon: '▣', color: '#a78bfa', label: 'Host' },
    server: { icon: '▤', color: '#fbbf24', label: 'Server' },
    cloud:  { icon: '☁', color: '#818cf8', label: 'Cloud / WAN' },
    fw:     { icon: '🛡', color: '#f472b6', label: 'Firewall' },
    ap:     { icon: '⚡', color: '#2dd4bf', label: 'AP' }
  };

  /* Named, project-appropriate topology layouts. Coordinates in a 1000×430 canvas. */
  const LAYOUTS = {
    dhcp: {
      groups: [{ label: 'SIMULATED OFFICE LAN · 192.168.1.0/24', x: 30, y: 40, w: 690, h: 350 }],
      nodes: [
        { id: 'r1', t: 'router', x: 680, y: 210, l: 'kumar-R1', s: 'DHCP Server' },
        { id: 'sw1', t: 'switch', x: 430, y: 210, l: 'SW1', s: 'Access' },
        { id: 'p1', t: 'pc', x: 140, y: 95, l: 'PC-1', s: 'DHCP Client' },
        { id: 'p2', t: 'pc', x: 140, y: 175, l: 'PC-2', s: 'DHCP Client' },
        { id: 'p3', t: 'pc', x: 140, y: 255, l: 'PC-3', s: 'DHCP Client' },
        { id: 'p4', t: 'pc', x: 140, y: 335, l: 'PC-4', s: 'DHCP Client' },
        { id: 'srv', t: 'server', x: 430, y: 95, l: 'SRV-1', s: 'Static 192.168.1.10' }
      ],
      links: [['r1','sw1','Gi0/0'],['sw1','p1'],['sw1','p2'],['sw1','p3'],['sw1','p4'],['sw1','srv']]
    },
    switching: {
      groups: [
        { label: 'VLAN 10 · USERS', x: 30, y: 40, w: 420, h: 350, c: '#38bdf8' },
        { label: 'VLAN 20 · VOICE / SERVERS', x: 550, y: 40, w: 420, h: 350, c: '#a78bfa' }
      ],
      nodes: [
        { id: 'sw1', t: 'switch', x: 255, y: 215, l: 'SW1', s: 'Access / Trunk' },
        { id: 'sw2', t: 'switch', x: 745, y: 215, l: 'SW2', s: 'Access / Trunk' },
        { id: 'r1', t: 'router', x: 500, y: 90, l: 'kumar-R1', s: 'Inter-VLAN' },
        { id: 'p1', t: 'pc', x: 120, y: 120, l: 'PC-Users', s: 'VLAN 10' },
        { id: 'p2', t: 'pc', x: 120, y: 310, l: 'PC-Users', s: 'VLAN 10' },
        { id: 'p3', t: 'pc', x: 880, y: 120, l: 'IP Phone', s: 'VLAN 20' },
        { id: 'srv', t: 'server', x: 880, y: 310, l: 'SRV', s: 'VLAN 20' }
      ],
      links: [['sw1','sw2','Trunk · LACP'],['r1','sw1','802.1Q'],['r1','sw2','802.1Q'],['sw1','p1'],['sw1','p2'],['sw2','p3'],['sw2','srv']]
    },
    campus: {
      groups: [
        { label: 'CORE / DISTRIBUTION', x: 310, y: 30, w: 380, h: 120, c: '#818cf8' },
        { label: 'ACCESS BLOCKS', x: 40, y: 230, w: 920, h: 175, c: '#34d399' }
      ],
      nodes: [
        { id: 'd1', t: 'router', x: 420, y: 95, l: 'kumar-DS1', s: 'Distribution A' },
        { id: 'd2', t: 'router', x: 580, y: 95, l: 'DS2', s: 'Distribution B' },
        { id: 'a1', t: 'switch', x: 180, y: 315, l: 'ACC-1', s: 'Floor 1' },
        { id: 'a2', t: 'switch', x: 500, y: 315, l: 'ACC-2', s: 'Floor 2' },
        { id: 'a3', t: 'switch', x: 820, y: 315, l: 'ACC-3', s: 'Floor 3' },
        { id: 'p1', t: 'pc', x: 80, y: 315, l: 'Users', s: 'VLAN 10' },
        { id: 'p2', t: 'server', x: 920, y: 315, l: 'DC', s: 'VLAN 30' }
      ],
      links: [['d1','d2','HSRP / OSPF'],['d1','a1','Uplink'],['d2','a1','Uplink'],['d1','a2','Uplink'],['d2','a2','Uplink'],['d2','a3','Uplink'],['a1','p1'],['a3','p2']]
    },
    nat: {
      nodes: [
        { id: 'lan', t: 'switch', x: 150, y: 215, l: 'LAN SW', s: '192.168.10.0/24' },
        { id: 'p1', t: 'pc', x: 60, y: 110, l: 'PC-1', s: 'Private' },
        { id: 'p2', t: 'pc', x: 60, y: 320, l: 'PC-2', s: 'Private' },
        { id: 'r1', t: 'router', x: 390, y: 215, l: 'kumar-R1', s: 'NAT / PAT' },
        { id: 'isp', t: 'router', x: 650, y: 215, l: 'ISP-PE', s: '203.0.113.x' },
        { id: 'net', t: 'cloud', x: 880, y: 215, l: 'Internet', s: 'External' },
        { id: 'srv', t: 'server', x: 650, y: 90, l: 'Web Server', s: 'Static NAT' }
      ],
      links: [['lan','p1'],['lan','p2'],['lan','r1','Inside'],['r1','isp','Outside · overload'],['isp','net'],['isp','srv','Static NAT']]
    },
    ospf: {
      groups: [
        { label: 'AREA 1', x: 30, y: 60, w: 230, h: 300, c: '#38bdf8' },
        { label: 'BACKBONE · AREA 0', x: 320, y: 60, w: 360, h: 300, c: '#818cf8' },
        { label: 'AREA 2', x: 740, y: 60, w: 230, h: 300, c: '#34d399' }
      ],
      nodes: [
        { id: 'r1', t: 'router', x: 145, y: 210, l: 'kumar-R1', s: 'ABR / Area 1' },
        { id: 'r2', t: 'router', x: 420, y: 210, l: 'R2', s: 'Backbone' },
        { id: 'r3', t: 'router', x: 580, y: 210, l: 'R3', s: 'ABR / Area 2' },
        { id: 'r4', t: 'router', x: 855, y: 210, l: 'R4', s: 'Area 2' },
        { id: 'p1', t: 'pc', x: 145, y: 320, l: 'LAN 1', s: '10.1.1.0/24' },
        { id: 'p2', t: 'pc', x: 855, y: 320, l: 'LAN 2', s: '10.2.2.0/24' }
      ],
      links: [['r1','r2','10.0.12.0/30'],['r2','r3','10.0.23.0/30'],['r3','r4','10.0.34.0/30'],['r1','p1'],['r4','p2']]
    },
    hsrp: {
      groups: [{ label: 'LAN SEGMENT · 192.168.10.0/24 · VIP .254', x: 30, y: 40, w: 940, h: 350, c: '#fbbf24' }],
      nodes: [
        { id: 'r1', t: 'router', x: 500, y: 110, l: 'kumar-R1', s: 'Active · Prio 110' },
        { id: 'r2', t: 'router', x: 500, y: 310, l: 'R2', s: 'Standby · Prio 100' },
        { id: 'sw1', t: 'switch', x: 760, y: 210, l: 'SW1', s: 'L2 Access' },
        { id: 'p1', t: 'pc', x: 180, y: 140, l: 'PC-1', s: 'GW .254' },
        { id: 'p2', t: 'pc', x: 180, y: 280, l: 'PC-2', s: 'GW .254' }
      ],
      links: [['r1','sw1','HSRP Hello'],['r2','sw1','HSRP Hello'],['sw1','p1'],['sw1','p2']]
    },
    ipv6: {
      nodes: [
        { id: 'p1', t: 'pc', x: 100, y: 140, l: 'Dual-Stack PC', s: '2001:db8:1::/64' },
        { id: 'sw1', t: 'switch', x: 300, y: 140, l: 'SW1', s: 'L2' },
        { id: 'r1', t: 'router', x: 500, y: 210, l: 'kumar-R1', s: 'Dual-Stack' },
        { id: 'r2', t: 'router', x: 700, y: 210, l: 'R2', s: 'Dual-Stack' },
        { id: 'srv', t: 'server', x: 900, y: 140, l: 'IPv6 Server', s: '2001:db8:3::/64' }
      ],
      links: [['p1','sw1'],['sw1','r1','IPv4 + IPv6'],['r1','r2','2001:db8:12::/64'],['r2','srv']]
    },
    bgp: {
      groups: [
        { label: 'ENTERPRISE · AS 65001', x: 30, y: 60, w: 380, h: 300, c: '#38bdf8' },
        { label: 'PROVIDER · AS 65002', x: 590, y: 60, w: 380, h: 300, c: '#a78bfa' }
      ],
      nodes: [
        { id: 'p1', t: 'pc', x: 120, y: 210, l: 'LAN', s: '192.168.1.0/24' },
        { id: 'r1', t: 'router', x: 300, y: 210, l: 'kumar-EDGE', s: 'eBGP' },
        { id: 'r2', t: 'router', x: 700, y: 210, l: 'PE-1', s: 'eBGP' },
        { id: 'net', t: 'cloud', x: 880, y: 210, l: 'Internet', s: 'Prefixes' }
      ],
      links: [['p1','r1'],['r1','r2','eBGP · 10.0.0.0/30'],['r2','net']]
    },
    mpls: {
      groups: [{ label: 'PROVIDER CORE · AS 65000 · LDP', x: 240, y: 40, w: 520, h: 350, c: '#818cf8' }],
      nodes: [
        { id: 'ce1', t: 'router', x: 100, y: 210, l: 'CE-1', s: 'Customer A' },
        { id: 'pe1', t: 'router', x: 330, y: 210, l: 'kumar-PE1', s: 'VRF A' },
        { id: 'p1',  t: 'router', x: 500, y: 210, l: 'P', s: 'Label Switch' },
        { id: 'pe2', t: 'router', x: 670, y: 210, l: 'PE2', s: 'VRF A' },
        { id: 'ce2', t: 'router', x: 900, y: 210, l: 'CE-2', s: 'Customer A' }
      ],
      links: [['ce1','pe1','VRF forwarding'],['pe1','p1','LDP / MPLS'],['p1','pe2','LDP / MPLS'],['pe2','ce2','VRF forwarding']]
    },
    banking: {
      groups: [
        { label: 'HEAD OFFICE LAN', x: 30, y: 40, w: 400, h: 350, c: '#38bdf8' },
        { label: 'BRANCH LAN', x: 570, y: 40, w: 400, h: 350, c: '#34d399' }
      ],
      nodes: [
        { id: 'sw1', t: 'switch', x: 170, y: 215, l: 'HO-SW', s: 'VLAN 10 / 20' },
        { id: 'p1', t: 'pc', x: 80, y: 120, l: 'HO Users', s: 'DHCP' },
        { id: 'r1', t: 'router', x: 370, y: 215, l: 'kumar-HO', s: 'Default Route' },
        { id: 'wan', t: 'cloud', x: 500, y: 215, l: 'WAN', s: 'Serial / ISP' },
        { id: 'r2', t: 'router', x: 630, y: 215, l: 'BR-RTR', s: 'Default Route' },
        { id: 'sw2', t: 'switch', x: 830, y: 215, l: 'BR-SW', s: 'VLAN 10 / 20' },
        { id: 'p2', t: 'pc', x: 920, y: 120, l: 'Branch PC', s: 'DHCP' }
      ],
      links: [['p1','sw1'],['sw1','r1'],['r1','wan'],['wan','r2'],['r2','sw2'],['sw2','p2']]
    },
    security: {
      groups: [{ label: 'ISOLATED LAB SEGMENT', x: 30, y: 40, w: 940, h: 350, c: '#f472b6' }],
      nodes: [
        { id: 'p1', t: 'pc', x: 130, y: 130, l: 'Analyst VM', s: 'Wireshark / Nmap' },
        { id: 'sw1', t: 'switch', x: 360, y: 215, l: 'Lab SW', s: 'SPAN Port' },
        { id: 'r1', t: 'router', x: 580, y: 215, l: 'kumar-R1', s: 'Lab Gateway' },
        { id: 'vm', t: 'server', x: 820, y: 130, l: 'Target VM', s: 'Lab Host' },
        { id: 'srv', t: 'server', x: 820, y: 300, l: 'Splunk', s: 'Log Collector' }
      ],
      links: [['p1','sw1','Capture'],['sw1','r1'],['r1','vm'],['r1','srv','Syslog / Events']]
    }
  };

  const LAYOUT_MAP = {
    'dhcp-ipam': 'dhcp', 'enterprise-switching': 'switching', 'campus-network': 'campus',
    'nat-pat': 'nat', 'multi-area-ospf': 'ospf', 'hsrp-vrrp': 'hsrp',
    'ipv6-dual-stack': 'ipv6', 'bgp-connectivity': 'bgp', 'mpls-l3vpn': 'mpls',
    'banking-wan-lan': 'banking', 'traffic-analysis': 'security', 'windows-monitoring': 'security',
    'acls-filtering': 'switching', 'ipsec-site-to-site': 'bgp', 'firewall-dmz': 'nat',
    'network-monitoring': 'security', 'network-automation': 'dhcp', 'wireless-lan': 'switching',
    'aws-vpc': 'nat', 'qos-implementation': 'switching', 'enterprise-voip': 'switching',
    'fake-news-detection': 'security', 'deepfake-detection': 'security'
  };
  function pickLayout(p) {
    return LAYOUTS[LAYOUT_MAP[p.id]] || LAYOUTS.campus;
  }

  function nodeMarkup(n) {
    const meta = NODES[n.t] || NODES.router;
    return `<g transform="translate(${n.x},${n.y})">
      <circle r="31" fill="#0a1226" stroke="${meta.color}" stroke-opacity=".55" stroke-width="1.5"/>
      <circle r="25" fill="${meta.color}" fill-opacity=".09"/>
      <text y="6" text-anchor="middle" font-size="19" fill="${meta.color}">${meta.icon}</text>
      <text y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#e9eeff">${esc(n.l)}</text>
      <text y="68" text-anchor="middle" font-size="10" fill="#7d8cad">${esc(n.s || '')}</text>
    </g>`;
  }

  function topologySVG(p) {
    const L = pickLayout(p);
    const byId = Object.fromEntries(L.nodes.map((n) => [n.id, n]));
    const lines = L.links.map(([a, b, label]) => {
      const A = byId[a], B = byId[b];
      if (!A || !B) return '';
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#2dd4bf" stroke-opacity=".45" stroke-width="1.6"/>
        ${label ? `<rect x="${mx - label.length * 3.3 - 7}" y="${my - 11}" width="${label.length * 6.6 + 14}" height="19" rx="5" fill="#08101f" stroke="#1e3a52"/>
        <text x="${mx}" y="${my + 2}" text-anchor="middle" font-size="9" fill="#8fd8e8">${esc(label)}</text>` : ''}`;
    }).join('');
    const groups = (L.groups || []).map((g) =>
      `<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="14" fill="${g.c || '#7c7cff'}" fill-opacity=".035" stroke="${g.c || '#7c7cff'}" stroke-opacity=".24" stroke-dasharray="5 5"/>
       <text x="${g.x + 14}" y="${g.y + 21}" font-size="10" font-weight="700" letter-spacing="1.2" fill="${g.c || '#96a5ff'}">${esc(g.label)}</text>`).join('');
    return `<figure class="topo-figure">
      <div class="topo-bar"><span class="topo-dots"><i></i><i></i><i></i></span><span>${esc(p.title)} — Lab Topology</span></div>
      <svg viewBox="0 0 1000 430" role="img" aria-label="Illustrative network topology for ${esc(p.title)}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-${esc(p.id)}" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1c2a45" stroke-opacity=".4" stroke-width=".7"/>
          </pattern>
        </defs>
        <rect width="1000" height="430" fill="#070e1e"/>
        <rect width="1000" height="430" fill="url(#grid-${esc(p.id)})"/>
        ${groups}${lines}${L.nodes.map(nodeMarkup).join('')}
      </svg>
    </figure>`;
  }

  function terminalHTML(cli) {
    if (!cli || !cli.lines?.length) return '';
    const body = cli.lines.map((line) => {
      const isCmd = /^kumar[\w\-()#/> ]*(#|\$) /.test(line) || /^kumar\(/.test(line);
      const isComment = line.trim().startsWith('!') || line.trim().startsWith('#');
      const isOutput = !isCmd && !isComment;
      return `<div class="term-line ${isCmd ? 'cmd' : isComment ? 'comment' : isOutput ? 'out' : ''}">${esc(line)}</div>`;
    }).join('');
    return `<figure class="terminal-fig">
      <div class="term-bar"><span class="topo-dots"><i></i><i></i><i></i></span><span>${esc(cli.title || 'kumar@lab-cli')}</span><span class="term-tag">Cisco IOS</span></div>
      <pre class="term-body">${body}</pre>
    </figure>`;
  }

  function emptyScreenshots(shots) {
    if (!shots?.length) return '';
    return `<div class="shot-grid">${shots.map((s) => `
      <div class="shot-slot" aria-label="Lab screenshot placeholder: ${esc(s.label)}">
        <span class="shot-icon" aria-hidden="true">🖼️</span>
        <span class="shot-label">${esc(s.label)}</span>
        <span class="shot-file">${esc(s.file)}</span>
      </div>`).join('')}</div>`;
  }

  window.VISUALS = { topologySVG, terminalHTML, emptyScreenshots, NODES };
})();
