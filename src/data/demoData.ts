import type {
  DocumentRecord,
  EventItem,
  Indicator,
  MediaAsset,
  Partner,
  Post,
  Programme,
  SiteSettings,
  TeamMember,
  Testimonial,
} from '../types/domain';

export const HERO_IMAGE = '/src/assets/images/hero_community_hub_1798717490926.jpg';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  orgName: 'Horizon Community Initiative',
  orgAbbreviation: 'HCI',
  tagline: 'Community-led programmes in digital education, sustainable livelihoods, and local resilience.',
  demoNotice:
    'Demonstration template: Horizon Community Initiative is a fictional organisation created to showcase ImpactCore by Olivier De Pro Digital Marketing Agency.',
  logoUrl: '',
  faviconUrl: '',
  primaryColor: '#102B46',
  secondaryColor: '#16856B',
  accentColor: '#F4B942',
  typographyPreset: 'editorial',
  contactEmail: 'info@horizoncommunity.example',
  contactPhone: '+254 000 000 000 (Demo)',
  physicalAddress: '14 Acacia Civic Way, Nairobi (Fictional Demo Address)',
  officeHours: 'Monday – Friday, 08:30 – 17:00 EAT',
  registrationLabel: 'DEMO-NGO-000000 (Placeholder registration ID — replace in Admin Settings)',
  calendlyUrl: '',
  socialFacebook: '',
  socialLinkedIn: '',
  socialX: '',
  socialInstagram: '',
  socialYouTube: '',
  footerSummary:
    'Built on ImpactCore, a reusable nonprofit website and administration template developed by Olivier De Pro Digital Marketing Agency. All sample records are clearly labelled fictional demonstration content.',
  seoTitle: 'Horizon Community Initiative — ImpactCore Nonprofit Template',
  seoDescription:
    'Reusable nonprofit website and administration platform developed by Olivier De Pro Digital Marketing Agency, demonstrated with Horizon Community Initiative.',
  mpesaPaybill: 'Not configured yet (enter live Paybill/Till in Admin Settings)',
  bankDetails: 'Bank transfer details are disabled in demo mode. Configure verified account details in Admin Settings.',
  paypalEmail: '',
  paymentsEnabled: false,
};

export const DEMO_PROGRAMMES: Programme[] = [
  {
    id: 'prog-education',
    slug: 'education',
    title: 'Education',
    category: 'Education',
    summary:
      'Equipping secondary students and young adults with foundational literacy, computer fluency, and practical digital livelihoods training.',
    description:
      'Our demonstration Education programme outlines how local learning hubs can deliver structured bootcamps, teacher mentoring, and shared workstation access. Modules cover literacy reinforcement, spreadsheet skills, online safety, and career readiness workshops.\n\nReplace this sample text in the administration dashboard with your organisation’s verified curriculum, partner schools, and active enrolment periods.',
    objectives:
      'Expand equitable access to community computer labs\nTrain volunteer peer mentors from participating neighbourhoods\nPublish open learning guides adapted for low-bandwidth devices',
    location: 'Sample Urban & Peri-Urban Hubs',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/programme_education_1798717491285.jpg',
    status: 'published',
    featured: true,
    order: 1,
    isDemo: true,
  },
  {
    id: 'prog-livelihoods',
    slug: 'livelihoods',
    title: 'Livelihoods',
    category: 'Livelihoods',
    summary:
      'Supporting community cooperatives, micro-enterprises, and artisan collectives with bookkeeping, product design, and market readiness.',
    description:
      'This sample programme illustrates a community-based enterprise model centered on cooperative governance, transparent record keeping, and shared market channels. Participants collaborate through peer-review circles and practical financial literacy clinics.\n\nAdministrators can customise all objectives, funding priorities, and regional chapters from the ImpactCore dashboard.',
    objectives:
      'Strengthen cooperative accounting and governance practices\nConnect local makers with ethical regional buyer networks\nOffer practical pricing and inventory management clinics',
    location: 'Sample Cooperative Centres',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/programme_livelihoods_1798717492087.jpg',
    status: 'published',
    featured: true,
    order: 2,
    isDemo: true,
  },
  {
    id: 'prog-women-empowerment',
    slug: 'women-empowerment',
    title: 'Women Empowerment',
    category: 'Empowerment',
    summary:
      'Creating safe mentorship circles, leadership fellowships, and economic resilience groups led by women residents.',
    description:
      'Designed as an example flagship initiative, Women Empowerment highlights participatory leadership, savings-circle literacy, and neighbourhood representation. Roundtables help participants draft local action plans and engage constructively with civic committees.\n\nUpdate copy, field coordinators, and photography anytime via the Administration Portal.',
    objectives:
      'Facilitate monthly peer mentorship and confidence-building cohorts\nSupport women-led cooperative governance and enterprise planning\nMaintain clear safeguarding protocols across all gatherings',
    location: 'Sample District Pavilions',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/programme_women_youth_1798717493818.jpg',
    status: 'published',
    featured: true,
    order: 3,
    isDemo: true,
  },
  {
    id: 'prog-youth-development',
    slug: 'youth-development',
    title: 'Youth Development',
    category: 'Youth',
    summary:
      'Nurturing civic participation, career mentorship, digital fluency, and peer-led community service initiatives for young people.',
    description:
      'Our Youth Development template programme illustrates how community-based organisations can connect young adults with structured mentorship, practical job-readiness clinics, and neighbourhood stewardship projects.\n\nReplace these sample modules with your active fellowship cohorts, eligibility criteria, and upcoming application windows inside the Admin Portal.',
    objectives:
      'Pair youth participants with volunteer career and civic mentors\nDeliver hands-on project planning and digital collaboration workshops\nCreate constructive youth listening forums with local leadership',
    location: 'Sample Youth Innovation Hubs',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/hero_community_hub_1798717490926.jpg',
    status: 'published',
    featured: true,
    order: 4,
    isDemo: true,
  },
  {
    id: 'prog-health',
    slug: 'health',
    title: 'Health',
    category: 'Health',
    summary:
      'Promoting preventive nutrition education, maternal wellness awareness, and accessible community health dialogue sessions.',
    description:
      'This fictional demonstration programme showcases community health outreach delivered through trained local educators and open-air family forums. Topics emphasize balanced local nutrition, clean water habits, and early referral pathways to accredited clinics.\n\nEnsure all medical guidance and partner clinic references are verified by qualified health professionals before publishing.',
    objectives:
      'Host accessible family nutrition and hygiene workshops\nDistribute plain-language community wellness guides\nRefer families responsibly to accredited local clinics',
    location: 'Sample Outreach Sites',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/programme_health_1798717493948.jpg',
    status: 'published',
    featured: false,
    order: 5,
    isDemo: true,
  },
  {
    id: 'prog-humanitarian-assistance',
    slug: 'humanitarian-assistance',
    title: 'Humanitarian Assistance',
    category: 'Humanitarian',
    summary:
      'Coordinating rapid community relief kits, dignified household support, and transparent distribution tracking during local disruptions.',
    description:
      'As a template module, Humanitarian Assistance demonstrates how organisations communicate emergency preparedness, transparent supply priorities, and community feedback channels during floods, droughts, or economic shocks.\n\nUse the Report a Concern and Safeguarding pages alongside this programme to maintain clear beneficiary protection standards.',
    objectives:
      'Maintain transparent community preparedness checklists\nCoordinate in-kind supply requests without duplicating local efforts\nProvide confidential feedback routes for affected households',
    location: 'Sample Emergency Response Zones',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '',
    status: 'published',
    featured: false,
    order: 6,
    isDemo: true,
  },
  {
    id: 'prog-climate-environmental-action',
    slug: 'climate-and-environmental-action',
    title: 'Climate and Environmental Action',
    category: 'Climate',
    summary:
      'Advancing community tree nurseries, urban agroforestry beds, soil restoration, and local climate adaptation education.',
    description:
      'This sample programme models practical neighbourhood stewardship—from rainwater harvesting demonstrations and native seedling propagation to school ecology clubs.\n\nAdapt seasonal planting calendars and partner forestry details directly through the admin content editor.',
    objectives:
      'Establish community-managed native seedling nurseries\nDemonstrate low-cost water conservation and composting\nEngage schools in practical environmental stewardship projects',
    location: 'Sample Watershed & Greenbelt Sites',
    beneficiariesLabel: 'Demo placeholder — configure verified figures in Admin',
    imageUrl: '/src/assets/images/programme_climate_1798717492811.jpg',
    status: 'published',
    featured: false,
    order: 7,
    isDemo: true,
  },
];

export const DEMO_POSTS: Post[] = [
  {
    id: 'post-demo-learning-hub',
    slug: 'launching-sample-digital-learning-curriculum',
    title: '[Demo] Designing a Low-Bandwidth Digital Learning Curriculum',
    category: 'Education',
    excerpt:
      'A fictional sample article illustrating how programme teams can document curriculum updates, lessons learned, and community workshops.',
    body: 'This demonstration news article shows how ImpactCore formats editorial updates for public transparency and low-bandwidth readability.\n\nWhen launching for a live organisation, replace this entry with verified field updates, accurately attributed photography, and consent-checked quotes. Keep paragraphs concise so readers on mobile connections can scan key updates effortlessly.\n\nKey editorial practices include dating every report clearly, linking to downloadable resources, and separating confirmed outcomes from future targets.',
    author: 'Editorial Team (Demo)',
    imageUrl: '/src/assets/images/programme_education_1798717491285.jpg',
    publishedDate: '2026-10-12',
    status: 'published',
    isDemo: true,
  },
  {
    id: 'post-demo-safeguarding',
    slug: 'why-transparent-safeguarding-builds-trust',
    title: '[Demo] Strengthening Community Safeguarding and Feedback Channels',
    category: 'Governance',
    excerpt:
      'An illustrative briefing on publishing accessible privacy policies, confidential complaint pathways, and governance records online.',
    body: 'Trust between community-based organisations, residents, and institutional partners depends on clear accountability mechanisms.\n\nImpactCore includes a dedicated Accountability page where visitors can review privacy practices, safeguarding commitments, and governance documents—and submit confidential feedback directly to authorised administrators.\n\nAll safeguarding submissions are isolated in database security rules so only verified administrators can access them.',
    author: 'Governance Desk (Demo)',
    imageUrl: '/src/assets/images/programme_women_youth_1798717493818.jpg',
    publishedDate: '2026-09-28',
    status: 'published',
    isDemo: true,
  },
  {
    id: 'post-demo-agroforestry',
    slug: 'seasonal-planning-for-community-tree-nurseries',
    title: '[Demo] Seasonal Planning for Neighbourhood Tree Nurseries',
    category: 'Climate',
    excerpt:
      'Sample field notes demonstrating how environmental teams can publish practical planting guides and volunteer schedules.',
    body: 'Community nurseries perform best when planting schedules, water access, and stewardship responsibilities are agreed before the rainy season arrives.\n\nThis placeholder story represents how teams can document workshops and link directly to volunteer sign-up forms.',
    author: 'Climate Action Team (Demo)',
    imageUrl: '/src/assets/images/programme_climate_1798717492811.jpg',
    publishedDate: '2026-08-19',
    status: 'published',
    isDemo: true,
  },
];

export const DEMO_EVENTS: EventItem[] = [
  {
    id: 'evt-demo-open-day',
    title: '[Demo] Community Hub Open Day & Programme Briefing',
    category: 'Community',
    dateLabel: 'Sample Date — TBD',
    location: 'Sample Civic Centre (Placeholder Venue)',
    description:
      'An example public briefing inviting residents, educators, and potential partners to review annual programme plans and ask questions directly.',
    registrationUrl: '',
    status: 'published',
    isDemo: true,
  },
  {
    id: 'evt-demo-skills-clinic',
    title: '[Demo] Cooperative Bookkeeping & Digital Tools Clinic',
    category: 'Workshop',
    dateLabel: 'Sample Date — TBD',
    location: 'Sample Learning Lab (Placeholder Venue)',
    description:
      'A fictional workshop template highlighting practical training sessions for local artisans and youth-led micro-enterprises.',
    registrationUrl: '',
    status: 'published',
    isDemo: true,
  },
  {
    id: 'evt-demo-tree-day',
    title: '[Demo] Neighbourhood Watershed Stewardship Morning',
    category: 'Environment',
    dateLabel: 'Sample Date — TBD',
    location: 'Sample Greenbelt Site (Placeholder Venue)',
    description:
      'An illustrative volunteer event entry demonstrating event metadata, location, and optional external registration links.',
    registrationUrl: '',
    status: 'published',
    isDemo: true,
  },
];

export const DEMO_TEAM: TeamMember[] = [
  {
    id: 'team-demo-director',
    name: 'Amara Ochieng (Fictional)',
    roleTitle: 'Executive Director — Demo Profile',
    group: 'leadership',
    bio: 'Placeholder executive leadership biography. Replace with verified staff name, experience, and public contact scope in Admin Settings.',
    order: 1,
    active: true,
    isDemo: true,
  },
  {
    id: 'team-demo-programmes',
    name: 'David Kamau (Fictional)',
    roleTitle: 'Director of Programmes — Demo Profile',
    group: 'leadership',
    bio: 'Placeholder programmes lead profile describing oversight across community education, livelihoods, and climate action initiatives.',
    order: 2,
    active: true,
    isDemo: true,
  },
  {
    id: 'team-demo-chair',
    name: 'Dr. Miriam Mensah (Fictional)',
    roleTitle: 'Board Chair — Demo Profile',
    group: 'board',
    bio: 'Placeholder governance board profile illustrating fiduciary oversight, strategic review, and safeguarding stewardship.',
    order: 3,
    active: true,
    isDemo: true,
  },
  {
    id: 'team-demo-treasurer',
    name: 'Samuel Njoroge (Fictional)',
    roleTitle: 'Board Treasurer — Demo Profile',
    group: 'board',
    bio: 'Placeholder financial governance profile overseeing transparent budgeting, independent audit readiness, and donor compliance.',
    order: 4,
    active: true,
    isDemo: true,
  },
  {
    id: 'team-demo-me',
    name: 'Laila Hassan (Fictional)',
    roleTitle: 'Monitoring & Evaluation Lead — Demo Profile',
    group: 'operations',
    bio: 'Placeholder M&E specialist coordinating ethical data collection, indicator definitions, and annual impact reporting.',
    order: 5,
    active: true,
    isDemo: true,
  },
];

export const DEMO_PARTNERS: Partner[] = [
  {
    id: 'part-demo-civic',
    name: 'Sample Civic Foundation (Fictional)',
    sector: 'Philanthropy',
    description: 'Demonstration partner slot for foundations and grant-making organisations.',
    websiteUrl: '',
    order: 1,
    isDemo: true,
  },
  {
    id: 'part-demo-tech',
    name: 'Example Learning Network (Fictional)',
    sector: 'Education',
    description: 'Demonstration partner slot for schools, universities, and training networks.',
    websiteUrl: '',
    order: 2,
    isDemo: true,
  },
  {
    id: 'part-demo-health',
    name: 'Placeholder Health Coalition (Fictional)',
    sector: 'Public Health',
    description: 'Demonstration partner slot for accredited clinics and wellness alliances.',
    websiteUrl: '',
    order: 3,
    isDemo: true,
  },
  {
    id: 'part-demo-green',
    name: 'Demo Watershed Collective (Fictional)',
    sector: 'Environment',
    description: 'Demonstration partner slot for local conservation and municipal bodies.',
    websiteUrl: '',
    order: 4,
    isDemo: true,
  },
];

export const DEMO_INDICATORS: Indicator[] = [
  {
    id: 'ind-demo-programmes',
    label: 'Active Programme Pillars',
    value: '06',
    timeframe: 'Template Baseline',
    context: 'Editable core programme modules included out of the box in ImpactCore.',
    category: 'Structure',
    order: 1,
    isDemo: true,
  },
  {
    id: 'ind-demo-learners',
    label: 'Digital Skills Learners Reached',
    value: 'TBD',
    timeframe: 'Replace with Verified Data',
    context: 'Placeholder metric — enter audited annual enrolment figures inside the Admin Dashboard.',
    category: 'Education',
    order: 2,
    isDemo: true,
  },
  {
    id: 'ind-demo-coops',
    label: 'Partner Cooperatives Supported',
    value: 'TBD',
    timeframe: 'Replace with Verified Data',
    context: 'Placeholder metric — record confirmed cooperative partnerships with supporting documentation.',
    category: 'Livelihoods',
    order: 3,
    isDemo: true,
  },
  {
    id: 'ind-demo-seedlings',
    label: 'Native Seedlings Tracked',
    value: 'TBD',
    timeframe: 'Replace with Verified Data',
    context: 'Placeholder metric — avoid publishing unverified environmental counts before field validation.',
    category: 'Climate',
    order: 4,
    isDemo: true,
  },
];

export const DEMO_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc-demo-annual',
    title: '[Demo] Annual Report Template (Outline)',
    category: 'Annual Report',
    year: '2026',
    fileFormat: 'PDF',
    summary: 'Placeholder slot for your organisation’s board-approved annual narrative and financial summary.',
    downloadUrl: '',
    visibility: 'public',
    isDemo: true,
  },
  {
    id: 'doc-demo-impact',
    title: '[Demo] Monitoring & Evaluation Framework',
    category: 'Impact Report',
    year: '2026',
    fileFormat: 'PDF',
    summary: 'Placeholder slot for baseline methodology, indicators, and ethical beneficiary reporting standards.',
    downloadUrl: '',
    visibility: 'public',
    isDemo: true,
  },
  {
    id: 'doc-demo-safeguarding',
    title: '[Demo] Safeguarding & Protection Policy',
    category: 'Governance',
    year: '2026',
    fileFormat: 'PDF',
    summary: 'Placeholder slot for published child and vulnerable adult safeguarding commitments.',
    downloadUrl: '',
    visibility: 'public',
    isDemo: true,
  },
  {
    id: 'doc-demo-privacy',
    title: '[Demo] Data Protection & Privacy Policy',
    category: 'Governance',
    year: '2026',
    fileFormat: 'PDF',
    summary: 'Placeholder slot for consent rules, data retention schedules, and supporter privacy rights.',
    downloadUrl: '',
    visibility: 'public',
    isDemo: true,
  },
  {
    id: 'doc-demo-audit',
    title: '[Demo] Audited Financial Statements Slot',
    category: 'Financial Transparency',
    year: '2025',
    fileFormat: 'PDF',
    summary: 'Placeholder slot for independently audited financial statements once approved for public release.',
    downloadUrl: '',
    visibility: 'public',
    isDemo: true,
  },
];

export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-demo-1',
    quote:
      'Sample demonstration quote showing how verified community feedback appears alongside our programmes. Replace this placeholder text with consent-approved remarks from real participants.',
    authorName: 'Community Participant (Fictional Demo)',
    roleLabel: 'Example Programme Alumni',
    organisation: 'Horizon Community Initiative Demo',
    approved: true,
    isDemo: true,
  },
  {
    id: 'test-demo-2',
    quote:
      'Sample partner endorsement placeholder. Only publish named partner testimonials after receiving explicit written permission and verifying attribution details.',
    authorName: 'Programme Partner (Fictional Demo)',
    roleLabel: 'Example Coalition Coordinator',
    organisation: 'Sample Civic Foundation (Fictional)',
    approved: true,
    isDemo: true,
  },
];

export const DEMO_MEDIA: MediaAsset[] = [
  {
    id: 'media-hero-hub',
    title: 'Community Learning Hub Gathering',
    url: HERO_IMAGE,
    altText: 'Community members and youth collaborating around a wooden table inside a sunlit learning hub',
    category: 'Hero',
  },
  {
    id: 'media-education',
    title: 'Digital Skills Workshop',
    url: '/src/assets/images/programme_education_1798717491285.jpg',
    altText: 'Young adults learning digital skills at laptops with an instructor assisting',
    category: 'Education',
  },
  {
    id: 'media-livelihoods',
    title: 'Artisan Cooperative Courtyard',
    url: '/src/assets/images/programme_livelihoods_1798717492087.jpg',
    altText: 'Local artisans and entrepreneurs reviewing crafts and accounting notebooks together',
    category: 'Livelihoods',
  },
  {
    id: 'media-climate',
    title: 'Community Tree Planting',
    url: '/src/assets/images/programme_climate_1798717492811.jpg',
    altText: 'Community volunteers planting native tree seedlings in a terraced garden',
    category: 'Climate',
  },
  {
    id: 'media-health',
    title: 'Family Nutrition Workshop',
    url: '/src/assets/images/programme_health_1798717493948.jpg',
    altText: 'Community health educators leading a nutrition session outdoors under shade trees',
    category: 'Health',
  },
  {
    id: 'media-women-youth',
    title: 'Women and Youth Mentorship Circle',
    url: '/src/assets/images/programme_women_youth_1798717493818.jpg',
    altText: 'Women and youth leaders in a circular mentorship roundtable inside a sunlit pavilion',
    category: 'Empowerment',
  },
];
