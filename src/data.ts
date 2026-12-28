import type { CareerEntry, CreativeSample } from "./types/portfolio";

// Profile, contact and homepage sharing
export const profile = {
  name: "Natasha Pandey",
  role: "Content & Brand Marketer",
  location: "New Delhi, India",
  zone: "Asia/Kolkata",
  email: "natashapandey2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/natasha-pandey",
  resume: "/natasha-pandey-resume.pdf",
  site: "https://natashapandey.vercel.app",
  headline:
    "Content and brand marketer for B2B SaaS and D2C fashion. I turn audience research into campaigns that get people talking.",
  specialties: "B2B SaaS · AI Marketing · Brand Storytelling",
  intro:
    "I build content strategies, campaigns and brand narratives that turn audience insights into measurable engagement.",
  bio: [
    "I’m Natasha, an MBA graduate and content marketer. I’ve worked on everything from explaining AI products to B2B audiences to creating campaigns for a handmade fashion brand.",
    "I can help your team turn a product brief into a campaign: research the audience, find the angle, write the copy and guide the visuals. I’m also comfortable working directly with founders to get their ideas into content that sounds like their brand, not everyone else’s.",
  ],
  education: [
    "MBA in Marketing · Chandigarh University, 2025",
    "BBA · New Delhi Institute of Management, 2023",
  ],
  invitation:
    "I’m open to content, brand and digital marketing roles. Tell me about your audience and the first project you’d like me to take on.",
  availability: "Open to work",
  reel: "/orvana.mp4",
  description:
    "Explore Natasha Pandey’s content marketing work in B2B SaaS and D2C fashion, from LinkedIn and Reddit campaigns to AI search, email and Shopify.",
};
export const opportunities = [
  "Marketing opportunity",
  "Full-time role",
  "Freelance project",
  "Brand collaboration",
];

export const shareCard = {
  title: profile.name + " | Marketing Portfolio",
  description:
    "I’m Natasha. I go down internet rabbit holes and come back with campaign ideas.",
};

// Site navigation, intro and assistant
export const projectLabel = "Projects";
export const modules = [
  ["impact", "Results", "Results"],
  ["projects", projectLabel, "Projects"],
  ["about", "About Me", "About"],
  ["creative", "Work samples", "Samples"],
  ["experience", "Experience", "Experience"],
  ["reports", "Marketing Insights", "Insights"],
  ["tools", "Skills & Tools", "Skills"],
  ["contact", "Let’s build something worth talking about.", "Contact"],
] as const;
export const bootLines = [
  "INITIALIZING CONTENT INTELLIGENCE...",
  "ACTIVATING STRATEGIC MODULES...",
  "ESTABLISHING CONNECTION...",
];

export const answers = [
  {
    label: "What results has Natasha achieved?",
    terms: "impact numbers metrics results",
    text: "Two Grafiti Reddit discussions drew approximately 217.8K views and 433 comments combined. Ziply AI’s LinkedIn audience grew 5×, from about 200 to 1,000+ followers.",
    href: "#impact",
    action: "See results",
  },
  {
    label: "What roles is she looking for?",
    terms: "work job hire available contact",
    text: profile.invitation,
    href: "#contact",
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

// Shared assets and brand links
export const profileImage = "/images/profile.jpeg";
export const doodleImage = "/images/doodle.jpeg";
export const nykaaPitchDeckUrl = "/nykaa-pitch-deck.pptx";

export const orvanaLinks = {
  store: "https://orvanacollection.com/",
  instagram: "https://www.instagram.com/orvanacollection/",
};
export const orvanaLogo = "/images/orvana-logo.jpeg";

// Career, skills and insights
export const experience = [
  {
    timeline: "March 2026 – December 2026",
    role: "Marketing Executive",
    company: "Ziply AI",
    body: "I worked on content and audience growth for Ziply AI and its clients, Traction Layer and Grafiti.",
    contributions: [
      {
        title: "LinkedIn growth",
        detail:
          "Led content planning and engagement, growing Ziply AI’s following from about 200 to 1,000+.",
      },
      {
        title: "Traction Layer",
        detail:
          "Worked on the LinkedIn presence of Traction Layer, a Ziply AI client.",
      },
      {
        title: "AI visibility",
        detail:
          "Used buyer prompts and visibility reports to identify content gaps for Traction Layer and Grafiti.",
      },
      {
        title: "Reddit communities",
        detail:
          "Two organic Grafiti discussions generated 217.8K views and 433 comments.",
      },
      {
        title: "Content & creative",
        detail:
          "Wrote blogs, newsletters, email campaigns and founder-led posts. Designed social creatives, eBooks and pitch decks.",
      },
    ],
    links: [
      ["Ziply AI", "/work/ziply"],
      ["Traction Layer AI", "/work/traction-layer"],
      ["Grafiti", "/work/grafiti"],
    ],
  },
  {
    timeline: "January 2026 – September 2026",
    role: "Freelance Marketing & Content Strategist (Part-Time)",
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
        title: "Email and Shopify",
        detail:
          "I planned and ran email campaigns, wrote Shopify product descriptions and kept listings and inventory up to date. I carried the same focus on Indian craftsmanship from Instagram to the store.",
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
    compact: true,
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
    compact: true,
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
    compact: true,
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
    compact: true,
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

export const arsenal = [
  [
    "Research",
    "Audience & search",
    "Semrush",
    "Google Analytics",
    "Excel",
    "Google Sheets",
    "SQL (basic)",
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
    "WordPress",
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
    "Content audit",
    "Follow a product from feed to checkout.",
    "Orvana · Proposed audit",
    "Pick a product post and open its store page. Check whether the image, material description and offer match. Log the first point of friction, rewrite one element and compare product clicks and add-to-cart rates before expanding the change.",
    "orvana",
  ],
  [
    "Marketing insight",
    "A view and a reply answer different questions.",
    "Grafiti · Measurement",
    "The sampling debate drew 18 comments. The invitation to share a surprising statistical fact drew 415. Views describe exposure. Replies give a place to look for objections and follow-up questions. Neither tells us how many people became customers.",
    "grafiti",
  ],
];

// Presentation and campaign artwork
export const nykaaCampaign: CreativeSample = {
  title: "Make Your Own Divine",
  image: "/images/nykaa-make-your-own-divine-campaign-visual.jpeg",
};

export const orvanaReel: CreativeSample = {
  title: "Orvana · End of season sale Reel",
  image: "/images/orvana-reel.webp",
};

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

export const presentation = {
  pdf: "/natasha-pandey-portfolio.pdf",
  pptx: "/natasha-pandey-portfolio.pptx",
  slideCount: 15,
  chapters: {
    ziply: 4,
    "traction-layer": 8,
    grafiti: 10,
    orvana: 12,
    nykaa: 14,
  },
};

// Case studies and project grid
const ziplyGrowth =
  "Ziply AI’s LinkedIn audience grew 5×, from about 200 to 1,000+ followers.";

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
      "I managed Instagram from March to September 2026. I also planned and ran email campaigns and managed product listings and inventory on Shopify.",
      "I designed posts, wrote captions and edited Reels for collection launches, seasonal sales and the boutique.",
      "I prepared product shoot briefs and helped direct photography so the store and social feed felt consistent.",
    ],
    outcome:
      "I kept the brand’s voice consistent across Instagram, email and Shopify, promoted new collections and helped shoppers discover the Princeton boutique online.",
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
      "The two discussions generated approximately 217.8K organic views and 433 comments combined. The open-ended question accounted for 415 comments.",
  },
  {
    slug: "ziply",
    title: "Growing Ziply AI’s LinkedIn audience",
    brand: "Ziply AI",
    category: "B2B content",
    context:
      "Ziply AI is an AI-powered marketing platform that helps businesses build authority and improve visibility across search engines and AI platforms.",
    approach: [
      "I created LinkedIn copy and visuals, wrote search-focused articles in WordPress and Webflow and developed email campaigns. I also created brochures, eBooks and product demo materials for B2B clients.",
      "I turned research on AI visibility trends into founder posts and practical explanations of how buyers discover brands.",
    ],
    outcome:
      ziplyGrowth +
      " The AI search workshop recap reached 74 inboxes with a 31.08% open rate and 2.70% click rate. The Ziply AI 2.0 launch reached 75 inboxes with a 36% open rate and 1.33% click rate.",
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

export type ProjectSlug = (typeof caseStudies)[number]["slug"];

const files = {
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
    role: "Freelance Marketing & Content Strategist (Part-Time)",
    challenge:
      "Show the craft behind each collection and give online shoppers a reason to visit the Princeton boutique.",
    group: "Brand Commerce",
    research:
      "I worked with the founder to identify which collection details, seasonal offers and boutique stories belonged in the content calendar.",
    strategy:
      "Carry one visual direction from the founder’s videos through the product shoot and storefront.",
    deliverables:
      "Instagram posts, Reels, captions, email campaigns, Shopify product copy and shoot briefs.",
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
  highlight: study.slug === "ziply" ? ziplyGrowth : study.outcome,
  brief: study.slug === "nykaa" ? study.context : files[study.slug].challenge,
}));

const art = (id: string) => `/images/${id}.webp`;
export const projectCovers = {
  ziply: [art("shortlist"), art("announcement")],
  "traction-layer": [art("ai-request"), art("inference")],
  grafiti: [],
  orvana: [art("textile"), art("sale")],
  nykaa: [nykaaCampaign.image],
} satisfies Record<ProjectSlug, string[]>;
export const projectOrder = [
  "ziply",
  "traction-layer",
  "grafiti",
  "orvana",
  "nykaa",
] as const satisfies readonly ProjectSlug[];

// Campaign results and comparisons
export const audience = [
  { label: "Before", count: 200, display: "~200" },
  { label: "After", count: 1000, display: "1,000+" },
] as const;

export const numberStrip = [
  {
    mark: "views",
    value: "217.8K",
    label: "Reddit views across two Grafiti posts",
    slug: "grafiti",
  },
  {
    mark: "comments",
    value: "433",
    label: "comments on those posts",
    slug: "grafiti",
  },
  {
    mark: "growth",
    value: "5×",
    label: "Ziply AI LinkedIn growth (about 200 to 1,000+)",
    slug: "ziply",
  },
] as const;
export const results = [
  {
    brand: "Grafiti",
    slug: "grafiti",
    metrics: [
      { value: "217.8K", label: "Reddit views" },
      { value: "433", label: "Comments" },
    ],
  },
  {
    brand: "Ziply AI",
    slug: "ziply",
    metrics: [{ value: "5×", label: "LinkedIn audience growth" }],
    detail: "~200 → 1,000+ followers",
  },
] as const;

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
export const emailCampaigns = [
  {
    id: "recap",
    title: "AEO 101 workshop recap",
    excerpt:
      "Here is everything that mattered from the workshop, in under 3 minutes.",
    delivered: 74,
    openRate: "31.08%",
    clickRate: 2.7,
  },
  {
    id: "launch",
    title: "Platform launch",
    excerpt:
      "Whether you’ve been building with Ziply every day or haven’t logged in for a while, we have some exciting news: the new Ziply.ai is officially live.",
    delivered: 75,
    openRate: "36%",
    clickRate: 1.33,
  },
] as const;

export const comparisons = {
  grafiti: {
    title: "Grafiti · Reddit",
    question: "Which post got more comments?",
    context:
      "I tried two ways to start a conversation in r/AskStatistics. Pick a question to see what happened.",
    choices: redditPosts.map((post) => ({
      label: post.angle,
      copy: post.question,
      score: post.comments,
      value: post.comments + " comments",
      detail: post.views + " views",
      proof: "/images/reddit.webp",
      link: "See Reddit results",
    })),
    insight:
      "The open question invited people to share a favourite fact. The debate asked them to defend a choice. For a follow-up, I’d turn the most surprising replies into explainers.",
  },
  ziply: {
    title: "Ziply AI · Email",
    question: "Which email had a higher click rate?",
    context:
      "One email shared workshop takeaways. The other introduced a new release. Pick an excerpt to compare the two sends.",
    choices: emailCampaigns.map((email) => ({
      label: email.title,
      copy: email.excerpt,
      score: email.clickRate,
      value: email.clickRate.toFixed(2) + "% clicked",
      detail: email.openRate + " opened · " + email.delivered + " delivered",
      proof: "/work-samples/" + email.id + ".pdf",
      link: "Read email (PDF)",
    })),
    insight:
      "The launch led on opens, while the recap led on clicks. With only 74 and 75 deliveries, I’d test the recap’s three-minute promise again before drawing a conclusion.",
  },
} as const;

// Published links and writing samples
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

// Keep the hero tied to the source copy and results of individual pieces.
const recap = emailCampaigns[0];
const question = redditPosts[1];
export const writingSamples = [
  {
    channel: "Reddit",
    label: "Grafiti / Reddit",
    copy: question.question,
    metrics: [question.views + " views", question.comments + " comments"],
  },
  {
    channel: "Email",
    label: "Ziply AI / Email",
    copy: recap.excerpt,
    metrics: [
      recap.openRate + " opens",
      recap.clickRate.toFixed(2) + "% clicks",
    ],
  },
  {
    channel: "LinkedIn",
    label: "Traction Layer / Post",
    copy: publishedWork["traction-layer"][0][0],
    metrics: ["181 reached", "333 impressions"],
  },
] as const;

// Work sample gallery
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
  slug: ProjectSlug;
  href?: string;
  result?: string;
  stats?: string;
  image?: string;
  video?: string;
  post?: (typeof redditPosts)[number];
  featured?: { goal: string; decision: string };
};

const newsletterSamples: WorkSample[] = (
  ["ziply", "traction-layer"] as const
).flatMap((slug) =>
  publishedWork[slug].map(([name, href, key]) => ({
    title: (slug === "ziply" ? "Ziply · " : "Traction Layer · ") + name,
    format: "Newsletters" as const,
    slug,
    image: art(key),
    href,
    featured:
      key === "infra-news"
        ? {
            goal: "Explain a technical product",
            decision:
              "For Traction Layer’s first newsletter, I put a week of AI infrastructure news in one place. The LinkedIn post reached 181 members and earned 333 organic impressions.",
          }
        : key === "market-impact"
          ? {
              goal: "Educate B2B buyers",
              decision:
                "I used a question marketers face after measuring AI visibility. How does a mention in an AI answer translate into a place on a buyer’s shortlist?",
            }
          : undefined,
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
  {
    ...orvanaReel,
    slug: "orvana",
    format: "Reels",
    video: profile.reel,
    featured: {
      goal: "Promote a collection",
      decision:
        "For Orvana’s end-of-season sale, I put the offer and the clothes in the same frame. The edit lets shoppers compare silhouettes and colours as they scroll.",
    },
  },
  ...newsletterSamples,
  ...emailCampaigns.map(({ id, title, delivered, openRate, clickRate }) => ({
    title: "Ziply · " + title,
    slug: "ziply" as const,
    format: "Email" as const,
    image: art(id),
    href: "/work-samples/" + id + ".pdf",
    result: art(id + "-stats"),
    stats: `${delivered} delivered · ${openRate} opened · ${clickRate.toFixed(2)}% clicked`,
    featured:
      id === "launch"
        ? {
            goal: "Launch a product",
            decision: `I opened the Ziply AI launch email with what changed for users. A free site audit gave readers a way to try the update. Of ${delivered} delivered emails, ${openRate} were opened.`,
          }
        : undefined,
  })),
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
    stats: "Two posts · 217.8K views · 433 comments",
  },

  {
    title: "Grafiti · " + redditPosts[1].angle,
    slug: "grafiti",
    format: "Reddit",
    post: redditPosts[1],
    featured: {
      goal: "Start a conversation",
      decision:
        "I asked statistics readers for a fact that surprised them. Anyone with a story could join in without knowing the product. That question drew 415 comments.",
    },
  },
  {
    title: "Nykaa · " + nykaaCampaign.title,
    slug: "nykaa",
    format: "Campaign concepts",
    image: nykaaCampaign.image,
    featured: {
      goal: "Pitch a brand campaign",
      decision:
        "In this concept for Nykaa, I paired a minimal look with a bold one. I gave both equal space so the audience could decide what beauty meant to them.",
    },
  },
  {
    title: "Orvana · Denim styling post",
    slug: "orvana",
    format: "Instagram",
    image: "/images/orvana-1.jpeg",
  },
  {
    title: "Grafiti · " + redditPosts[0].angle,
    slug: "grafiti",
    format: "Reddit",
    post: redditPosts[0],
  },
];

export const orvanaInstagram = {
  username: "orvanacollection",
  url: orvanaLinks.instagram,
  logo: orvanaLogo,
  bio: "Indian craftsmanship, handmade textiles & timeless clothing. Online & Princeton, NJ boutique.",
  disclaimer: "Selected work, recreated for portfolio",
  highlights: [
    {
      label: "Collections",
      cover: art("textile"),
      postId: "textile",
    },
    {
      label: "Sale",
      cover: art("sale"),
      postId: "sale",
    },
    {
      label: "Behind the scenes",
      cover: "/images/orvana-reel.webp",
      href: "https://www.instagram.com/reel/DcggpyiSEqe/",
    },
  ],
  posts: [
    {
      id: "sale",
      title: "End of season sale",
      image: art("sale"),
      alt: "Orvana · End of season sale",
    },
    {
      id: "textile",
      title: "Textile study",
      image: art("textile"),
      alt: "Orvana · Textile study",
    },
    {
      id: "sample-sale",
      title: "Sample sale (February 25)",
      image: "/images/orvana-1.jpeg",
      alt: "Orvana · Sample sale Instagram post",
      caption:
        "All set for you to shop our Sample Sale ✨ Message us to shop virtually with our designer and we'll ship your favorites straight to you from our incredible Sample Sale.\nLimited pieces. Once they're gone, they're gone.\nAll sales final.\n\n#OrvanaSampleSale #SampleSaleStyle #LimitedPieces #SlowFashion #IntentionalDesign",
    },
  ],
  reels: [
    {
      id: "eos-reel",
      title: "End of season sale Reel",
      video: profile.reel,
      poster: orvanaReel.image,
      alt: orvanaReel.title,
    },
  ],
} as const;
