/* Centralized credentials data source — 15 certificates.
   Titles, issuers, dates and credential IDs are taken verbatim from the
   supplied certificate documents and the approved categorization.

   Documents are NOT stored in the repository. Each card's `drive` field
   holds a Google Drive URL that opens in a new tab when the user clicks
   "View Credential".
   >>> TODO: replace the placeholder https://drive.google.com/ below with
   your real Drive link(s) — one folder for all, or one link per card —
   shared as "Anyone with the link can view". <<<
   Issuer logos are hosted locally in assets/images/cert-logos/. */
window.CERTIFICATES = [
  /* ---------------------- CLOUD & AWS (3) ---------------------- */
  {
    id: 'aws-architecting',
    title: 'AWS Academy Cloud Architecting',
    issuer: 'AWS Academy',
    category: 'Cloud & AWS',
    issued: '28 Apr 2023',
    credentialId: 'credly.com/go/BG5zTeap',
    logo: 'assets/images/cert-logos/aws.png',
    drive: 'https://drive.google.com/',
    verifyUrl: 'https://www.credly.com/go/BG5zTeap'
  },
  {
    id: 'aws-foundations',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    category: 'Cloud & AWS',
    issued: '01 Apr 2023',
    credentialId: 'credly.com/go/8dLGSgaC',
    logo: 'assets/images/cert-logos/aws.png',
    drive: 'https://drive.google.com/',
    verifyUrl: 'https://www.credly.com/go/8dLGSgaC'
  },
  {
    id: 'aws-networking',
    title: 'AWS Networking',
    issuer: 'AWS · Simplilearn SkillUp',
    category: 'Cloud & AWS',
    issued: '',
    credentialId: '',
    logo: 'assets/images/cert-logos/aws.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },

  /* ---------------------- NETWORKING (2) ---------------------- */
  {
    id: 'ccna-skillup',
    title: 'CCNA',
    issuer: 'Simplilearn SkillUp',
    category: 'Networking',
    issued: '',
    credentialId: '',
    logo: 'assets/images/cert-logos/simplilearn.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'intro-networking',
    title: 'Introduction to the Computer Networking',
    issuer: 'Simplilearn SkillUp',
    category: 'Networking',
    issued: '11 Oct 2025',
    credentialId: '9147271',
    logo: 'assets/images/cert-logos/simplilearn.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },

  /* ---------------------- SECURITY (8) ---------------------- */
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    category: 'Security',
    issued: '31 Aug 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/cisco.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'cofps',
    title: 'Certified Online Fraud Prevention Specialist (COFPS)',
    issuer: 'Hack & Fix',
    category: 'Security',
    issued: '21 May 2026',
    credentialId: '1887-4293-5386-3645',
    logo: 'assets/images/cert-logos/hackfix.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking: Beginner to Advanced',
    issuer: 'IHACK Academy (ISO 27001)',
    category: 'Security',
    issued: '02 Dec 2024',
    credentialId: 'IHACK3775',
    logo: 'assets/images/cert-logos/ihack.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'cyber-threat-intel',
    title: 'Threat Intelligence Analyst',
    issuer: 'arcX',
    category: 'Security',
    issued: '06 Feb 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/arcx.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'computer-forensics',
    title: 'Computer Forensics and Digital Forensics Masterclass PRO+',
    issuer: 'Udemy · OCSALY Academy',
    category: 'Security',
    issued: '31 Jan 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/udemy.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'multipass-vm',
    title: 'Multipass & VM Security',
    issuer: 'Udemy · Digital Dojo',
    category: 'Security',
    issued: '30 Jan 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/udemy.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'soc-analyst',
    title: 'SOC Analyst Strong Foundations',
    issuer: 'Udemy · Subhalk Mishra',
    category: 'Security',
    issued: '20 May 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/udemy.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'android-bug-bounty',
    title: 'Android Bug Bounty Hunting: Hunt Like a Rat',
    issuer: 'EC-Council',
    category: 'Security',
    issued: '30 Jan 2025',
    credentialId: '386078',
    logo: 'assets/images/cert-logos/ec-council.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },

  /* ---------------- SYSTEMS & DEVELOPMENT (2) ---------------- */
  {
    id: 'linux-101',
    title: 'Linux 101: Fundamentals',
    issuer: 'TCM Security',
    category: 'Systems & Dev',
    issued: '13 Jan 2025',
    credentialId: '',
    logo: 'assets/images/cert-logos/tcm.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  },
  {
    id: 'java-fundamentals',
    title: 'Java Mastering the Fundamentals',
    issuer: 'Scaler SkillUp',
    category: 'Systems & Dev',
    issued: '24 Feb 2024',
    credentialId: '',
    logo: 'assets/images/cert-logos/scaler.png',
    drive: 'https://drive.google.com/',
    verifyUrl: ''
  }
];
