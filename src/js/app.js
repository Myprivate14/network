/* Sanjay Kumar — new-interface portfolio renderer
   All content comes verbatim from src/js/data.js (exported from the GitHub repo). */
(() => {
  'use strict';
  const P = window.PORTFOLIO;
  const RESUME_URL = 'https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view?usp=drive_link';
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const chips = (arr, limit = 99) =>
    `<div class="chips">${(arr || []).slice(0, limit).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>`;

  const NAV = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'labs', label: 'Labs' },
    { id: 'research', label: 'Research' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ];

  const PROJECT_SYMS = {
    'dhcp-ipam': { i: 'server', c: 'cyan' }, 'enterprise-switching': { i: 'layers', c: 'cyan' },
    'campus-network': { i: 'network', c: 'cyan' }, 'nat-pat': { i: 'arrow-left-right', c: 'orange' },
    'multi-area-ospf': { i: 'waypoints', c: 'orange' }, 'hsrp-vrrp': { i: 'link', c: 'cyan' },
    'ipv6-dual-stack': { i: 'globe', c: 'cyan' }, 'bgp-connectivity': { i: 'waypoints', c: 'orange' },
    'mpls-l3vpn': { i: 'route', c: 'orange' }, 'banking-wan-lan': { i: 'network', c: 'cyan' },
    'acls-filtering': { i: 'shield-check', c: 'purple' }, 'ipsec-site-to-site': { i: 'lock', c: 'purple' },
    'firewall-dmz': { i: 'shield-check', c: 'purple' }, 'network-monitoring': { i: 'activity', c: 'blue' },
    'network-automation': { i: 'terminal', c: 'purple' }, 'wireless-lan': { i: 'wifi', c: 'cyan' },
    'aws-vpc': { i: 'cloud', c: 'cyan' }, 'qos-implementation': { i: 'activity', c: 'orange' },
    'enterprise-voip': { i: 'phone', c: 'blue' }, 'traffic-analysis': { i: 'activity', c: 'slate' },
    'windows-monitoring': { i: 'grid', c: 'blue' }, 'fake-news-detection': { i: 'file-text', c: 'purple' },
    'deepfake-detection': { i: 'search', c: 'purple' }
  };
  const PROJECT_BADGE = {
    'dhcp-ipam': 'Network Services', 'enterprise-switching': 'Switching',
    'campus-network': 'Campus Design', 'nat-pat': 'NAT / PAT',
    'multi-area-ospf': 'Dynamic Routing', 'hsrp-vrrp': 'High Availability',
    'ipv6-dual-stack': 'IPv6', 'bgp-connectivity': 'BGP',
    'mpls-l3vpn': 'MPLS / VPN', 'banking-wan-lan': 'Enterprise',
    'acls-filtering': 'ACL Security', 'ipsec-site-to-site': 'IPsec VPN',
    'firewall-dmz': 'Firewall / DMZ', 'network-monitoring': 'Monitoring',
    'network-automation': 'Automation', 'wireless-lan': 'Wireless',
    'aws-vpc': 'AWS Cloud', 'qos-implementation': 'QoS',
    'enterprise-voip': 'VoIP'
  };
  const INITIAL_PROJECT_COUNT = 8;
  const SKILL_META = [
    { icon: 'network', color: 'cyan', tone: 'blue' },
    { icon: 'route', color: 'orange', tone: 'purple' },
    { icon: 'layers', color: 'cyan', tone: 'teal' },
    { icon: 'server', color: 'teal', tone: 'cyan' },
    { icon: 'terminal', color: 'purple', tone: 'amber' },
    { icon: 'monitor', color: 'blue', tone: 'maroon' }
  ];
  const LAB_SYMS = {
    Routing: { i: 'route', c: 'orange' }, Switching: { i: 'layers', c: 'cyan' },
    'Network Services': { i: 'server', c: 'teal' },
    'Troubleshooting & Packet Analysis': { i: 'search', c: 'cyan' },
    'Security Monitoring': { i: 'shield-check', c: 'purple' }
  };
  /* Thin-stroke symbols matched to each of the 30 exact skill labels (reference set). */
  const SKILL_SYMS = {
    'OSI Model': { i: 'layers', c: 'cyan' },
    'TCP/IP': { i: 'arrow-left-right', c: 'orange' },
    'IPv4 Addressing': { i: 'network', c: 'cyan' },
    Subnetting: { i: 'grid', c: 'cyan' },
    'LAN/WAN': { i: 'server', c: 'cyan' },
    DNS: { i: 'globe', c: 'purple' },
    DHCP: { i: 'settings', c: 'purple' },
    NAT: { i: 'arrow-left-right', c: 'orange' },
    ARP: { i: 'file-text', c: 'purple' },
    ICMP: { i: 'radar', c: 'green' },
    'Static Routing': { i: 'corner-down-right', c: 'orange' },
    'Default Routing': { i: 'corner-down-right', c: 'orange' },
    OSPF: { i: 'waypoints', c: 'orange' },
    'Multi-Area OSPF': { i: 'waypoints', c: 'orange' },
    'Basic EIGRP and BGP concepts': { i: 'waypoints', c: 'orange' },
    VLANs: { i: 'layers', c: 'cyan' },
    Trunking: { i: 'git-branch', c: 'orange' },
    'Inter-VLAN Routing': { i: 'waypoints', c: 'orange' },
    'STP/RSTP': { i: 'git-branch', c: 'cyan' },
    EtherChannel: { i: 'link', c: 'cyan' },
    'LACP/PAgP concepts': { i: 'link', c: 'cyan' },
    GNS3: { i: 'monitor', c: 'blue' },
    'Cisco Packet Tracer': { i: 'network', c: 'slate' },
    Wireshark: { i: 'activity', c: 'slate' },
    Nmap: { i: 'radar', c: 'blue' },
    Splunk: { i: 'terminal', c: 'slate' },
    Sysmon: { i: 'grid', c: 'blue' },
    Windows: { i: 'grid', c: 'blue' },
    Linux: { i: 'terminal', c: 'purple' },
    'RHEL fundamentals': { i: 'terminal', c: 'purple' }
  };

  /* Lucide-style thin-stroke icons for the credentials dashboard.
     Each course is paired with an icon relevant to its actual subject. */
  const CERT_ICONS = {
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m0 0H5v4m7-4h7v4"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    bug: '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 0 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2m4 4-2.5 2M17.47 9c1.93-.2 3.53-1.9 3.53-4M18 13h4m-4 4 2.5 2"/>',
    radar: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01M2 10c.3-3.9 2.8-7.2 6.4-8.5"/><path d="M19.07 4.93A10 10 0 0 1 21 12a9 9 0 0 1-2.64 6.36"/><path d="M15.54 8.46a5 5 0 1 1-7.07 0"/><path d="m12 12 5-5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'arrow-left-right': '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    grid: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18M3 12h18"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M8 13h8M8 17h8"/>',
    'corner-down-right': '<path d="m15 10 5 5-5 5"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>',
    waypoints: '<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="m13.7 10.3 3.6-3.6M10.3 13.7l-3.6 3.6"/>',
    'git-branch': '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    link: '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    wifi: '<path d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>'
  };
  const certIcon = (name, size = 17) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CERT_ICONS[name] || CERT_ICONS.file}</svg>`;
  const skillIcon = (name, size = 15) => certIcon(name, size);

  /* ------------------------------ Nav --------------------------------- */
  function renderNav() {
    $('#navLinks').innerHTML = NAV.map((n) =>
      `<a class="nav-link${n.id === 'home' ? ' active' : ''}" href="#${n.id}">${n.label}</a>`).join('');
    $('#mobileMenu').innerHTML = NAV.map((n) =>
      `<a class="${n.id === 'home' ? 'active' : ''}" href="#${n.id}">${n.label}</a>`).join('');
    const burger = $('#navBurger');
    const menu = $('#mobileMenu');
    burger.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    });
    const onScroll = () => $('#navWrap').classList.toggle('scrolled', window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const ids = NAV.map((n) => n.id);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const link = $(`.nav-link[href="#${e.target.id}"]`);
        if (!link) return;
        document.querySelectorAll('.nav-link, .mobile-menu a').forEach((a) => a.classList.remove('active'));
        $(`.nav-link[href="#${e.target.id}"]`)?.classList.add('active');
        $(`.mobile-menu a[href="#${e.target.id}"]`)?.classList.add('active');
      });
    }, { rootMargin: '-30% 0px -62% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
  }

  /* ----------------------------- Sections ----------------------------- */
  const head = (title) => `
    <div class="section-head">
      <h2>${esc(title)}</h2>
      <div class="underline"></div>
    </div>`;

  function heroHTML() {
    const p = P.profile;
    return `
    <section id="home" class="hero">
      <svg class="hero-corner-tear" viewBox="0 0 527 451" aria-hidden="true">
        <defs>
          <clipPath id="heroTearClip">
            <path d="M0 0 H527 L440 58 L430 100 L345 140 L328 180 L275 210 L228 278 L135 310 L128 350 L18 440 L0 451 Z"/>
          </clipPath>
          <linearGradient id="heroTearFade" x1="0.55" y1="0" x2="0.78" y2="0">
            <stop offset="0" stop-color="#061a2a" stop-opacity="0"/>
            <stop offset="1" stop-color="#061a2a" stop-opacity="1"/>
          </linearGradient>
          <filter id="heroTearShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="3" dy="3" stdDeviation="3" flood-color="#000814" flood-opacity=".75"/>
          </filter>
        </defs>
        <g clip-path="url(#heroTearClip)">
          <rect width="527" height="451" fill="#061a2a"/>
          <image href="assets/images/hero-shield.jpg" x="-35" y="-54" width="470" height="452" preserveAspectRatio="none"/>
          <rect width="527" height="451" fill="url(#heroTearFade)"/>
        </g>
        <path d="M527 4 L440 58 L430 100 L345 140 L328 180 L275 210 L228 278 L135 310 L128 350 L18 440 L0 451"
              fill="none" stroke="#ffffff" stroke-width="12" stroke-linejoin="miter" filter="url(#heroTearShadow)"/>
        <text x="190" y="212" text-anchor="middle" fill="#ffffff" font-size="84" font-weight="800"
              letter-spacing="1" style="paint-order:stroke;stroke:rgba(3,18,32,.72);stroke-width:5px">SK</text>
      </svg>
      <div class="hero-content">
        <p class="hero-hello">Hello, this is</p>
        <div class="hero-name-box"><h1>${esc(p.name)}</h1></div>
        <p class="hero-role"><span id="typed">Network Engineer</span><span class="caret" aria-hidden="true"></span></p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#projects">My Projects <span class="arr" aria-hidden="true">→</span></a>
          <a class="btn btn-outline" href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">${certIcon('download', 15)} Resume</a>
          <a class="btn btn-outline" href="#contact">Contact Me</a>
        </div>
      </div>
    </section>`;
  }

  function aboutHTML() {
    const p = P.profile;
    const facts = [
      {
        icon: 'graduation-cap', color: 'orange', label: 'Education',
        title: p.education.degree,
        lines: [p.education.university, `Graduated ${p.education.graduation}`]
      },
      {
        icon: 'network', color: 'cyan', label: 'Professional Focus',
        title: p.focus[0], lines: p.focus.slice(1)
      },
      {
        icon: 'terminal', color: 'purple', label: 'Learning Through',
        title: p.learningThrough[0], lines: p.learningThrough.slice(1)
      },
      {
        icon: 'map-pin', color: 'rose', label: 'Based In',
        title: p.location, lines: []
      }
    ];
    return `
    <section id="about" class="section">
      <div class="container">
        ${head('About Me')}
        <div class="about-layout">
          <div class="about-bio">
            ${p.aboutParagraphs.map((t) => `<p>${esc(t)}</p>`).join('')}
            <p class="about-note"><span class="about-note-icon sym-cyan" aria-hidden="true">${skillIcon('network', 14)}</span>Networking first · Cybersecurity as a supporting skill</p>
          </div>
          <div class="about-facts">
            ${facts.map((f) => `<div class="fact-card">
              <div class="fact-icon-box" aria-hidden="true"><span class="sym-${f.color}">${skillIcon(f.icon, 18)}</span></div>
              <div class="fact-body">
                <div class="fact-label">${esc(f.label)}</div>
                <div class="fact-title">${esc(f.title)}</div>
                ${f.lines.map((l) => `<div class="fact-line">${esc(l)}</div>`).join('')}
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  }

  const JOURNEY = [
    {
      date: '2020 – DEC 2024', title: 'B.Tech, Computer Science & Engineering',
      org: 'Amrita Vishwa Vidyapeetham, Chennai',
      desc: 'Built a strong foundation in computer science, networking fundamentals, and information security.',
      emoji: '🎓', tone: 'blue', detail: 'education', link: false
    },
    {
      date: 'OCTOBER 2025', title: 'Hands-on Networking Training',
      org: 'Tungabhadra Networks · 45 days',
      desc: 'Practised networking fundamentals, GNS3-based routing and switching exercises, and configured simulated networking environments.',
      emoji: '🛜', tone: 'cyan', detail: 'training'
    },
    {
      date: 'JAN 2026 – AUG 2026', title: 'Cybercrime Research & Awareness Volunteer',
      org: 'WingCode Partner / CyberHelps',
      desc: 'Supported cybercrime awareness, OSINT research, victim reporting guidance and documentation — unpaid community engagement.',
      emoji: '🛡️', tone: 'violet', detail: 'volunteer'
    },
    {
      date: 'APR 2026 – PRESENT', title: 'Continuous Learning & Project Building',
      org: 'Networking & Infrastructure',
      desc: 'Actively building enterprise networking, security monitoring and research projects; seeking opportunities in network engineering.',
      emoji: '🚀', tone: 'green', detail: 'focus', link: false
    }
  ];
  const TONES = {
    blue: ['rgba(56,189,248,.14)', 'rgba(56,189,248,.45)', 'rgba(56,189,248,.25)'],
    cyan: ['rgba(20,184,166,.14)', 'rgba(45,212,191,.45)', 'rgba(45,212,191,.25)'],
    violet: ['rgba(139,92,246,.14)', 'rgba(167,139,250,.45)', 'rgba(139,92,246,.28)'],
    green: ['rgba(16,185,129,.14)', 'rgba(52,211,153,.45)', 'rgba(16,185,129,.25)']
  };

  function journeyHTML() {
    return `
    <section id="journey" class="section">
      <div class="container">
        ${head('My Journey')}
        <div class="timeline">
          ${JOURNEY.map((j, i) => {
            const [bg, bd, glow] = TONES[j.tone];
            return `<div class="tl-item ${i % 2 === 0 ? 'left' : 'right'}">
              <div class="tl-card">
                <div class="tl-date">${esc(j.date)}</div>
                <div class="tl-title">${esc(j.title)}</div>
                <div class="tl-org">${esc(j.org)}</div>
                <p class="tl-desc">${esc(j.desc)}</p>
                ${j.link === false ? '' : `<button class="tl-link" type="button" data-journey="${j.detail}">View details ↗</button>`}
              </div>
              <div class="tl-node" style="--node-bg:${bg};--node-border:${bd};--node-glow:${glow}" aria-hidden="true">${j.emoji}</div>
            </div>`;
          }).join('')}
        </div>
        <p class="timeline-note">Training is listed as a training program, not employment. Volunteer engagement was unpaid and did not involve law-enforcement authority or official investigative powers.</p>
      </div>
    </section>`;
  }

  function skillsHTML() {
    // Regroup the 5 verbatim skill groups into 6 cards, splitting no items.
    const g = P.skillGroups;
    const cards = [
      { title: 'Networking Fundamentals', skills: g[0].skills.slice(0, 5) },
      { title: 'Routing', skills: g[1].skills },
      { title: 'Switching', skills: g[2].skills },
      { title: 'Core Network Services', skills: g[0].skills.slice(5) },
      { title: 'Tools', skills: g[3].skills },
      { title: 'Operating Systems', skills: g[4].skills }
    ];
    return `
    <section id="skills" class="section">
      <div class="container">
        ${head('Skills & Technologies')}
        <div class="skills-grid">
          ${cards.map((c, i) => {
            const m = SKILL_META[i];
            return `<div class="skill-card tone-${m.tone}">
              <div class="skill-badge sym-${m.color}">${skillIcon(m.icon, 19)}</div>
              <div class="skill-head"><h3>${esc(c.title)}</h3></div>
              <div class="skill-chips">${c.skills.map((s) => {
                const sym = SKILL_SYMS[s];
                return `<span class="skill-chip">${sym
                  ? `<span class="chip-sym sym-${sym.c}">${skillIcon(sym.i, 14)}</span>`
                  : ''}${esc(s)}</span>`;
              }).join('')}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </section>`;
  }

  function projectBadge(p) {
    if (PROJECT_BADGE[p.id]) return PROJECT_BADGE[p.id];
    return p.technologies[0] || 'Project';
  }
  function projectCard(p, i = 0) {
    const badge = projectBadge(p);
    const level = p.level ? P.networkingLevels.find((l) => l.level === p.level) : null;
    const status = p.status === 'planned'
      ? '<span class="status-dot planned"></span> Planned'
      : '<span class="status-dot done"></span> Completed';
    const meta = level
      ? `${status} · Level ${p.level} ${esc(level.name)}`
      : `${status} · ${esc(p.kindLabel || 'Project')}`;
    return `<article class="card project-card" data-project="${esc(p.id)}" data-kind="${esc(p.kind)}"
      tabindex="0" role="button" aria-label="View details for ${esc(p.title)}"
      style="animation-delay:${Math.min(i, 11) * 35}ms">
      <div class="card-top">
        <span class="card-emoji sym-${(PROJECT_SYMS[p.id] || {i:'monitor',c:'cyan'}).c}" aria-hidden="true">${skillIcon((PROJECT_SYMS[p.id] || {i:'monitor'}).i, 17)}</span>
        <span class="pill">${esc(badge)}</span>
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="card-desc">${esc(p.summary)}</p>
      ${chips(p.technologies, 4)}
      <div class="card-foot">
        <div class="card-meta">${meta}</div>
        <span class="card-link">View Details ↗</span>
      </div>
    </article>`;
  }

  let showAllProjects = false;
  function renderProjectsGrid() {
    const grid = $('#projectsGrid');
    if (!grid) return;
    const list = showAllProjects
      ? P.networkingProjects
      : P.networkingProjects.filter((p) => p.status === 'completed').slice(0, INITIAL_PROJECT_COUNT);
    grid.innerHTML = list.map((p, i) => projectCard(p, i)).join('');
    const btn = $('#toggleCatalog');
    btn.textContent = showAllProjects ? 'Show fewer projects ↑' : 'View All Projects (19) ↓';
    btn.setAttribute('aria-expanded', String(showAllProjects));
    const countEl = $('#projectsCount');
    if (countEl) countEl.textContent = showAllProjects
      ? `Showing all 19 projects · 10 completed · 9 planned`
      : `Showing 8 of 10 completed projects · 19 total in the full catalog`;
  }

  function projectsHTML() {
    const completed = P.networkingProjects.filter((p) => p.status === 'completed').slice(0, INITIAL_PROJECT_COUNT);
    return `
    <section id="projects" class="section">
      <div class="container">
        ${head('Featured Projects')}
        <div class="cards-grid" id="projectsGrid">${completed.map((p, i) => projectCard(p, i)).join('')}</div>
        <div class="center-action">
          <button class="btn btn-outline view-all-btn" type="button" id="toggleCatalog" aria-expanded="false">View All Projects (19) ↓</button>
        </div>

        <div class="subhead">
          <div><h3>Cybersecurity Lab Projects</h3></div>
          <span class="pill cyan">Security</span>
        </div>
        <div class="cards-grid">${P.cybersecurityProjects.map(projectCard).join('')}</div>

        <div class="subhead">
          <div><h3>Academic Projects</h3></div>
          <span class="pill">Research</span>
        </div>
        <div class="cards-grid">${P.academicProjects.map(projectCard).join('')}</div>
      </div>
    </section>`;
  }

  function labsHTML() {
    return `
    <section id="labs" class="section">
      <div class="container">
        ${head('Labs & Exercises')}
        <div class="filter-bar" id="labFilters">
          <button class="filter-btn active" data-lf="all" type="button">All 12</button>
          ${P.labCategories.map((c) => `<button class="filter-btn" data-lf="${esc(c)}" type="button">${esc(c)}</button>`).join('')}
        </div>
        <div class="cards-grid" id="labsGrid"></div>
      </div>
    </section>`;
  }
  function labCard(l) {
    const statusCls = l.status === 'completed' ? 'green' : l.status === 'practising' ? 'cyan' : 'amber';
    return `<article class="card" data-lab="${esc(l.id)}" tabindex="0" role="button" aria-label="View details for ${esc(l.title)}">
      <div class="card-top">
        <span class="card-emoji sym-${(LAB_SYMS[l.category] || {i:'activity',c:'cyan'}).c}" aria-hidden="true">${skillIcon((LAB_SYMS[l.category] || {i:'activity'}).i, 17)}</span>
        <span class="pill ${statusCls}">${esc(l.category)}</span>
      </div>
      <h3>${esc(l.title)}</h3>
      ${chips(l.tools, 4)}
      <div class="card-foot">
        <div class="card-meta">🧪 ${l.points.length} key activities · ${esc(P.labStatuses[l.status]?.label || l.status)}</div>
        <span class="card-link">View Lab Details ↗</span>
      </div>
    </article>`;
  }

  function researchHTML() {
    return `
    <section id="research" class="section">
      <div class="container">
        ${head('Research & Publications')}
        <div class="stack">
          ${P.publications.map((r) => `<article class="panel">
            <div class="panel-head">
              <div><h3>${esc(r.title)}</h3><div class="panel-sub">${esc(r.status)}</div></div>
              <span class="pill ${r.status === 'Completed' ? 'green' : 'amber'}">${esc(r.status)}</span>
            </div>
            <ul>${r.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
            ${chips(r.technologies)}
          </article>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function experienceHTML() {
    const t = P.training, v = P.volunteer;
    return `
    <section id="experience" class="section">
      <div class="container">
        ${head('Training & Volunteer')}
        <div class="stack">
          <article class="panel">
            <div class="panel-head">
              <div><h3>${esc(t.title)} — ${esc(t.org)}</h3><div class="panel-sub">${esc(t.type)} · ${esc(t.duration)} · ${esc(t.period)}</div></div>
              <span class="pill cyan">Training</span>
            </div>
            <ul>${t.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
            <p class="panel-note">${esc(t.note)}</p>
          </article>
          <article class="panel">
            <div class="panel-head">
              <div><h3>${esc(v.title)} — ${esc(v.org)}</h3><div class="panel-sub">${esc(v.type)} · ${esc(v.period)}</div></div>
              <span class="pill">Volunteer</span>
            </div>
            <ul>${v.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
            <p class="panel-note">${esc(v.disclaimer)}</p>
          </article>
        </div>
      </div>
    </section>`;
  }

  const CERTS = window.CERTIFICATES || [];
  const CERT_CATS = ['All', 'Cloud & AWS', 'Networking', 'Security', 'Systems & Dev'];
  const CERT_CAT_STYLE = {
    'Cloud & AWS': { icon: 'cloud', accent: 'cyan' },
    'Networking': { icon: 'network', accent: 'blue' },
    'Security': { icon: 'shield-check', accent: 'purple' },
    'Systems & Dev': { icon: 'terminal', accent: 'green' }
  };
  const certStyle = (cat) => CERT_CAT_STYLE[cat] || { icon: 'award', accent: 'cyan' };
  const STAT_ITEMS = [
    { n: CERTS.length, label: 'Total Credentials', icon: 'award' },
    { n: CERTS.filter((c) => c.category === 'Cloud & AWS').length, label: 'Cloud & AWS', icon: 'cloud' },
    { n: CERTS.filter((c) => c.category === 'Networking').length, label: 'Networking', icon: 'network' },
    { n: CERTS.filter((c) => c.category === 'Security').length, label: 'Security', icon: 'shield-check' },
    { n: CERTS.filter((c) => c.category === 'Systems & Dev').length, label: 'Systems & Development', icon: 'terminal' }
  ];
  let certMode = 'All';

  function certCard(c, i = 0) {
    const st = certStyle(c.category);
    return `<article class="cred-card accent-${esc(st.accent)}"
      data-cert="${esc(c.id)}" tabindex="0" role="button"
      aria-label="View credential: ${esc(c.title)}"
      style="animation-delay:${Math.min(i, 11) * 30}ms">
      <div class="cred-card-head">
        <span class="cert-logo-box"><img class="cert-logo" src="${esc(c.logo)}" alt="${esc(c.issuer)} logo" loading="lazy" /></span>
        <span class="cred-topic">${certIcon(st.icon, 16)}</span>
      </div>
      <div class="cred-cat">${esc(c.category)}</div>
      <h3 class="cred-title">${esc(c.title)}</h3>
      <div class="cred-issuer">${esc(c.issuer)}</div>
      <div class="cred-action">View Credential ${certIcon('external', 13)}</div>
    </article>`;
  }
  function renderCerts() {
    const grid = $('#certsGrid');
    if (!grid) return;
    const list = certMode === 'All' ? CERTS : CERTS.filter((c) => c.category === certMode);
    grid.innerHTML = list.map(certCard).join('');
  }
  function certsHTML() {
    return `
    <section id="certifications" class="section cert-section">
      <div class="container">
        <div class="cred-header">
          <p class="kicker">Credentials</p>
          <h2 class="cred-title-main">CERTIFICATIONS &amp; PROFESSIONAL LEARNING</h2>
          <div class="underline"></div>
          <p class="cred-subtitle">Industry learning, technical training and professional development across networking, cloud infrastructure, cybersecurity and systems.</p>
          <div class="cred-stats" aria-label="Credentials summary">
            ${STAT_ITEMS.map((s) => `<span class="cred-stat">${certIcon(s.icon, 14)}<strong>${s.n}</strong> ${esc(s.label)}</span>`).join('')}
          </div>
        </div>
        <div class="cred-tabs" id="certFilters" role="tablist" aria-label="Filter credentials by category">
          ${CERT_CATS.map((cat) => {
            const n = cat === 'All' ? CERTS.length : CERTS.filter((c) => c.category === cat).length;
            return `<button class="cred-tab${cat === 'All' ? ' active' : ''}" type="button" role="tab"
              aria-selected="${cat === 'All' ? 'true' : 'false'}" data-cf="${esc(cat)}">${esc(cat)} <span>(${n})</span></button>`;
          }).join('')}
        </div>
        <div class="cred-grid" id="certsGrid"></div>
      </div>
    </section>`;
  }

  function contactHTML() {
    const p = P.profile;
    return `
    <section id="contact" class="contact">
      <div class="container contact-inner">
        <h2>Let's connect.</h2>
        <p class="contact-blurb">Open to Network Engineer, NOC, Network Support and IT Infrastructure roles. The fastest way to reach me is email.</p>
        <div class="contact-panel">
          <div class="contact-card contact-card-email">
            <a class="contact-card-link" href="mailto:${esc(p.email)}" aria-label="Send an email">
              <span class="contact-card-icon contact-icon-mail" aria-hidden="true">${certIcon('mail', 20)}</span>
              <span class="contact-card-body">
                <span class="contact-card-title">Email</span>
                <span class="contact-card-sub">Open your email app to send a message</span>
              </span>
              <span class="contact-card-action">Compose ${certIcon('arrow-up-right', 14)}</span>
            </a>
            <button type="button" class="contact-copy" id="copyEmail" aria-label="Copy email address">
              ${certIcon('copy', 14)}<span>Copy</span>
            </button>
          </div>
          <a class="contact-card contact-card-link" href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">
            <span class="contact-card-icon contact-icon-linkedin" aria-hidden="true">${certIcon('linkedin', 20)}</span>
            <span class="contact-card-body">
              <span class="contact-card-title">LinkedIn</span>
              <span class="contact-card-sub">Connect and view my professional profile</span>
            </span>
            <span class="contact-card-action">Connect ${certIcon('arrow-up-right', 14)}</span>
          </a>
          <a class="contact-download" href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">
            ${certIcon('file-text', 18)}<span>Download Resume PDF</span>${certIcon('download', 18)}
          </a>
        </div>
      </div>
    </section>`;
  }

  function renderPage() {
    $('#main').innerHTML = [
      heroHTML(), '<div class="divider"></div>', aboutHTML(), '<div class="divider"></div>',
      journeyHTML(), '<div class="divider"></div>', skillsHTML(), '<div class="divider"></div>',
      projectsHTML(), '<div class="divider"></div>', labsHTML(), '<div class="divider"></div>',
      researchHTML(), '<div class="divider"></div>', experienceHTML(), '<div class="divider"></div>',
      certsHTML(), '<div class="divider"></div>', contactHTML()
    ].join('');
    bindInteractions();
  }

  /* ---------------------------- Interactions --------------------------- */
  let labMode = 'all';
  let modalState = null;

  function renderLabs() {
    const grid = $('#labsGrid');
    if (!grid) return;
    grid.innerHTML = (labMode === 'all' ? P.labs : P.labs.filter((l) => l.category === labMode)).map(labCard).join('');
  }

  function bindInteractions() {
    /* Clicking "Contact" aligns the section divider at the top of the viewport
       so the centered contact content fills the view. */
    document.querySelectorAll('a[href="#contact"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const line = $('#contact').previousElementSibling;
        if (!line) return;
        e.preventDefault();
        const y = line.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: y, behavior: 'smooth' });
        history.replaceState(null, '', '#contact');
      });
    });
    $('#toggleCatalog').addEventListener('click', () => {
      showAllProjects = !showAllProjects;
      renderProjectsGrid();
      if (!showAllProjects) $('#toggleCatalog').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#labFilters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lf]'); if (!b) return;
      labMode = b.dataset.lf;
      $('#labFilters').querySelectorAll('.filter-btn').forEach((x) => x.classList.toggle('active', x === b));
      renderLabs();
    });
    $('#certFilters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cf]'); if (!b) return;
      certMode = b.dataset.cf;
      $('#certFilters').querySelectorAll('.cred-tab').forEach((x) => {
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-selected', String(x === b));
      });
      renderCerts();
    });
    renderLabs();
    renderCerts();

    // Card clicks / keyboard activation
    $('#main').addEventListener('click', (e) => {
      const card = e.target.closest('[data-project], [data-lab], [data-journey], [data-cert]');
      if (!card) return;
      if (card.dataset.project) {
        const p = findProject(card.dataset.project);
        if (p) openModal({ type: 'project', item: p, items: projectItems(p) });
      } else if (card.dataset.lab) {
        const l = P.labs.find((x) => x.id === card.dataset.lab);
        if (l) openModal({ type: 'lab', item: l, items: P.labs });
      } else if (card.dataset.cert) {
        const c = CERTS.find((x) => x.id === card.dataset.cert);
        if (c && c.drive) window.open(c.drive, '_blank', 'noopener');
      } else if (card.dataset.journey) {
        openJourney(card.dataset.journey);
      }
    });
    $('#main').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-project], [data-lab], [data-cert]');
      if (!card) return;
      e.preventDefault(); card.click();
    });

    const copyBtn = $('#copyEmail');
    if (copyBtn) copyBtn.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const email = P.profile.email;
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          ok = true;
        }
      } catch (_) { /* fall back below */ }
      if (!ok) {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
        ta.remove();
      }
      if (!ok) { window.location.href = 'mailto:' + email; return; }
      btn.classList.add('copied');
      btn.innerHTML = `${certIcon('check', 14)}<span>Copied</span>`;
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(() => {
        const b = $('#copyEmail');
        if (b) {
          b.classList.remove('copied');
          b.innerHTML = `${certIcon('copy', 14)}<span>Copy</span>`;
        }
      }, 2200);
    });
  }

  function findProject(id) {
    return [...P.networkingProjects, ...P.cybersecurityProjects, ...P.academicProjects].find((p) => p.id === id);
  }
  /* Prev / Next stays inside the section the card came from. */
  function projectItems(p) {
    if (p.kind === 'cyber') return P.cybersecurityProjects;
    if (p.kind === 'academic') return P.academicProjects;
    return P.networkingProjects;
  }

  function openJourney(which) {
    if (which === 'training') {
      const t = P.training;
      openModal({ type: 'plain', kicker: 'Training · ' + t.period,
        title: t.title + ' — ' + t.org,
        html: `<p><strong>${esc(t.type)} · ${esc(t.duration)} · ${esc(t.period)}</strong></p>
          <h3>Activities</h3><ul>${t.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <p class="panel-note">${esc(t.note)}</p>`, items: null });
    } else if (which === 'volunteer') {
      const v = P.volunteer;
      openModal({ type: 'plain', kicker: 'Volunteer · ' + v.period,
        title: v.title + ' — ' + v.org,
        html: `<p><strong>${esc(v.type)} · ${esc(v.period)}</strong></p>
          <h3>Contributions</h3><ul>${v.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <p class="panel-note">${esc(v.disclaimer)}</p>`, items: null });
    } else if (which === 'education') {
      const e = P.profile.education;
      openModal({ type: 'plain', kicker: 'Education · Graduated ' + e.graduation,
        title: e.degree,
        html: `<p>${esc(e.university)} — ${esc(e.graduation)}</p>
          <h3>Focus areas</h3><ul>${P.profile.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <h3>Learning through</h3><ul>${P.profile.learningThrough.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`, items: null });
    } else {
      openModal({ type: 'plain', kicker: 'Present · Networking & Infrastructure',
        title: 'Continuous Learning & Project Building',
        html: `<p>${esc(P.profile.role)}</p>
          <h3>Current focus</h3><ul>${P.profile.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <h3>About</h3>${P.profile.aboutParagraphs.map((p) => `<p>${esc(p)}</p>`).join('')}`, items: null });
    }
  }

  /* ------------------------------- Modal ------------------------------- */
  const DETAILS = Object.assign({}, window.DETAILS_CORE || {}, window.DETAILS_MORE || {});
  const V = window.VISUALS;

  function symbolChips(arr) {
    return `<div class="chips sym-chips">${(arr || []).map((t) =>
      `<span class="chip"><span class="chip-sym">${P.syms[t] || '🔹'}</span>${esc(t)}</span>`).join('')}</div>`;
  }
  function sec(title, inner, ico = '') {
    return `<section class="detail-sec"><h3 class="detail-h">${ico ? `<span class="sec-ico">${ico}</span>` : ''}${esc(title)}</h3>${inner}</section>`;
  }
  function proseBox(text) { return `<div class="prose-box"><p>${esc(text)}</p></div>`; }
  function checkList(arr) {
    return `<ul class="check-list">${arr.map((x) => `<li><span class="ck">✓</span>${esc(x)}</li>`).join('')}</ul>`;
  }

  function projectModalHTML(p, items) {
    const d = DETAILS[p.id] || {};
    const V2 = V || {};
    const list = items || P.networkingProjects;
    const idx = list.findIndex((x) => x.id === p.id);
    const level = p.level ? P.networkingLevels.find((l) => l.level === p.level) : null;
    const badge = level ? `PROJECT ${p.index} · ${level.name.toUpperCase()}` : `PROJECT ${p.index || '—'} · ${(p.kindLabel || '').toUpperCase()}`;
    let html = `<div class="detail-nav">
        <button type="button" class="back-link" data-modal-back>← Back to Projects</button>
        <span class="detail-count">${idx >= 0 ? `Project ${idx + 1} of ${list.length}` : esc(p.kindLabel || 'Project')}</span>
      </div>
      <div class="detail-hero">
        <span class="pill detail-badge">${esc(badge)}</span>
        <span class="pill ${p.status === 'planned' ? 'amber' : 'green'}">${p.status === 'planned' ? 'Planned design' : 'Completed'}</span>
        <h2>${esc(p.title)}</h2>
        <p class="detail-summary">${esc(p.summary || '')}</p>
        ${p.result ? `<div class="modal-result">${esc(p.result)}</div>` : ''}
        ${symbolChips(p.technologies)}
      </div>`;

    if (d.tools?.length) {
      html += `<div class="tools-box"><span class="tools-label">🔧 Tools Used</span>${chips(d.tools)}</div>`;
    }
    if (d.objective) html += sec('Project Objective', proseBox(d.objective), '🎯');
    if (d.problem || d.solution) html += sec('Problem Statement', `<div class="ps-grid">
      <div class="ps-card problem"><span class="ps-title">⚠️ The Problem</span><p>${esc(d.problem || '')}</p></div>
      <div class="ps-card solution"><span class="ps-title">✓ The Solution</span><p>${esc(d.solution || '')}</p></div>
    </div>`, '🧩');

    if (p.kind === 'networking' || V2.topologySVG) {
      html += sec('Network Topology', (V2.topologySVG ? V2.topologySVG(p) : ''), '🗺️');
    }
    if (d.architecture) html += sec('Technical Architecture', proseBox(d.architecture), '🏗️');
    if (d.protocols?.length) html += sec('Technologies & Protocols', symbolChips(d.protocols), '⚙️');

    if (d.tasks?.length) html += sec('Configuration Tasks', `<div class="task-grid">${d.tasks.map((t, i) => `
      <div class="task-card"><span class="task-n">${i + 1}</span>
        <div><strong>${esc(t.title)}</strong><p>${esc(t.text)}</p>
        ${t.cmd ? `<pre class="cmd-snippet">${esc(t.cmd)}</pre>` : ''}</div>
      </div>`).join('')}</div>`, '🛠️');

    if (d.verification?.length) html += sec('Verification & Testing', checkList(d.verification), '✅');
    if (d.outcomes?.length) html += sec('Key Outcomes', checkList(d.outcomes), '🏆');

    if (d.concept) html += sec(d.concept.title, `<p class="concept-intro">${esc(d.concept.intro)}</p>
      <div class="concept-grid">${d.concept.steps.map((s) => `
        <div class="concept-card"><span class="concept-badge">${esc(s.badge)}</span>
          <strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></div>`).join('')}</div>`, '🔄');

    // Academic methodology & workflow from the verified project documentation
    const acad = P.academicDetails[p.id];
    if (acad) {
      const steps = acad.sections.find((s) => s.type === 'steps');
      const diagram = acad.sections.find((s) => s.type === 'diagram');
      const wf = diagram ? P.academicWorkflows[diagram.diagram] : null;
      if (steps) html += sec(steps.title, `<div class="modal-steps">${steps.items.map((i) =>
        `<div class="modal-step"><span class="n">${esc(i.n)}</span><div><strong>${esc(i.title)}</strong><span>${esc(i.text)}</span></div></div>`).join('')}</div>`, '🔬');
      if (wf) html += sec(diagram.title, `<div class="workflow">${wf.nodes.map((n, i) =>
        `${i ? '<span class="wf-arrow">→</span>' : ''}<span class="wf-node">${n.icon} ${esc(n.label)}</span>`).join('')}</div>`, '🧭');
    }

    if (d.cli) html += sec('Configuration Commands', V2.terminalHTML ? V2.terminalHTML(d.cli) : '', '⌨️');

    const cleanCaption = (s) => /illustrative|not a screenshot|not genuine/i.test(s)
      ? '' : s.replace(/\s*\((simulated[^)]*|illustrative diagram|sample data)\)/gi, '').trim();
    const gallery = P.securityGalleries[p.id];
    if (gallery) {
      html += sec('Lab Visuals', `<div class="gallery">${gallery.map((g) => {
        const cap = cleanCaption(g.caption);
        return `<figure class="gallery-item">
          <img src="assets/${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
          ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
      }).join('')}</div>`, '🖼️');
    }

    // Intentionally empty slots for the user's own lab screenshots
    if (d.screenshots?.length) html += sec('Project Screenshots', (V2.emptyScreenshots ? V2.emptyScreenshots(d.screenshots) : ''), '📸');

    if (d.learnings?.length) html += sec('Key Learnings', `<div class="learn-grid">${d.learnings.map((l) => `
      <div class="learn-card"><span class="learn-ico">${l.icon}</span><strong>${esc(l.title)}</strong><p>${esc(l.text)}</p></div>`).join('')}</div>`, '💡');

    return html;
  }

  function labModalHTML(l) {
    return `<div class="detail-nav"><span class="detail-count">${esc(l.category)}</span>
      <span class="pill ${l.status === 'completed' ? 'green' : l.status === 'practising' ? 'cyan' : 'amber'}">${esc(P.labStatuses[l.status]?.label || l.status)}</span></div>
      <div class="detail-hero"><h2>${esc(l.title)}</h2>${symbolChips(l.tools)}</div>
      ${sec('Objective', proseBox(l.objective), '🎯')}
      ${sec('Outcome', proseBox(l.outcome), '🏆')}
      ${sec('Key Activities', checkList(l.points), '🛠️')}
      ${sec('Tools & Platform', symbolChips(l.tools), '⚙️')}`;
  }

  function openModal(state) {
    modalState = state;
    const { type, item } = state;
    $('#modalKicker').textContent = type === 'lab' ? 'Hands-on Lab'
      : type === 'project' ? (item.kindLabel || 'Project') : (state.kicker || 'Details');
    $('#modalBody').innerHTML = type === 'plain' ? state.html
      : type === 'lab' ? labModalHTML(item)
      : projectModalHTML(item, state.items);
    $('#modalBody').scrollTop = 0;
    $('#modalBody').querySelector('[data-modal-back]')?.addEventListener('click', () => {
      closeModal();
      document.getElementById(type === 'lab' ? 'labs' : 'projects')?.scrollIntoView({ behavior: 'smooth' });
    });
    const items = state.items || [];
    const idx = items.findIndex((x) => x.id === item.id);
    const unit = 'Project';
    $('#modalFoot').innerHTML = `
      <button type="button" id="mPrev" ${idx <= 0 ? 'disabled' : ''}>← Prev ${unit}</button>
      <span style="font-size:11px;color:var(--faint)">${idx >= 0 ? `${idx + 1} / ${items.length}` : ''}</span>
      <button type="button" id="mNext" ${idx < 0 || idx >= items.length - 1 ? 'disabled' : ''}>Next ${unit} →</button>`;
    $('#mPrev')?.addEventListener('click', () => modalStep(-1));
    $('#mNext')?.addEventListener('click', () => modalStep(1));
    $('#modalBackdrop').hidden = false;
    document.body.classList.add('modal-open');
    $('#modalClose').focus();
  }
  function modalStep(delta) {
    if (!modalState?.items) return;
    const items = modalState.items;
    const idx = items.findIndex((x) => x.id === modalState.item.id);
    const next = items[idx + delta];
    if (next) openModal({ ...modalState, item: next });
  }
  function closeModal() {
    $('#modalBackdrop').hidden = true;
    document.body.classList.remove('modal-open');
    modalState = null;
  }
  function bindModal() {
    $('#modalClose').addEventListener('click', closeModal);
    $('#modalBackdrop').addEventListener('click', (e) => { if (e.target === $('#modalBackdrop')) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if ($('#modalBackdrop').hidden) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') modalStep(-1);
      if (e.key === 'ArrowRight') modalStep(1);
    });
  }

  /* ---------------------------- Typewriter ----------------------------- */
  function typewriter() {
    const titles = ['Network Engineer', 'Cyber Security Analyst', 'Researcher', 'Programmer'];
    const el = $('#typed');
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ti = 0, ci = titles[0].length, deleting = true;
    const tick = () => {
      const full = titles[ti];
      if (!deleting) {
        ci += 1; el.textContent = full.slice(0, ci);
        if (ci >= full.length) { deleting = true; setTimeout(tick, 1700); return; }
        setTimeout(tick, 70 + Math.random() * 45);
      } else {
        ci -= 1; el.textContent = full.slice(0, ci);
        if (ci <= 0) { deleting = false; ti = (ti + 1) % titles.length; setTimeout(tick, 320); return; }
        setTimeout(tick, 36);
      }
    };
    setTimeout(tick, 1800);
  }

  /* ---------------------------- Starfield ------------------------------ */
  function starfield() {
    const canvas = $('#starfield');
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, dots, raf = 0;
    const LINK = 240; // max distance for a connection line
    const init = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = Math.min(Math.max(Math.floor((w * h) / 45000), 28), 70);
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.6,
        hub: Math.random() < 0.16, // a few nodes glow brighter, like routers
        vx: (Math.random() - 0.5) * 0.14, vy: (Math.random() - 0.5) * 0.14,
        a: Math.random() * 0.5 + 0.25
      }));
    };
    const draw = (move) => {
      ctx.clearRect(0, 0, w, h);
      if (move) dots.forEach((d) => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      });
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j], dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(125, 211, 252, ${0.06 + 0.15 * (1 - dist / LINK)})`;
          ctx.lineWidth = 0.55; ctx.stroke();
        }
      }
      dots.forEach((d) => {
        const r = d.hub ? d.r + 1.5 : d.r;
        if (d.hub) {
          ctx.beginPath(); ctx.arc(d.x, d.y, r + 3.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 211, 238, .12)'; ctx.fill(); // soft glow
        }
        ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = d.hub ? 'rgba(103, 232, 249, .95)' : `rgba(186, 230, 253, ${d.a})`;
        ctx.fill();
      });
    };
    const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
    init();
    if (reduce) draw(false); else loop();
    window.addEventListener('resize', () => { init(); if (reduce) draw(false); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; }
      else if (!document.hidden && !reduce && !raf) loop();
    });
  }

  /* ------------------------------- Init -------------------------------- */
  renderPage(); // sections must exist before renderNav() wires the scrollspy
  renderNav();
  bindModal();
  typewriter();
  starfield();
})();
