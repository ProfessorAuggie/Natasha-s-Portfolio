import type { CreativeSample } from "./types/portfolio";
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
    title: "Content & strategy",
    items: [
      "Audience and competitor research",
      "Brand positioning and launches",
      "Founder-led LinkedIn content",
      "B2B copywriting and SEO",
      "Reddit community engagement",
    ],
  },
  {
    title: "Creative production",
    items: [
      "Campaign concepts and briefs",
      "Instagram calendars and captions",
      "Product shoots and art direction",
      "Canva and Adobe Express",
      "CapCut and VN video editing",
    ],
  },
  {
    title: "Growth & analytics",
    items: [
      "Email campaigns and segmentation",
      "HubSpot, Salesforce and Zoho",
      "Smartlead, Lemlist and n8n",
      "Google Analytics and Excel",
      "Shopify and Webflow",
    ],
  },
];

export const experience = [
  {
    timeline: "March 2026 – December 2026",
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
    timeline: "2026 · Completed project",
    role: "Freelance Marketing & Content Strategist",
    company: "Orvana Collection",
    body: "I worked independently with Orvana’s founder on the Shopify storefront and Instagram strategy.",
    projects: [
      {
        name: "Orvana (US Startup)",
        detail:
          "I wrote product copy, helped direct photoshoots and developed short videos with the founder.",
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

export const creativeSamples: CreativeSample[] = [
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

export const examples = [
  {
    channel: "LinkedIn",
    aim: "Give a founder a story that starts with a familiar frustration.",
    headline:
      "The meeting ended at 10. Why did the follow-up take until lunch?",
    copy: "Three pages of notes. Two people who remember the decision differently. And one very quiet group chat.\n\nHere’s a small experiment for your next meeting. Ask your AI assistant for three lines: what changed, who owns it, and when it’s due. Read those lines back before anyone leaves.\n\nWhich line would your team struggle to fill in?",
  },
  {
    channel: "Email",
    aim: "Show a new user one thing to try in their first meeting.",
    headline: "Subject: Turn your last meeting into a three-line plan",
    copy: "Open yesterday’s transcript and ask your assistant to list each decision, its owner and the deadline.\n\nSee a blank? That’s the first question to ask your team. Once everyone agrees, share the plan in the project thread.\n\nTry it on your last transcript.",
  },
  {
    channel: "Reddit",
    aim: "Learn how teams handle handoffs without pitching a product.",
    headline:
      "How do you make sure someone actually owns the next step after a call?",
    copy: "I’m curious about the gap between “we agreed on this” and “I’m doing this by Friday.”\n\nDoes your team assign tasks live, send a recap afterwards, or use something else? What’s the smallest change that’s actually stuck?",
  },
];

export const projectSlides = [
  {
    title: "The Core Thesis",
    body: "An inclusive strategy that positions beauty as a choice, supported by Gen Z research and a flexible content roadmap.",
    metric: "Targeting 18-24 Demographics",
  },
  {
    title: "The mirror scene",
    body: "The hero film opens with a woman looking in the mirror. She gets to decide how much makeup feels right today.",
    metric: "Hero film concept",
  },
  {
    title: "Two looks, one idea",
    body: "The campaign visual pairs a minimal look with bold colour. The social challenge invites people to share their own interpretation.",
    metric: "#HowIDefineDivine",
  },
];

export const caseStudies = [
  {
    slug: "nykaa",
    title: "Make Your Own Divine",
    brand: "Nykaa",
    category: "Concept campaign",
    context:
      "An inclusive beauty campaign concept positioning makeup as a personal choice.",
    approach: [
      "I used social listening and Gen Z trend research to explore how people talk about beauty standards.",
      "I reviewed competitor campaigns and built the idea around the freedom to choose a look.",
      "I proposed a mirror scene, paired minimal and bold looks, and invited creators to share their own versions with #HowIDefineDivine.",
    ],
    outcome:
      "Campaign proposal and pitch deck; not a live campaign or measured result.",
  },
  {
    slug: "orvana",
    title: "Taking a fashion collection from Instagram to Shopify",
    brand: "Orvana Collection",
    category: "Freelance fashion marketing",
    context:
      "In 2026, I completed a freelance project for a US slow fashion store, connecting its Instagram storytelling with the Shopify shopping experience.",
    approach: [
      "I managed product content on Shopify and wrote copy for the collection.",
      "I scheduled Instagram posts, wrote captions and worked with the founder on short videos.",
      "I prepared product shoot briefs and helped direct photography so the store and social feed felt consistent.",
    ],
    outcome:
      "I created a content calendar and brand guidelines to keep the Shopify store, product photography and Instagram posts consistent.",
  },
  {
    slug: "grafiti",
    title: "How one Reddit discussion drew 415+ comments",
    brand: "Grafiti",
    category: "Community marketing",
    context:
      "At Ziply AI, I worked on Grafiti’s organic Reddit presence. My challenge was to earn a place in existing tech communities where a product pitch could shut down the conversation.",
    approach: [
      "I joined existing threads and contributed to the discussion to build credibility for the account.",
      "I opened a discussion that people could answer from their own experience without needing to know Grafiti.",
    ],
    outcome:
      "The discussion received a reported 216K views and 415+ comments. Both figures refer to that single thread.",
  },
  {
    slug: "ziply",
    title: "Growing Ziply AI’s LinkedIn audience",
    brand: "Ziply AI",
    category: "B2B content",
    context:
      "I worked at Ziply AI from March to December 2026, planning content for business audiences who needed a clear explanation of AI products.",
    approach: [
      "I planned a consistent LinkedIn calendar around questions business readers had about AI.",
      "I worked on founder posts that connected industry developments to practical business decisions.",
      "I wrote newsletters and blog posts for readers who wanted a deeper explanation. I tracked reach, engagement and clicks to inform content planning.",
    ],
    outcome:
      "Reported LinkedIn audience growth from approximately 200 to 1,000+ followers.",
  },
  {
    slug: "traction-layer",
    title: "Visibility in AI discovery",
    brand: "Traction Layer AI",
    category: "AI visibility",
    context:
      "Content strategy supporting visibility across AI-powered discovery platforms.",
    approach: [
      "Planned content around how readers discover brands through AI tools",
      "Explained technical features in language suited to business readers",
    ],
    outcome:
      "Reported mentions and coverage across AI-focused discovery platforms.",
  },
] as const;

export const profile = {
  name: "Natasha Pandey",
  role: "Content & Brand Marketer",
  location: "New Delhi, India",
  zone: "Asia/Kolkata",
  email: "natashapandey2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/natasha-pandey",
  resume: "/natasha-pandey-resume.pdf",
  site: "https://natasha-portfolio.vercel.app",
  system: "CONTENT.OS",
  tagline: "Powered by Strategy. Engineered for Impact.",
  headline: ["I Don't Just Create Content.", "I Engineer Attention."],
  intro:
    "Content marketing powered by strategy, creativity, research, and artificial intelligence.",
  bio: [
    "I write for founders, build communities and plan social campaigns. At Ziply AI, I translated technical ideas into LinkedIn posts, newsletters and blogs for business readers.",
    "For Orvana, the story was in the clothes. I worked with the founder on product shoots, captions and short videos, then carried that voice through to Shopify.",
  ],
  philosophy:
    "I start with the question someone would ask a colleague. That question usually makes a better opening line than a list of features.",
  education: [
    "MBA in Marketing · Chandigarh University, 2025",
    "BBA · New Delhi Institute of Management, 2023",
  ],
  invitation:
    "I’m looking for content, brand and digital marketing roles. Tell me who you want to reach and what your team is building.",
  exercise:
    "The brief is to introduce an AI meeting assistant to busy teams. Compare the opening line, tone and next step across three channels.",
  measurement:
    "Grafiti figures refer to one Reddit thread. Ziply AI began at roughly 200 LinkedIn followers.",
  availability: "Open to work",
  reel: "/orvana.mp4",
  description:
    "Natasha Pandey’s marketing portfolio. Explore B2B content, organic Reddit engagement, AI discovery, fashion campaigns and writing samples.",
};
export const modules = [
  ["about", "System Profile", "Profile"],
  ["strengths", "Content Engine", "Expertise"],
  ["projects", "Mission Archive", "Work"],
  ["reports", "Intelligence Reports", "Reports"],
  ["tools", "Tech Arsenal", "Tools"],
  ["contact", "Establish Connection", "Contact"],
] as const;
export const bootLines = [
  "INITIALIZING CONTENT INTELLIGENCE...",
  "ACTIVATING STRATEGIC MODULES...",
  "ESTABLISHING CONNECTION...",
  "SYSTEM ONLINE.",
];
export const results = [
  {
    brand: "Grafiti",
    value: 216000,
    display: "216K",
    unit: "Reddit views",
    slug: "grafiti",
  },
  {
    brand: "Grafiti",
    value: 415,
    display: "415+",
    unit: "Thread comments",
    slug: "grafiti",
  },
  {
    brand: "Ziply AI",
    value: 1000,
    baseline: 200,
    display: "1,000+",
    unit: "LinkedIn followers",
    slug: "ziply",
  },
];
export const engine = [
  [
    "Content strategy",
    "Audience research · B2B marketing",
    "I start with a reader, a decision they need to make and the evidence they need. Those choices shape the editorial calendar.",
    "ziply",
  ],
  [
    "Search & discovery",
    "SEO · AEO · GEO",
    "My approach to search, answer and generative engine optimisation is to use a specific question, a concise answer, clear attribution and examples that stand on their own.",
    "traction-layer",
  ],
  [
    "Copywriting",
    "Storytelling · Creative direction",
    "I work from the central tension in a brief to the hook, script and visual direction. For Nykaa, that tension was the pressure to follow beauty rules.",
    "nykaa",
  ],
  [
    "Social & community",
    "LinkedIn marketing · Reddit",
    "A founder post needs a point of view. A community conversation needs a question people can answer from experience. I adapt the opening and the ask.",
    "grafiti",
  ],
  [
    "AI-powered marketing",
    "Research · Automation",
    "I explore how AI tools surface brand content. I’ve also worked with n8n and Smartlead on outreach workflows, keeping editorial judgment in the copy review.",
    "traction-layer",
  ],
];
export const arsenal = [
  [
    "Research",
    "Audience & search",
    "Semrush",
    "Google Analytics",
    "Excel",
    "Google Sheets",
  ],
  [
    "Production",
    "Design & publishing",
    "Canva",
    "Adobe Express",
    "CapCut",
    "VN Editor",
    "Shopify",
    "Webflow",
  ],
  [
    "Outreach",
    "CRM & automation",
    "HubSpot",
    "Salesforce",
    "Zoho",
    "Smartlead",
    "n8n",
    "Lemlist",
  ],
  [
    "AI",
    "AI discovery & content",
    "AI search visibility",
    "AI-assisted copy",
    "Answer engine optimisation",
    "AI platform names not supplied",
  ],
];
export const reports = [
  [
    "Market research",
    "Start with the choice, not the demographic.",
    "Nykaa · Concept research",
    "For the Gen Z beauty brief, I paired social listening with trend research. The useful question was when a person feels free to choose a look. That led to a mirror scene with two equally valid choices.",
    "nykaa",
  ],
  [
    "Competitor analysis",
    "What does the category take for granted?",
    "Nykaa · Planning method",
    "Map competing creative by the promise, the person telling the story and the action requested. For a beauty brief, compare transformation-led messages with messages about personal expression. Test a version where the viewer chooses the ending.",
    "nykaa",
  ],
  [
    "Content audit",
    "Follow a product from feed to checkout.",
    "Orvana · Proposed audit",
    "Pick a product post and open its store page. Check whether the image, material description and offer match. Log the first point of friction, rewrite one element and compare product clicks and add-to-cart rates before expanding the change.",
    "orvana",
  ],
  [
    "Campaign strategy",
    "Give one idea three different jobs.",
    "Ziply AI · Channel strategy",
    "Use a founder post to frame a business problem, a newsletter to explain the decision and a blog to document the process. Compare comments on the post with clicks to the deeper explanation. The two tell you different things.",
    "ziply",
  ],
  [
    "Marketing insight",
    "A view and a reply answer different questions.",
    "Grafiti · Measurement",
    "One Reddit thread drew 216K reported views and 415+ comments. Views describe exposure. Replies give a place to look for objections and follow-up questions. Neither tells us how many people became customers.",
    "grafiti",
  ],
];
export const files = {
  grafiti: {
    group: "B2B",
    research:
      "Participation in existing technology threads informed the discussion. Original research notes are unavailable.",
    strategy:
      "Build account credibility through participation and give readers a question they can answer without knowing the brand.",
    deliverables: "Reddit community strategy, replies and a discussion prompt.",
    missing: "Original thread and analytics capture unavailable.",
  },
  ziply: {
    group: "B2B",
    research:
      "Content planning drew on business questions about AI, alongside reach, engagement and click data.",
    strategy:
      "Pair a founder’s perspective on LinkedIn with longer explanations for readers ready to explore the product.",
    deliverables:
      "LinkedIn calendar, founder posts, newsletters, blogs and marketing collateral.",
    missing: "Original post links and dashboard exports unavailable.",
  },
  "traction-layer": {
    group: "B2B",
    research:
      "The brief focused on questions people ask about technology through AI search. No query log is available.",
    strategy:
      "Describe technical features in terms a business reader would use when researching an AI product.",
    deliverables: "AI visibility content strategy and product explanations.",
    missing: "Published examples and coverage links unavailable.",
  },
  orvana: {
    group: "Brand Commerce",
    research:
      "The brief covered product photography, Instagram and Shopify. Separate research notes are unavailable.",
    strategy:
      "Carry one visual direction from the founder’s videos through the product shoot and storefront.",
    deliverables:
      "Instagram content calendar, product copy, brand guidelines and shoot briefs.",
    missing: "",
  },
  nykaa: {
    group: "Concept Campaign",
    research:
      "Gen Z trend research, social listening and competitor review informed the proposal.",
    strategy:
      "Present minimal and bold makeup as equally valid choices, then invite viewers to share their version.",
    deliverables:
      "Campaign proposal, key visual, hero film concept and pitch deck.",
    missing: "",
  },
};

export const dossiers = caseStudies.map((study) => ({
  ...study,
  ...files[study.slug],
}));

export const answers = [
  {
    label: "What results has Natasha achieved?",
    terms: "impact numbers metrics results",
    text: "One Grafiti Reddit discussion drew a reported 216K views and 415+ comments. Ziply AI’s LinkedIn audience grew from roughly 200 to 1,000+ followers.",
    href: "/#impact",
    action: "See performance log",
  },
  {
    label: "What roles is she looking for?",
    terms: "work job hire available contact",
    text: profile.invitation,
    href: "/#contact",
    action: "Contact Natasha",
  },
  {
    label: "Show me a writing sample",
    terms: "examples copy writing",
    text: "Compare a LinkedIn post, email and Reddit prompt for one fictional AI product. This is an AI-assisted portfolio exercise.",
    href: "/#writing",
    action: "Compare the copy",
  },
];
