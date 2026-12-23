import type { CareerEntry, CreativeSample } from "./types/portfolio";
import profileImageAsset from "../assets/images/profile.jpeg";
import doodleImageAsset from "../assets/images/doodle.jpeg";
import nykaaCampaignImageAsset from "../assets/images/nykaa-make-your-own-divine-campaign-visual.jpeg";
import orvanaImageOneAsset from "../assets/images/orvana-1.jpeg";
import orvanaImageTwoAsset from "../assets/images/orvana-2.jpeg";
import orvanaImageThreeAsset from "../assets/images/orvana-3.jpeg";
import orvanaImageFourAsset from "../assets/images/orvana-4.jpeg";
import orvanaImageFiveAsset from "../assets/images/orvana-5.jpeg";

const profileImage = profileImageAsset.src;
const doodleImage = doodleImageAsset.src;
const nykaaCampaignImage = nykaaCampaignImageAsset.src;
const orvanaImageOne = orvanaImageOneAsset.src;
const orvanaImageTwo = orvanaImageTwoAsset.src;
const orvanaImageThree = orvanaImageThreeAsset.src;
const orvanaImageFour = orvanaImageFourAsset.src;
const orvanaImageFive = orvanaImageFiveAsset.src;
const nykaaPitchDeckUrl = "/nykaa-pitch-deck.pptx";

export { profileImage, doodleImage, nykaaPitchDeckUrl };

export const orvanaLinks = {
  store: "https://orvanacollection.com/",
  instagram: "https://www.instagram.com/orvanacollection/",
};

export const experience = [
  {
    timeline: "March 2026 – December 2026",
    role: "Marketing Executive",
    company: "Ziply AI",
    body: "I created LinkedIn copy and visuals, researched and wrote educational blogs and developed email campaigns for Ziply AI. I also worked on technical content for Traction Layer AI and community marketing for Grafiti.",
    contributions: [
      {
        title: "LinkedIn Growth & Brand Presence",
        detail:
          "Managed LinkedIn content strategy and brand presence for multiple clients. Grew Ziply AI's LinkedIn following from approximately 200 to 1,000+ through consistent content planning and audience engagement.",
      },
      {
        title: "AI Brand Visibility",
        detail:
          "I used Ziply’s AI visibility reports to research buyer prompts, identify content gaps and recommend topics for Traction Layer and Grafiti.",
      },
      {
        title: "Reddit Marketing & Community Building",
        detail:
          "Developed and executed Grafiti's Reddit presence-building strategy, focusing on organic community engagement, account credibility, and non-promotional discussions. Two statistics discussions drew approximately 217.8K views and 433 comments combined.",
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
    links: [
      ["Ziply AI", "/work/ziply"],
      ["Traction Layer AI", "/work/traction-layer"],
      ["Grafiti", "/work/grafiti"],
    ],
  },
  {
    timeline: "2026 · Completed project",
    role: "Freelance Marketing Manager",
    company: "Orvana Collection",
    body: "I managed Instagram from March to September 2026 and worked directly with the founder on brand storytelling, collection launches and promotions for the Princeton boutique.",
    contributions: [
      {
        title: "Instagram content",
        detail:
          "I designed posts, wrote captions and edited Reels for Orvana’s collections. One styling Reel showed three ways to wear a hand-block printed cotton bandana.",
      },
      {
        title: "Boutique promotions",
        detail:
          "I took followers behind the scenes as the team prepared for a three-day sample sale. I also created an invitation to a fall dressing session at the boutique.",
      },
      {
        title: "Creative direction",
        detail:
          "I prepared product shoot briefs, helped direct photography and worked with the founder on short videos about the clothing.",
      },
      {
        title: "Shopify merchandising",
        detail:
          "I wrote product descriptions and managed collection content on Shopify, carrying the same emphasis on Indian craftsmanship and handmade textiles from Instagram to the store.",
      },
    ],
    links: [
      ["Case study", "/work/orvana"],
      ["Store", orvanaLinks.store],
      ["Instagram", orvanaLinks.instagram],
    ],
  },
  {
    timeline: "July 2025 – October 2025",
    role: "Growth Associate Trainee",
    company: "Movers Technologies LLP",
    body: "As a growth trainee in Gurugram, I worked on B2B outreach from the first search for prospects through to tracking responses.",
    contributions: [
      {
        title: "Prospect research",
        detail:
          "I used Apollo.io, ZoomInfo, Crunchbase and Lusha to find and qualify potential business customers. I organised those contacts into targeted lists for outbound campaigns.",
      },
      {
        title: "Email sequences",
        detail:
          "I wrote personalised emails in HubSpot and Lemlist, adapting the opening message and follow-ups to the prospects on each list.",
      },
      {
        title: "Campaign reporting",
        detail:
          "I tracked opens, replies and conversions in CRM dashboards to see how prospects responded at each stage of outreach.",
      },
    ],
  },
  {
    timeline: "March 2025 – May 2025",
    role: "Management Trainee · Marketing & Sales",
    company: "InterviewVector",
    body: "I researched markets, supported email campaigns and kept in touch with clients as part of the marketing and sales team in Delhi.",
    contributions: [
      {
        title: "Market research",
        detail:
          "I compared competitors and researched customer segments to identify potential audiences and sales opportunities.",
      },
      {
        title: "Content and outreach",
        detail:
          "I wrote search-optimised content and personalised campaign emails for prospective customers.",
      },
      {
        title: "Client communication",
        detail:
          "I followed up with clients and managed CRM workflows in Salesforce, HubSpot and Zoho. My work connected the initial outreach with the sales conversations that followed.",
      },
    ],
  },
  {
    timeline: "August 2023 – June 2025",
    role: "Finance Coordinator & Outreach Head",
    company: "C Square Club",
    body: "At Chandigarh University’s C Square Club, I combined finance coordination with outreach to students and sponsors.",
    contributions: [
      {
        title: "Event budgets",
        detail:
          "I managed budgets for student events and workshops and supported the team on site during activities in Mohali.",
      },
      {
        title: "Sponsorships",
        detail:
          "I coordinated outreach to external sponsors and managed the club’s sponsorship partnerships.",
      },
      {
        title: "Student engagement",
        detail:
          "I worked with club members to organise campus activities and keep students involved in events and workshops.",
      },
    ],
  },
  {
    timeline: "December 2023 – September 2024",
    role: "Student Chapter Secretary",
    company: "Coding Ninjas",
    body: "As secretary of the Coding Ninjas student chapter, I coordinated chapter operations and organised remote events for students.",
    contributions: [
      {
        title: "Workshop planning",
        detail:
          "I managed the schedule for online workshops and student events, coordinating session timings with speakers.",
      },
      {
        title: "Speaker coordination",
        detail:
          "I worked with speakers and the organising team to bring the planned sessions together remotely.",
      },
      {
        title: "Community engagement",
        detail:
          "I kept in touch with chapter members and encouraged students to participate in the workshops and events.",
      },
    ],
  },
  {
    timeline: "June 2024 – August 2024",
    role: "Finance Intern",
    company: "National Fertilizers Limited",
    body: "I spent three months working on site with the finance team at National Fertilizers Limited in Noida.",
    contributions: [
      {
        title: "Financial analysis",
        detail:
          "I supported the team in analysing financial data used to inform operational decisions.",
      },
      {
        title: "Reporting",
        detail:
          "I helped the team prepare financial reports, bringing the findings from that analysis together for review.",
      },
    ],
  },
  {
    timeline: "May 2022 – July 2022",
    role: "Human Resources Intern",
    company: "National Fertilizers Limited",
    body: "I worked on site with the human resources team at National Fertilizers Limited in Noida from May to July 2022.",
    contributions: [
      {
        title: "HR operations",
        detail:
          "I assisted the team with its day-to-day human resources work over the course of the internship.",
      },
      {
        title: "Workforce planning",
        detail:
          "I also supported strategic human resource planning, gaining exposure to how the team considered longer-term staffing needs.",
      },
    ],
  },
] satisfies CareerEntry[];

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
      "Orvana is a conscious fashion label celebrating Indian craftsmanship, handmade textiles and timeless clothing. It sells online and at a boutique in Princeton, New Jersey.",
    approach: [
      "I managed Instagram from March to September 2026 and wrote Shopify product copy.",
      "I designed posts, wrote captions and edited Reels for collection launches, seasonal sales and the boutique.",
      "I prepared product shoot briefs and helped direct photography so the store and social feed felt consistent.",
    ],
    outcome:
      "I kept the brand’s voice consistent across Instagram and Shopify, promoted new collections and helped shoppers discover the Princeton boutique online.",
  },
  {
    slug: "grafiti",
    title: "Two Reddit questions, 433 comments",
    brand: "Grafiti",
    category: "EdTech · Reddit strategy",
    context:
      "Grafiti is a cloud-based maths and graphing app that helps students and educators explore and visualise data.",
    approach: [
      "I wrote two conversational Reddit posts without promoting the app. One sparked a debate over sample size and bias. The other asked readers to share a statistical fact that surprised them.",
      "I analysed engagement and recurring interests in the replies to identify questions for future articles.",
    ],
    outcome:
      "The two discussions generated approximately 217.8K organic views and 433 comments combined. The reported Reddit score was 109. The open-ended question accounted for 415 comments.",
  },
  {
    slug: "ziply",
    title: "Growing Ziply AI’s LinkedIn audience",
    brand: "Ziply AI",
    category: "B2B content",
    context:
      "Ziply AI is an AI-powered marketing platform that helps businesses build authority and improve visibility across search engines and AI platforms.",
    approach: [
      "I created LinkedIn copy and visuals, researched and wrote educational blog posts and developed email marketing content.",
      "I turned research on AI visibility trends into founder posts and practical explanations of how buyers discover brands.",
    ],
    outcome:
      "Ziply’s LinkedIn audience grew from roughly 200 to 1,000+ followers during my time there. The AI search workshop recap reached 74 inboxes with a 31.08% open rate and 2.70% click rate. The Ziply AI 2.0 launch reached 75 inboxes with a 36% open rate and 1.33% click rate.",
  },
  {
    slug: "traction-layer",
    title: "Explaining enterprise AI infrastructure",
    brand: "Traction Layer AI",
    category: "Technical content · Editorial design",
    context:
      "Traction Layer is an enterprise AI infrastructure company that helps businesses deploy and run AI models securely and efficiently.",
    approach: [
      "I created LinkedIn posts about AI infrastructure and industry developments, researched and wrote technical blogs and developed newsletters for industry readers.",
      "I designed an eBook using typography, section hierarchy and consistent layouts to help readers navigate dense technical information.",
    ],
    outcome:
      "The first Inside AI Infra newsletter post earned 333 organic impressions and reached 181 LinkedIn members.",
  },
] as const;

export const presentation = {
  pdf: "/natasha-pandey-portfolio.pdf",
  pptx: "/natasha-pandey-portfolio.pptx",
  chapters: { ziply: 2, "traction-layer": 11, grafiti: 18, orvana: 22 },
};
export const redditPosts = [
  {
    angle: "Debate",
    question:
      "Would you rather analyze 50 representative observations or 5,000 biased observations? Why?",
    views: "1.8K",
    comments: 18,
  },
  {
    angle: "Curiosity",
    question:
      "What's the most counterintuitive statistical fact that's actually true?",
    views: "216K",
    comments: 415,
  },
];
export const profile = {
  name: "Natasha Pandey",
  role: "Content & Brand Marketer",
  location: "New Delhi, India",
  zone: "Asia/Kolkata",
  email: "natashapandey2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/natasha-pandey",
  resume: "/natasha-pandey-resume.pdf",
  site: "https://natasha-portfolio.vercel.app",
  tagline: "Powered by Strategy. Engineered for Impact.",
  headline: "B2B SaaS, AI Marketing & Brand Storytelling",
  intro:
    "I turn complex ideas into content that builds visibility, starts conversations and earns attention.",
  bio: [
    "I’m a content marketer based in New Delhi with an MBA in Marketing. At Ziply AI, I used buyer questions to plan content about AI search and enterprise software. For Grafiti, an education app, I turned a statistics debate into a conversation on Reddit.",
    "For Orvana, the story was in the clothes. I worked with the founder on product shoots, captions and short videos, then carried that voice through to Shopify.",
  ],
  philosophy:
    "I start with the question someone would ask a colleague. That question usually makes a better opening line than a list of features.",
  education: [
    "MBA in Marketing · Chandigarh University, 2025",
    "BBA · New Delhi Institute of Management, 2023",
  ],
  invitation:
    "I’m open to content, brand and digital marketing roles. Tell me about your audience and the first project you’d like me to take on.",
  measurement:
    "Reported results. Views and comments cover two Grafiti discussions. Ziply AI’s LinkedIn audience grew from roughly 200 followers.",
  availability: "Open to work",
  reel: "/orvana.mp4",
  description:
    "Natasha Pandey’s marketing portfolio. Explore B2B content, organic Reddit engagement, AI discovery and fashion campaigns.",
};
export const projectLabel = "My Project";
export const modules = [
  ["impact", "Achievements", "Achievements"],
  ["about", "About Me", "About Me"],
  ["projects", projectLabel, "Projects"],
  ["reports", "Marketing Insights", "Insights"],
  ["tools", "Skills & Tools", "Skills"],
  ["contact", "Let’s build something worth talking about.", "Contact"],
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
    value: 217800,
    display: "217.8K",
    unit: "Organic Reddit views",
    slug: "grafiti",
  },
  {
    brand: "Grafiti",
    value: 433,
    display: "433",
    unit: "Comments",
    slug: "grafiti",
  },
  {
    brand: "Grafiti",
    value: 109,
    display: "109",
    unit: "Reddit score",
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
    "Ziply AI visibility platform",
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
    "The sampling debate drew 18 comments. The invitation to share a surprising statistical fact drew 415. Views describe exposure. Replies give a place to look for objections and follow-up questions. Neither tells us how many people became customers.",
    "grafiti",
  ],
];
export const files = {
  grafiti: {
    role: "Reddit Content & Community Marketing",
    challenge:
      "Start organic conversations in statistics communities where product promotion would feel out of place.",
    group: "B2B",
    research:
      "I identified relevant subreddits and explored recurring interests in probability, statistics and data analysis.",
    strategy:
      "Build account credibility through participation and give readers a question they can answer without knowing the brand.",
    deliverables:
      "Subreddit research, community engagement, two discussion prompts and content ideas for AI discovery.",
  },
  ziply: {
    role: "Marketing Executive",
    challenge:
      "Explain how buyers find brands through AI search and what marketing teams can do about gaps in visibility.",
    group: "B2B",
    research:
      "I generated reports in Ziply’s AI visibility platform, researched buyer prompts and identified topics missing from existing content. I applied the same process to Grafiti and Traction Layer.",
    strategy:
      "Pair a founder’s perspective on LinkedIn with longer explanations for readers ready to explore the product.",
    deliverables:
      "LinkedIn calendar, copy and design, blogs, emails, visibility reports and topic recommendations.",
  },
  "traction-layer": {
    role: "Content Marketing & Creative Communication",
    challenge:
      "Make complex infrastructure concepts accessible to business readers while keeping the technical details accurate.",
    group: "B2B",
    research:
      "I researched infrastructure trends, AI visibility gaps and the questions engineering teams and data centre operators ask about running models.",
    strategy:
      "Describe technical features in terms a business reader would use when researching an AI product.",
    deliverables:
      "LinkedIn posts and graphics, technical blogs, newsletter content and eBook design.",
  },
  orvana: {
    role: "Freelance Marketing Manager",
    challenge:
      "Show the craft behind each collection and give online shoppers a reason to visit the Princeton boutique.",
    group: "Brand Commerce",
    research:
      "I worked with the founder to identify which collection details, seasonal offers and boutique stories belonged in the content calendar.",
    strategy:
      "Carry one visual direction from the founder’s videos through the product shoot and storefront.",
    deliverables:
      "Instagram posts, Reels, captions, seasonal promotions, Shopify copy and shoot briefs.",
  },
  nykaa: {
    group: "Concept Campaign",
    research:
      "Gen Z trend research, social listening and competitor review informed the proposal.",
    strategy:
      "Present minimal and bold makeup as equally valid choices, then invite viewers to share their version.",
    deliverables:
      "Campaign proposal, key visual, hero film concept and pitch deck.",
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
    text: "Two Grafiti Reddit discussions drew approximately 217.8K views and 433 comments combined, with a reported Reddit score of 109. Ziply AI’s LinkedIn audience grew from roughly 200 to 1,000+ followers.",
    href: "/#impact",
    action: "See achievements",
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
    text: "Read the two Reddit posts I wrote for Grafiti. One asks readers to debate a sampling choice. The other invites them to share a surprising fact.",
    href: "/work/grafiti",
    action: "Read the Reddit posts",
  },
];

export type WorkSample = {
  title: string;
  format:
    | "Instagram"
    | "Reels"
    | "Reddit"
    | "Campaign concepts"
    | "Newsletters"
    | "LinkedIn"
    | "Email"
    | "Results";
  slug: (typeof caseStudies)[number]["slug"];
  href?: string;
  result?: string;
  stats?: string;
  image?: string;
  video?: string;
  post?: (typeof redditPosts)[number];
  featured?: boolean;
};

export const publishedWork = {
  ziply: [
    [
      "3 Things Every B2B Marketer Should Know About AI Search This Week",
      "https://lnkd.in/p/eBZruCgt",
      "ai-search",
    ],
    [
      "AI Visibility 2.0: From Measurement to Market Impact",
      "https://www.linkedin.com/pulse/ai-visibility-20-from-measurement-market-impact-zply-9bbof/",
      "market-impact",
    ],
    [
      "The New Ziply.ai: Measuring Share of Answer and Winning the AI Search Shift",
      "https://www.linkedin.com/pulse/new-ziplyai-measuring-share-answer-winning-ai-search-shift-zply-uwqve/",
      "answer",
    ],
  ],
  "traction-layer": [
    [
      "What You Missed in AI Infra This Week",
      "https://www.linkedin.com/pulse/what-you-missed-ai-infra-week-tractionlayerai-oedtc/",
      "infra-news",
    ],
  ],
  orvana: [
    [
      "Reel · Fall dressing session",
      "https://www.instagram.com/reel/DdKMyPiscLc/",
    ],
    [
      "Reel · Behind the sample sale",
      "https://www.instagram.com/reel/DcggpyiSEqe/",
    ],
    [
      "Reel · Three ways to style a bandana",
      "https://www.instagram.com/reel/DbbSukpy3It/",
    ],
    [
      "Post · Barbara DiLorenzo’s painting of Orvana",
      "https://www.instagram.com/p/DbYOmhykgFe/",
    ],
    ["Post · Bespoke clothing", "https://www.instagram.com/p/DbD87M1Eunj/"],
    [
      "Reel · Four shirts for every body",
      "https://www.instagram.com/reel/DZSp5qnSnNq/",
    ],
  ],
} as const;

const art = (id: string) => "/work-samples/" + id + ".webp";
export const projectCovers = {
  ziply: [art("shortlist"), art("announcement")],
  "traction-layer": [art("ai-request"), art("inference")],
  grafiti: [],
  orvana: [art("textile"), art("sale")],
  nykaa: [creativeSamples[0].image],
};
export const projectOrder = [
  "ziply",
  "traction-layer",
  "grafiti",
  "orvana",
  "nykaa",
] as const;

const newsletterSamples: WorkSample[] = (
  ["ziply", "traction-layer"] as const
).flatMap((slug) =>
  publishedWork[slug].map(([name, href, key]) => ({
    title: (slug === "ziply" ? "Ziply · " : "Traction Layer · ") + name,
    format: "Newsletters" as const,
    slug,
    image: art(key),
    href,
    featured: key === "infra-news" || key === "market-impact",
    ...(slug === "traction-layer"
      ? {
          result: art("infra-stats"),
          stats: "333 organic impressions · 181 members reached",
        }
      : {}),
  })),
);
const graphics: WorkSample[] = [
  ...[
    ["shortlist", "Be in the shortlist"],
    ["pipeline", "The pipeline before CRM"],
    ["authority", "The brand authority loop"],
    ["proof", "From measurement to proof"],
    ["maturity", "The AI visibility maturity curve"],
    ["visibility", "Visibility and trust"],
    ["announcement", "Ziply AI 2.0 announcement"],
    ["seo-tools", "Three AI engines rank SEO tools"],
  ].map(([key, title]) => ({
    title: "Ziply · " + title,
    slug: "ziply" as const,
    format: "LinkedIn" as const,
    image: art(key),
    ...(key === "seo-tools" ? { href: "/work-samples/seo-tools.pdf" } : {}),
  })),
  ...[
    ["ai-request", "The hidden path of an AI request"],
    ["secure-llm", "Secure LLM inference"],
    ["dim-sum", "Dim Sum & Demo"],
    ["inference", "Inference decisions"],
    ["configuration", "Configuration costs"],
    ["infra-copy", "Infrastructure copy"],
  ].map(([key, title]) => ({
    title: "Traction Layer · " + title,
    slug: "traction-layer" as const,
    format: "LinkedIn" as const,
    image: art(key),
    ...(["ai-request", "secure-llm"].includes(key)
      ? { href: "/work-samples/" + key + ".pdf" }
      : {}),
  })),
];
export const workSamples: WorkSample[] = [
  ...newsletterSamples,
  {
    title: "Ziply · AEO 101 workshop recap",
    slug: "ziply",
    format: "Email",
    image: art("recap"),
    href: "/work-samples/recap.pdf",
    result: art("recap-stats"),
    stats: "74 delivered · 31.08% opened · 2.70% clicked",
  },
  {
    title: "Ziply · Platform launch",
    slug: "ziply",
    format: "Email",
    image: art("launch"),
    href: "/work-samples/launch.pdf",
    result: art("launch-stats"),
    stats: "75 delivered · 36% opened · 1.33% clicked",
    featured: true,
  },
  ...graphics,
  {
    title: "Orvana · End of season sale",
    slug: "orvana",
    format: "Instagram",
    image: art("sale"),
  },
  {
    title: "Orvana · Textile study",
    slug: "orvana",
    format: "Instagram",
    image: art("textile"),
  },
  {
    title: "Grafiti · Reddit results",
    slug: "grafiti",
    format: "Results",
    image: art("reddit"),
    stats: "Two posts · 217.8K views · 433 comments · 109 combined score",
  },

  {
    title: "Orvana · Sample sale Reel",
    slug: "orvana",
    format: "Reels",
    video: profile.reel,
    image: creativeSamples[4].image,
    featured: true,
  },
  {
    title: "Grafiti · " + redditPosts[1].angle,
    slug: "grafiti",
    format: "Reddit",
    post: redditPosts[1],
    featured: true,
  },
  {
    title: "Nykaa · " + creativeSamples[0].title,
    slug: "nykaa",
    format: "Campaign concepts",
    image: creativeSamples[0].image,
    featured: true,
  },
  ...creativeSamples.slice(1).map(({ title, image }) => ({
    title: "Orvana · " + title,
    slug: "orvana" as const,
    format: "Instagram" as const,
    image,
  })),
  {
    title: "Grafiti · " + redditPosts[0].angle,
    slug: "grafiti",
    format: "Reddit",
    post: redditPosts[0],
  },
];
