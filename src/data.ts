import profileImageAsset from "../assets/images/profile.jpeg";
const profileImage =
  typeof profileImageAsset === "string"
    ? profileImageAsset
    : profileImageAsset.src;
import doodleImageAsset from "../assets/images/doodle.jpeg";
const doodleImage =
  typeof doodleImageAsset === "string"
    ? doodleImageAsset
    : doodleImageAsset.src;
import nykaaCampaignImageAsset from "../assets/images/nykaa-make-your-own-divine-campaign-visual.jpeg";
const nykaaCampaignImage =
  typeof nykaaCampaignImageAsset === "string"
    ? nykaaCampaignImageAsset
    : nykaaCampaignImageAsset.src;
import orvanaLogoImageAsset from "../assets/images/orvana-logo.jpeg";
const orvanaLogoImage =
  typeof orvanaLogoImageAsset === "string"
    ? orvanaLogoImageAsset
    : orvanaLogoImageAsset.src;
import orvanaImageOneAsset from "../assets/images/orvana-1.jpeg";
const orvanaImageOne =
  typeof orvanaImageOneAsset === "string"
    ? orvanaImageOneAsset
    : orvanaImageOneAsset.src;
import orvanaImageTwoAsset from "../assets/images/orvana-2.jpeg";
const orvanaImageTwo =
  typeof orvanaImageTwoAsset === "string"
    ? orvanaImageTwoAsset
    : orvanaImageTwoAsset.src;
import orvanaImageThreeAsset from "../assets/images/orvana-3.jpeg";
const orvanaImageThree =
  typeof orvanaImageThreeAsset === "string"
    ? orvanaImageThreeAsset
    : orvanaImageThreeAsset.src;
import orvanaImageFourAsset from "../assets/images/orvana-4.jpeg";
const orvanaImageFour =
  typeof orvanaImageFourAsset === "string"
    ? orvanaImageFourAsset
    : orvanaImageFourAsset.src;
import orvanaImageFiveAsset from "../assets/images/orvana-5.jpeg";
const orvanaImageFive =
  typeof orvanaImageFiveAsset === "string"
    ? orvanaImageFiveAsset
    : orvanaImageFiveAsset.src;
const nykaaPitchDeckUrl = "/nykaa-pitch-deck.pptx";

export { profileImage, doodleImage, nykaaPitchDeckUrl };

export const strengths = [
  {
    title: "Skills",
    items: [
      "Content Creation",
      "Go-To-Market Strategy",
      "Social Media Planning",
      "AI-Led Content Strategy",
      "Copywriting",
      "Reddit Marketing",
      "Market Research",
      "B2B Copywriting",
      "Brand Positioning",
      "Marketing Automation (HubSpot, Webflow)",
    ],
  },
  {
    title: "Analytics & Tools",
    items: [
      "Canva",
      "CapCut",
      "Adobe Express",
      "VN Editor",
      "HubSpot CRM",
      "Notion",
    ],
  },
  {
    title: "Creative Direction",
    items: [
      "Campaign Concepting",
      "Brand Alignment",
      "Aesthetic Curation",
      "Social Content Mapping",
      "Community Engagement",
    ],
    accent: true,
  },
];

export const experience = [
  {
    timeline: "Mar 2026 - Present",
    role: "Marketing Executive",
    company: "Ziply AI",
    body: "Managed content and digital marketing initiatives across 2–3 B2B clients, including Ziply AI, Traction Layer AI, and Grafiti, working across AI, technology, and SaaS.",
    contributions: [
      {
        title: "LinkedIn Growth & Brand Presence",
        detail:
          "Managed LinkedIn content strategy and brand presence for multiple clients. Grew Ziply AI's LinkedIn following from approximately 200 to 1,000+ through consistent content planning and audience engagement.",
      },
      {
        title: "AI Brand Visibility",
        detail:
          "Developed content strategies for Traction Layer AI that helped strengthen its visibility across AI-powered platforms, contributing to mentions and coverage across AI-focused news and discovery platforms.",
      },
      {
        title: "Reddit Marketing & Community Building",
        detail:
          "Developed and executed Grafiti's Reddit presence-building strategy, focusing on organic community engagement, account credibility, and non-promotional discussions. Generated 216K views and 415+ comments on a community discussion, alongside building account karma and engagement.",
      },
      {
        title: "Content Creation & Design",
        detail:
          "Created LinkedIn newsletters, website blogs, eBooks, pitch decks, infographics, social media creatives, and other marketing collateral.",
      },
      {
        title: "Founder-Led Marketing",
        detail:
          "Worked on building founder-led LinkedIn presence through thought leadership content, industry insights, and strategic content positioning.",
      },
      {
        title: "Demand Generation & Automation",
        detail:
          "Managed automated outreach campaigns using Smartlead and worked with n8n workflows to streamline lead generation and marketing processes.",
      },
      {
        title: "Content & Creative Strategy",
        detail:
          "Translated complex AI and technology offerings into accessible, engaging content tailored to B2B audiences.",
      },
    ],
  },
  {
    timeline: "Jan 2026 - Present",
    role: "Freelance Marketing & Content Strategist",
    company: "Orvana Collection",
    body: "Working independently on client projects, managing digital storefronts and social media strategies for growing brands.",
    projects: [
      {
        name: "Orvana (US Startup)",
        detail:
          "Marketing support for a US-based slow fashion store, spanning Shopify management, social media, founder-led UGC, creative direction and photoshoot assistance.",
        link: "https://orvanacollection.com/",
        instagram: "https://www.instagram.com/orvanacollection/",
        gallery: [
          orvanaImageOne,
          orvanaImageTwo,
          orvanaImageThree,
          orvanaImageFour,
          orvanaImageFive,
        ],
      },
    ],
  },
  {
    timeline: "Jul 2025 - Oct 2025",
    role: "Growth Associate Trainee",
    company: "Movers Technologies LLP",
    body: "I built B2B prospect lists, wrote personalised email sequences in HubSpot and Lemlist, and tracked replies and conversions.",
  },
  {
    timeline: "Mar 2025 - May 2025",
    role: "Management Trainee",
    company: "InterviewVector",
    body: "I researched markets, supported email campaigns and kept in touch with clients.",
  },
  {
    timeline: "Aug 2023 - Jun 2025",
    role: "Finance Coordinator & Outreach Head",
    company: "C SQUARE CLUB",
    body: "I coordinated budgets for student events and workshops and kept club members involved.",
  },
  {
    timeline: "Dec 2023 - Sep 2024",
    role: "Student Chapter Secretary",
    company: "Coding Ninjas",
    body: "Organized remote student events and workshops, managing schedules, speakers, and community engagement.",
  },
  {
    timeline: "Jun 2024 - Aug 2024",
    role: "Finance Intern",
    company: "National Fertilizers Limited",
    body: "Supported financial analysis and reporting tasks on-site in Noida.",
  },
  {
    timeline: "May 2022 - Jul 2022",
    role: "Human Resources Intern",
    company: "National Fertilizers Limited",
    body: "Worked on HR tasks and strategic human resource planning on-site in Noida.",
  },
];

export const projects = [
  {
    category: "Concept Campaign",
    title: "Make Your Own Divine",
    description:
      "A conceptual inclusive beauty campaign positioning makeup as choice. Built from Gen Z trend research, social listening, and competitor analysis.",
    image: nykaaCampaignImage,
    tags: ["Campaign Strategy", "Market Research", "Notion & Canva"],
    href: nykaaPitchDeckUrl,
  },
  {
    category: "Brand Commerce",
    title: "Orvana Collection",
    description:
      "I managed the Shopify storefront and social channels for a US slow fashion brand, working with the founder on short videos, copy and photoshoots.",
    image: orvanaLogoImage,
    tags: ["Shopify", "Content Strategy", "Instagram Marketing"],
    cta: "Visit Live Site",
    href: "https://orvanacollection.com/",
    secondaryHref: "https://www.instagram.com/orvanacollection/",
  },
];

export const creativeSamples = [
  {
    title: "Make Your Own Divine",
    category: "Concept campaign",
    image: nykaaCampaignImage,
  },
  ...[
    orvanaImageOne,
    orvanaImageTwo,
    orvanaImageThree,
    orvanaImageFour,
    orvanaImageFive,
  ].map((image, index) => ({
    title: [
      "Denim styling post",
      "Sample sale announcement",
      "Collection moodboard",
      "Embroidered denim campaign",
      "Sample sale creative",
    ][index],
    category: "Fashion project",
    image,
  })),
];
