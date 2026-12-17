export const site = {
  name: 'Mohammed Shaiz',
  firstName: 'Mohammed',
  lastName: 'Shaiz',
  title: 'Digital Marketer',
  location: 'Alappuzha, Kerala',
  heroPill: 'Travel and Tourism graduate, Alappuzha',
  heroIntro: "Hi, I'm",
  heroDescription:
    'I promote services, engage audiences and bring in enquiries through Meta ads, social media and websites.',
  heroCta: 'See what I do',
  aboutEyebrow: 'About me',
  aboutHeading: 'Travel knowledge meets ',
  aboutHeadingAccent: 'digital marketing.',
  aboutText:
    "I'm a Travel and Tourism graduate skilled in Meta advertising, social media management and web development. I'm looking for a role in digital, social media or travel marketing.",
  education: [
    {
      title: "Bachelor's in Travel and Tourism",
      detail: 'Mar Gregorios College, Punnapra (University of Kerala)',
    },
    {
      title: 'SSLC',
      detail: 'St Alosious School, Punnapra',
    },
    {
      title: 'Malayalam and English',
      detail: 'Languages',
    },
  ],
  servicesEyebrow: 'Services',
  servicesHeading: 'What I do',
  servicesSub: 'From the ad to the website it leads to.',
  services: [
    {
      title: 'Meta Ads',
      description:
        'Campaigns, audience targeting, budgeting, ad creatives and performance tracking.',
    },
    {
      title: 'Social Media',
      description: 'Content planning, scheduling, page management and engagement.',
    },
    {
      title: 'Web Development',
      description: 'Website creation, responsive design and maintenance.',
    },
    {
      title: 'Travel and Tourism',
      description: 'Travel services and destination promotion.',
    },
  ],
  quote:
    'I combine travel industry knowledge with digital marketing to promote services and generate enquiries.',
  strengths: 'Strengths: communication, teamwork, time management and creativity',
  campaignHeading: 'How I run a ',
  campaignHeadingAccent: 'campaign.',
  steps: [
    { number: '1', title: 'Target', description: 'Choose the audience and budget.' },
    { number: '2', title: 'Create', description: 'Plan content and ad creatives.' },
    { number: '3', title: 'Publish', description: 'Schedule, launch and engage.' },
    { number: '4', title: 'Track', description: 'Check performance and adjust.' },
  ],
  sampleAdEyebrow: '',
  sampleAdHeading: 'Try a sample ',
  sampleAdHeadingAccent: 'ad.',
  sampleAdSub:
    "Pick a place and an audience to see how I'd change the message. This is an illustration, not a past campaign.",
  sampleAdLabel: 'Sample sponsored post',
  sampleAdCta: 'Send enquiry',
  destinations: ['Alappuzha', 'Munnar', 'Wayanad'] as const,
  audiences: ['Families', 'Couples', 'Friends'] as const,
  destinationDetails: {
    Alappuzha: 'backwaters and houseboats',
    Munnar: 'tea gardens and misty hills',
    Wayanad: 'forests and waterfalls',
  } as Record<string, string>,
  audienceCopy: {
    Families: ['A family break in', 'Easy days for every age among the'],
    Couples: ['A quiet escape to', 'Slow down, just the two of you, among the'],
    Friends: ['Round up the gang for', 'Make new stories together among the'],
  } as Record<string, [string, string]>,
  faqEyebrow: 'FAQ',
  faqHeading: 'Got questions?',
  faqSub: 'Quick answers.',
  faqs: [
    {
      question: 'What roles are you looking for?',
      answer: 'Digital marketing, social media marketing or travel marketing.',
    },
    {
      question: 'Can you handle both ads and the website?',
      answer: 'Yes. I work on Meta ads, social media pages and websites.',
    },
    {
      question: 'Where are you based?',
      answer: 'Alappuzha, Kerala.',
    },
  ],
  footerText: '© 2026 Mohammed Shaiz',
  backToTop: 'Back to top',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Sample ad', href: '#lab' },
    { label: 'Skills', href: '#skills' },
    { label: 'FAQ', href: '#faq' },
  ],
  marquee: ['Meta Ads', 'Social Media', 'Web Development', 'Travel Marketing'],
} as const;
