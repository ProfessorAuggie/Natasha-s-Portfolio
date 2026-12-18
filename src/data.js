import profileImageAsset from '../assets/images/profile.jpeg';
const profileImage = typeof profileImageAsset === 'string' ? profileImageAsset : profileImageAsset.src;
import doodleImageAsset from '../assets/images/doodle.jpeg';
const doodleImage = typeof doodleImageAsset === 'string' ? doodleImageAsset : doodleImageAsset.src;
import nykaaCampaignImageAsset from '../assets/images/nykaa-make-your-own-divine-campaign-visual.jpeg';
const nykaaCampaignImage = typeof nykaaCampaignImageAsset === 'string' ? nykaaCampaignImageAsset : nykaaCampaignImageAsset.src;
import orvanaLogoImageAsset from '../assets/images/orvana-logo.jpeg';
const orvanaLogoImage = typeof orvanaLogoImageAsset === 'string' ? orvanaLogoImageAsset : orvanaLogoImageAsset.src;
import orvanaImageOneAsset from '../assets/images/orvana-1.jpeg';
const orvanaImageOne = typeof orvanaImageOneAsset === 'string' ? orvanaImageOneAsset : orvanaImageOneAsset.src;
import orvanaImageTwoAsset from '../assets/images/orvana-2.jpeg';
const orvanaImageTwo = typeof orvanaImageTwoAsset === 'string' ? orvanaImageTwoAsset : orvanaImageTwoAsset.src;
import orvanaImageThreeAsset from '../assets/images/orvana-3.jpeg';
const orvanaImageThree = typeof orvanaImageThreeAsset === 'string' ? orvanaImageThreeAsset : orvanaImageThreeAsset.src;
import orvanaImageFourAsset from '../assets/images/orvana-4.jpeg';
const orvanaImageFour = typeof orvanaImageFourAsset === 'string' ? orvanaImageFourAsset : orvanaImageFourAsset.src;
import orvanaImageFiveAsset from '../assets/images/orvana-5.jpeg';
const orvanaImageFive = typeof orvanaImageFiveAsset === 'string' ? orvanaImageFiveAsset : orvanaImageFiveAsset.src;
const nykaaPitchDeckUrl = 'https://raw.githubusercontent.com/ProfessorAuggie/Natasha-s-Portfolio/main/assets/docs/nykaa-pitch-deck.pptx';

export { profileImage, doodleImage, nykaaPitchDeckUrl };

export const rotatingTaglines = [
  'Simplifying technical content creatively',
  'Planning social media strategies',
];

export const strengths = [
  {
    title: 'Skills',
    items: [
      'Content Creation',
      'Go-To-Market Strategy',
      'Social Media Planning',
      'AI-Led Content Strategy',
      'Copywriting',
      'Reddit Marketing',
      'Market Research',
      'B2B Copywriting',
      'Brand Positioning',
      'Marketing Automation (HubSpot, Webflow)',
    ],
  },
  {
    title: 'Analytics & Tools',
    items: ['Canva', 'CapCut', 'Adobe Express', 'VN Editor', 'HubSpot CRM', 'Notion'],
  },
  {
    title: 'Creative Direction',
    items: ['Campaign Concepting', 'Brand Alignment', 'Aesthetic Curation', 'Social Content Mapping', 'Community Engagement'],
    accent: true,
  },
];

export const experience = [
  {
    year: '2026',
    timeline: 'Mar 2026 - Present',
    role: 'Marketing Executive',
    company: 'Ziply AI',
    duration: 'Present',
    color: 'rose',
    body: 'Managed content and digital marketing initiatives across 2–3 B2B clients, including Ziply AI, Traction Layer AI, and Grafiti, working across AI, technology, and SaaS.',
    contributions: [
      {
        title: 'LinkedIn Growth & Brand Presence',
        detail: "Managed LinkedIn content strategy and brand presence for multiple clients. Grew Ziply AI's LinkedIn following from approximately 200 to 1,000+ through consistent content planning and audience engagement.",
      },
      {
        title: 'AI Brand Visibility',
        detail: 'Developed content strategies for Traction Layer AI that helped strengthen its visibility across AI-powered platforms, contributing to mentions and coverage across AI-focused news and discovery platforms.',
      },
      {
        title: 'Reddit Marketing & Community Building',
        detail: "Developed and executed Grafiti's Reddit presence-building strategy, focusing on organic community engagement, account credibility, and non-promotional discussions. Generated 216K views and 415+ comments on a community discussion, alongside building account karma and engagement.",
      },
      {
        title: 'Content Creation & Design',
        detail: 'Created LinkedIn newsletters, website blogs, eBooks, pitch decks, infographics, social media creatives, and other marketing collateral.',
      },
      {
        title: 'Founder-Led Marketing',
        detail: 'Worked on building founder-led LinkedIn presence through thought leadership content, industry insights, and strategic content positioning.',
      },
      {
        title: 'Demand Generation & Automation',
        detail: 'Managed automated outreach campaigns using Smartlead and worked with n8n workflows to streamline lead generation and marketing processes.',
      },
      {
        title: 'Content & Creative Strategy',
        detail: 'Translated complex AI and technology offerings into accessible, engaging content tailored to B2B audiences.',
      },
    ],
  },
  {
    year: '2026',
    timeline: 'Feb 2026 - Present',
    role: 'Freelance Marketer',
    company: 'Freelance',
    duration: 'Present',
    color: 'cobalt',
    body: 'Working independently on client projects, managing digital storefronts and social media strategies for growing brands.',
    projects: [
      {
        name: 'Orvana (US Startup)',
        detail: "Because B2B tech wasn't enough, I have been working for a US-based slow fashion store. I went from AI jargon to writing heart-tugging, emotional copy that makes you want to buy sustainable clothes. I managed their Shopify, ran the socials, forced the founder to make UGC reels, and casually became a volunteer creative director and photoshoot assistant because apparently, I can't sit still.",
        link: 'https://orvanacollection.com/',
        instagram: 'https://www.instagram.com/orvanacollection/',
        gallery: [orvanaImageOne, orvanaImageTwo, orvanaImageThree, orvanaImageFour, orvanaImageFive],
      },
    ],
  },
  {
    year: '2025',
    timeline: 'Mar 2025 - Jun 2025',
    role: 'Management Trainee',
    company: 'InterviewVector',
    duration: '4 mos',
    color: 'fuchsia',
    body: 'The title was Management Trainee, but the reality was doing all the gloriously boring stuff that keeps a company running. I lived in market research, propped up email marketing campaigns, and kept clients engaged and happy.',
  },
  {
    year: '2025',
    timeline: 'Aug 2023 - Jun 2025',
    role: 'Finance Coordinator',
    company: 'C SQUARE CLUB',
    duration: '1 yr 11 mos',
    color: 'indigo',
    body: "I'm not sure if this counts as experience, but for me, it was an amazing one. I ran student events, organized workshops, kept the community engaged, and dabbled in just enough budgeting to make sure we didn't bankrupt the club.",
  },
  {
    year: '2024',
    timeline: 'Jan 2024 - Mar 2025',
    role: 'Event Organizer',
    company: 'Coding Ninjas',
    duration: '1 yr 3 mos',
    color: 'emerald',
    body: 'Organized remote student events and workshops, managing schedules, speakers, and community engagement.',
  },
  {
    year: '2024',
    timeline: 'Jun 2024 - Aug 2024',
    role: 'Finance Intern',
    company: 'National Fertilizers Limited',
    duration: '3 mos',
    color: 'yellow',
    body: 'Supported financial analysis and reporting tasks on-site in Noida.',
  },
  {
    year: '2022',
    timeline: 'May 2022 - Jul 2022',
    role: 'Human Resources Intern',
    company: 'National Fertilizers Limited',
    duration: '3 mos',
    color: 'slate',
    body: 'Worked on HR tasks and strategic human resource planning on-site in Noida.',
  },
];

export const projects = [
  {
    category: 'Concept Campaign',
    title: 'Make Your Own Divine',
    description: 'A conceptual inclusive beauty campaign positioning makeup as choice. Built from Gen Z trend research, social listening, and competitor analysis.',
    image: nykaaCampaignImage,
    tags: ['Campaign Strategy', 'Market Research', 'Notion & Canva'],
    cta: 'View Pitch Deck',
    href: 'https://github.com/ProfessorAuggie/Natasha-s-Portfolio/blob/main/assets/docs/nykaa-pitch-deck.pptx',
  },
  {
    category: 'Brand Commerce',
    title: 'Orvana Collection',
    description: "Because B2B tech wasn't enough, I have been working for a US-based slow fashion store. I went from AI jargon to writing heart-tugging, emotional copy that makes you want to buy sustainable clothes. I managed their Shopify, ran the socials, forced the founder to make UGC reels, and casually became a volunteer creative director and photoshoot assistant because apparently, I can't sit still.",
    image: orvanaLogoImage,
    tags: ['Shopify', 'Content Strategy', 'Instagram Marketing'],
    cta: 'Visit Live Site',
    href: 'https://orvanacollection.com/',
    secondaryHref: 'https://www.instagram.com/orvanacollection/',
  },
];

export const creativeSamples = [
  { title: 'Make Your Own Divine', category: 'Concept campaign', image: nykaaCampaignImage },
  ...[orvanaImageOne, orvanaImageTwo, orvanaImageThree, orvanaImageFour, orvanaImageFive].map((image, index) => ({ title: 'Orvana Collection — visual ' + (index + 1), category: 'Fashion project', image })),
];
