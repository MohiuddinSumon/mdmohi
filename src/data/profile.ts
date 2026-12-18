// All personal content for the site lives here.
// Edit this file to change what the site says. Values marked TODO are placeholders.

export const profile = {
  siteName: 'MD Mohi',
  name: 'Md. Mohiuddin Ahmed',
  shortName: 'Mohi',
  role: 'Senior Backend Engineer',
  location: 'Dhaka, Bangladesh',
  tagline: 'I build backend systems, cloud platforms and AI-powered products.',
  summary:
    'Senior Backend Engineer with 7+ years building production-grade, cloud-native systems in Python, Django, FastAPI, Go and AWS. I have delivered platforms for carbon credits, ride-sharing, maritime IoT, serverless ticketing, legal AI and computer vision for clients in Japan, Norway, the UK, Sweden, Denmark and Singapore. I build with AI every day (Claude Code, Cursor) and ship side products on my own.',
  avatar: '', // TODO: put a photo in /public (e.g. /me.jpg) and set its path here
  links: {
    github: 'https://github.com/MohiuddinSumon',
    linkedin: 'https://www.linkedin.com/in/mohiuddin0sumon',
    email: '', // TODO: the address you want shown publicly
    youtube: '', // TODO: channel URL when you start posting
  },
  stats: [
    { value: '7+', label: 'Years building software' },
    { value: '6', label: 'Countries of clients' },
    { value: '3', label: 'Products shipped solo' },
    { value: '2', label: 'IEEE publications' },
  ],
};

export const experience = [
  {
    role: 'Senior Backend Engineer',
    company: 'Brain Station 23 PLC',
    period: 'Oct 2021 – Present',
    location: 'Dhaka, Bangladesh',
    points: [
      'Direct architecture for international client platforms in legal AI, maritime IoT, aquaculture, climate and mobility.',
      'Design Go/gRPC microservices, serverless backends and AWS/Azure infrastructure with Terraform and CI/CD.',
      'Coordinate multiple teams to production launches and mentor engineers.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Nascenia',
    period: 'Dec 2019 – Aug 2021',
    location: 'Dhaka, Bangladesh',
    points: [
      'Built the GraphQL API and payments for R-Store, an e-commerce aggregator used by 9,000+ agents, lifting sales 65%.',
      'Integrated Keycloak SSO across 100% of partner platforms.',
      'Automated telecom network health checks and reports, cutting days of work to hours.',
    ],
  },
  {
    role: 'Apprentice Engineer',
    company: 'Summit Communication Ltd',
    period: 'Jul 2018 – Apr 2019',
    location: 'Dhaka, Bangladesh',
    points: ['Built an automation tool and monitoring dashboard that raised team productivity 60%.'],
  },
];

export const projects = [
  {
    title: 'Legal case management with AI',
    client: 'CKvens',
    description: 'Directed architecture for a RAG platform with hybrid BM25 + vector search, where every AI answer cites the exact page and passage of its source.',
    tags: ['RAG', 'Azure AI Search', 'Mistral OCR', 'Next.js'],
  },
  {
    title: 'Maritime radar intelligence',
    client: 'KAHU · Norway',
    description: 'Built the radar processing pipeline from scratch: radar server, grid mapping and object tracking, and a WebSocket-to-ROS 2 bridge.',
    tags: ['Go', 'C++', 'Rust', 'ROS 2'],
  },
  {
    title: 'Aquaculture computer vision',
    client: 'Norway',
    description: 'Go video pipeline with YOLOv11 detection that helped cut feed waste 3–5%, worth up to NOK 1.2M a year per facility.',
    tags: ['Go', 'YOLOv11', 'PyTorch', 'FastAPI'],
  },
  {
    title: 'Carbon-credit & farm platform',
    client: 'Agreen · Japan',
    description: 'Led architecture across five repos, CI/CD and AWS. Reporting cycle time down 50%, active engagement up 60%.',
    tags: ['Django', 'AWS Lambda', 'React', 'Flutter'],
  },
  {
    title: 'Peer-to-peer car rental',
    client: 'LUUP',
    description: 'Technical oversight on a ~20-service Go/gRPC backend and coordination of 3 teams to a simultaneous production launch.',
    tags: ['Go', 'gRPC', 'MongoDB', 'EKS'],
  },
  {
    title: 'Port emissions intelligence',
    client: 'Platform 13',
    description: 'Led backend architecture across 4 global ports, contributing to a 60% reduction in reported port emissions.',
    tags: ['Django', 'Azure Service Bus', 'Terraform'],
  },
];

// Products built and shipped solo.
export const sideProjects = [
  {
    title: 'SquareBrowser',
    badge: 'Open source · MIT',
    description: 'A privacy-first Android browser with digital-wellness controls and local-only data. Live on Google Play.',
    tags: ['React Native', 'Expo', 'Android'],
    url: 'https://squarebrowser.com',
  },
  {
    title: 'Logbook',
    badge: 'Desktop app',
    description: 'A desktop time tracker with a local analytics dashboard, smart auto-tagging and Obsidian integration. No account, no cloud.',
    tags: ['Python', 'Flask', 'SQLite'],
    url: '', // TODO: link
  },
  {
    title: 'Love Ledger',
    badge: 'Play Store',
    description: 'Shared household finance: multi-user ledgers, wallets, budget templates and shared shopping lists.',
    tags: ['React Native', 'Express', 'PostgreSQL'],
    url: '', // TODO: link
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Go', 'C++', 'JavaScript', 'TypeScript'] },
  { group: 'Frameworks', items: ['Django', 'DRF', 'FastAPI', 'Flask', 'React', 'Vue.js'] },
  { group: 'Cloud & infra', items: ['AWS', 'Azure', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions'] },
  { group: 'Data & messaging', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'InfluxDB', 'gRPC', 'GraphQL'] },
  { group: 'AI / ML', items: ['RAG', 'Mistral AI', 'YOLOv11', 'PyTorch', 'Azure AI Search', 'Claude Code'] },
];

export const publications = [
  {
    title: "Real-time Air Quality Monitoring System for Bangladesh's Perspective based on Internet of Things",
    venue: 'IEEE EICT 2017',
    url: 'https://cutt.ly/A3BSXxm',
  },
  {
    title: 'IoT-based Smart Anti-Theft Vehicle Tracking System for Bangladesh based on Internet of Things',
    venue: 'IEEE EICT 2017',
    url: 'https://cutt.ly/h3BSB7O',
  },
];

export const education = {
  degree: 'B.Sc. in Computer Science and Engineering',
  school: 'East West University, Dhaka',
  period: '2014 – 2018',
};

// "Buy me a tea" settings. Payment details are TODO until you share them.
export const tea = {
  pricePerCup: 50, // BDT
  presets: [1, 2, 4, 10],
  bkashLink: '', // TODO: bKash payment link
  qrImage: '', // TODO: Bangla QR image in /public, e.g. /qr.png
};
