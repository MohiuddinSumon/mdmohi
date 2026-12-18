// All personal content for the site lives here.
// Edit this file to change what the site says. Values marked TODO are placeholders.

export const profile = {
  siteName: 'MD Mohi',
  name: 'Md. Mohiuddin Ahmed',
  shortName: 'Mohi',
  role: 'Senior Software Engineer',
  location: 'Dhaka, Bangladesh',
  tagline: 'I build backend systems, cloud platforms and AI-powered products.',
  summary:
    'Senior Software Engineer with 6+ years of experience building scalable backend systems, cloud architectures and AI-powered applications. I mostly work in Python, Go and AWS, with teams in Norway, Japan, Canada, the USA and Bangladesh.',
  avatar: '', // TODO: put a photo in /public (e.g. /me.jpg) and set its path here
  links: {
    github: 'https://github.com/MohiuddinSumon',
    linkedin: 'https://www.linkedin.com/in/mohiuddin0sumon',
    email: '', // TODO: the address you want shown publicly
    youtube: '', // TODO: channel URL when you start posting
  },
  stats: [
    { value: '6+', label: 'Years building software' },
    { value: '5', label: 'Countries of clients' },
    { value: '2', label: 'IEEE publications' },
  ],
};

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Brain Station 23 PLC',
    period: 'Oct 2021 – Present',
    location: 'Dhaka, Bangladesh',
    points: [
      'Lead backend work on international client products in aquaculture, maritime, climate and travel.',
      'Design event-driven microservices and serverless systems on AWS and Azure.',
      'Mentor engineers and bring in code review, testing and CI/CD practices.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Nascenia',
    period: 'Dec 2019 – Aug 2021',
    location: 'Dhaka, Bangladesh',
    points: [
      'Built a PWA e-commerce aggregator on Saleor used by 9,000+ agents nationwide.',
      'Integrated the GMO payment gateway for a Japanese e-commerce client, lifting sales 65%.',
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
    title: 'Aquaculture computer vision',
    client: 'Sensa · Norway',
    description: 'Real-time YOLOv11 pipeline in Go for fish health and behaviour monitoring, on event-driven AWS services.',
    tags: ['Go', 'YOLOv11', 'AWS Lambda', 'SQS'],
  },
  {
    title: 'Maritime radar intelligence',
    client: 'KAHU · Norway',
    description: 'Ingestion services for continuous streams from distributed radar hardware, with time-series spatial data under 100 ms p99.',
    tags: ['Go', 'PostgreSQL', 'Time-series'],
  },
  {
    title: 'Carbon tracking platform',
    client: 'agreen · Japan',
    description: 'Owned the backend from architecture to production: FastAPI services and data aggregation pipelines on AWS.',
    tags: ['Python', 'FastAPI', 'AWS'],
  },
  {
    title: 'Shared trips & ticketing',
    client: 'Sharebus · Scandinavia',
    description: 'Serverless backend for shared trips and tickets across Norway, Sweden and Denmark. Shipped the MVP in 6 months.',
    tags: ['AppSync', 'DynamoDB', 'Cognito'],
  },
  {
    title: 'Port emissions platform',
    client: 'Platform 13',
    description: 'Led design and build of a platform deployed in Singapore, Fujairah, Gibraltar and Santos that cut port emissions 60%.',
    tags: ['Django', 'Vue.js', 'Azure Service Bus'],
  },
  {
    title: 'IoT keyless locks',
    client: 'Hospitality',
    description: 'Phone-based room unlocking at booked times with Salto IoT locks, payments and notifications.',
    tags: ['Django', 'Celery', 'Terraform', 'Stripe'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Go', 'TypeScript', 'SQL', 'Bash'] },
  { group: 'Frameworks', items: ['Django', 'DRF', 'FastAPI', 'GraphQL', 'Svelte', 'Vue.js'] },
  { group: 'Cloud & infra', items: ['AWS', 'Azure', 'Docker', 'Terraform', 'GitHub Actions'] },
  { group: 'Data', items: ['PostgreSQL', 'DynamoDB', 'Redis', 'MySQL'] },
  { group: 'AI / ML', items: ['Computer vision', 'YOLOv11', 'Real-time inference', 'GenAI'] },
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
