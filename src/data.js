import profileImage from '../assets/images/profile.jpeg';
import nykaaCampaignImage from '../assets/images/nykaa-make-your-own-divine-campaign-visual.png';
import orvanaLogoImage from '../assets/images/orvana-logo.jpeg';
import orvanaImageOne from '../assets/images/orvana-1.jpeg';
import orvanaImageTwo from '../assets/images/orvana-2.jpeg';
import orvanaImageThree from '../assets/images/orvana-3.jpeg';
import orvanaImageFour from '../assets/images/orvana-4.png';
import orvanaImageFive from '../assets/images/orvana-5.png';

export { profileImage };

export const rotatingTaglines = [
  'Simplifying technical content creatively',
  'Editing videos that engage audiences',
  'Planning social media strategies',
];

export const strengths = [
  {
    title: 'Skills',
    items: [
      'Content Creation',
      'Go-To-Market Strategy',
      'Social Media Planning',
      'UGC & Video Content',
      'AI-Led Content Strategy',
      'Copywriting',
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
    duration: '4 mos',
    color: 'rose',
    body: 'Building brand presence through content, social media, and data-driven strategies.',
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
        detail: 'Managing the Shopify storefront and executing Instagram strategy through visuals, scheduling, and caption systems.',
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
    body: 'Performed market research, supported campaign execution, and engaged clients to refine negotiation tactics.',
  },
  {
    year: '2025',
    timeline: 'Aug 2023 - Jun 2025',
    role: 'Finance Coordinator',
    company: 'C SQUARE CLUB',
    duration: '1 yr 11 mos',
    color: 'indigo',
    body: 'Coordinated finance and outreach responsibilities for the Mohali chapter with on-site event support.',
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
    category: 'Campaign Strategy',
    title: 'Make Your Own Divine',
    description: 'An inclusive beauty campaign positioning makeup as choice. Built from Gen Z trend research, social listening, and competitor analysis.',
    image: nykaaCampaignImage,
    tags: ['Campaign Strategy', 'Market Research', 'Notion & Canva'],
    cta: 'View Pitch Deck',
    href: 'https://github.com/ProfessorAuggie/Natasha-s-Portfolio/blob/main/assets/docs/nykaa-pitch-deck.pptx',
  },
  {
    category: 'Brand Commerce',
    title: 'Orvana Collection',
    description: 'Managed a Shopify storefront and Instagram content strategy for a US-based e-commerce startup.',
    image: orvanaLogoImage,
    tags: ['Shopify', 'Content Strategy', 'Instagram Marketing'],
    cta: 'Visit Live Site',
    href: 'https://orvanacollection.com/',
    secondaryHref: 'https://www.instagram.com/orvanacollection/',
  },
];

export const gallery = [
  profileImage,
  orvanaImageOne,
  orvanaImageTwo,
  orvanaImageThree,
  orvanaImageFour,
  orvanaImageFive,
];
