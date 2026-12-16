/*
 * All site copy lives here. Pages only read from this file.
 *
 * Placeholders: text in [square brackets] is a placeholder that is shown on the
 * live site until you replace it. Search this file for "[" to find them all.
 * Pictures with src: "" show a grey box with their label; put your file in
 * /public/images/work/ and write its path, e.g. src: "/images/work/reel.jpg".
 *
 * Optional fields: if a text is "" or a list is empty, that section is hidden.
 */

import type { Picture } from "@/components/ui/PictureSlot";

export const site = {
  name: "Halenur Gürel",
  shortName: "HALENUR",
  location: "İzmir · Open to remote",
  // TODO: put your CV in /public (e.g. /public/halenur-gurel-cv.pdf) and set the path here.
  // While this is empty, every "Download CV" button stays hidden.
  cvUrl: "",
};

export const contact = {
  email: "halenur.gurel@hotmail.com",
  linkedin: "https://www.linkedin.com/in/halenurgurel/",
  instagram: "https://instagram.com/itshalegurel",
  github: "https://github.com/halenurgurel",
};

export const nav = [
  { label: "Journey", href: "/journey" },
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "#contact" },
];

export const footer = {
  title: "Looking for someone to own your social?",
};

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const home = {
  hello: "Hi, I'm Hale.",
  title: "Social media, from the comment box to the content plan.",
  intro:
    "Social media and content specialist. I've looked after customers in the DMs, run brand channels, read the data behind them, and grown my own audience as a creator.",
  photo: { src: "/halenur-gurel.jpg", alt: "Portrait of Halenur Gürel" },
  pillarsTitle: "What I bring to a social team",
  pillarsNote: "six sides of the same job →",
  stats: [
    { value: "5 yrs", label: "In social media, since 2021" },
    {
      value: "7",
      label: "Platforms: Instagram, TikTok, YouTube, LinkedIn, Spotify, X, Facebook",
    },
    { value: "4", label: "Brands: SunExpress, Eva Commerce, Ravlexo, Vueria" },
    { value: "12+", label: "Months creating on my own channels" },
  ],
  /* Short cards on Home. The Skills page uses the longer `pillars` list below. */
  pillars: [
    {
      title: "Social media customer relations",
      text: "3+ years answering, calming and winning back customers for SunExpress Airlines on Instagram, X and Facebook.",
      href: "/work/customer-relations",
    },
    {
      title: "Content strategy & management",
      text: "Planning calendars, writing scripts and running brand channels from idea to published post.",
      href: "/skills",
    },
    {
      title: "Video & podcast production",
      text: "Short and long form editing in CapCut, and a podcast series produced end to end.",
      href: "/skills",
    },
    {
      title: "Data & analytics",
      text: "KPI and monthly reports, Google Analytics, and an API-based YouTube data pipeline.",
      href: "/skills",
    },
    {
      title: "Algorithms & trends",
      text: "Studying what each platform rewards, and testing formats on my own channels first.",
      href: "/work/my-channels",
    },
    {
      title: "Creator on my own channels",
      text: "Growing itshalegurel on Instagram, TikTok and YouTube for over a year.",
      href: "/work/my-channels",
    },
  ],
  journeyTitle: "My journey",
  journeyIntro:
    "Sociology taught me how people behave. Customer relations taught me how they talk to brands. Code and content taught me how to reach them.",
  workTitle: "Selected work",
};

/* The six skill pillars on the Skills page. */
export const pillars = [
  {
    title: "Social media customer relations",
    long: "Answering in public, calmly and fast. Turning a complaint into a follower.",
    tags: [
      "Inbox and comment management",
      "Crisis-aware replies",
      "Sentiment tracking",
      "CRM and sales personas",
    ],
    href: "/work/customer-relations",
  },
  {
    title: "Content strategy & management",
    long: "From content pillars to a calendar the team can actually keep.",
    tags: [
      "Content strategy & planning",
      "Brand positioning",
      "Scriptwriting & copywriting",
      "LinkedIn newsletter",
      "Notion workflows",
    ],
    href: "/work/brand-content",
  },
  {
    title: "Video & podcast production",
    long: "Shooting, editing and cutting one recording into many pieces.",
    tags: [
      "Short & long form editing",
      "CapCut",
      "Podcast production end to end",
      "Canva carousels & visuals",
    ],
    href: "/work/brand-content",
  },
  {
    title: "Data & analytics",
    long: "Reports that end with a decision, not just a chart.",
    tags: [
      "Monthly & weekly KPI reports",
      "Google Analytics & SEO",
      "Meta Business",
      "API-based YouTube reporting",
    ],
    href: "/work/brand-content",
  },
  {
    title: "Algorithms & trends",
    long: "Watching what each platform rewards, then testing it on my own channels.",
    tags: [
      "Trend & competitor monitoring",
      "Hook and format testing",
      "Instagram & TikTok analytics",
      "[your method]",
    ],
    href: "/work/my-channels",
  },
  {
    title: "AI-powered content",
    long: "Using AI to move faster without losing the human voice.",
    tags: [
      "Claude & Claude Design",
      "GPT Image",
      "Higgsfield, Sora, Veo3, Nano Banana",
      "Static to motion visuals",
    ],
    href: "/work/brand-content",
  },
];

export const learning = [
  "Digital Marketing Bootcamp · Digital Hub",
  "Full-Stack Web Development · GoIT",
  "Meta Business 101",
  "Power of Storytelling · Neoskola",
  "McKinsey Forward Program",
  "Understanding JIRA · Udemy",
];

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export const journeyPage = {
  kicker: "my journey",
  title: "From sociology to social media.",
  intro:
    "Seven chapters that look different on paper, and each one is part of how I work today.",
};

export const journey = [
  {
    period: "2014 – 2019",
    short: "2014–19",
    title: "Studying people",
    where: "BA Sociology (English), İzmir University of Economics",
    summary: "BA Sociology, İzmir University of Economics. Full scholarship.",
    text: "Full merit scholarship. Social research methods, consumer behaviour and how groups make decisions.",
    gave: "why people do what they do",
    image: { src: "/images/journey/campus.jpg", alt: "Graduation day", position: "center 30%" },
  },
  {
    period: "2021 – 2025",
    short: "2021–25",
    title: "Talking to customers",
    where: "Social Media Customer Relations, Turkcell Global Bilgi for SunExpress Airlines",
    summary: "Social media customer relations for SunExpress Airlines.",
    text: "Three and a half years in an airline's Instagram, X and Facebook inbox: solving problems in public, updating content, tracking competitors and reporting KPIs every week.",
    gave: "how people talk to brands",
    image: { src: "/images/journey/work.jpg", alt: "At work for SunExpress", position: "center 30%" },
  },
  {
    period: "2024",
    short: "2024",
    title: "Learning the craft",
    where: "Digital Marketing Bootcamp, Digital Hub",
    summary: "Digital Marketing Bootcamp: SEO, Meta Business, influencer marketing.",
    text: "Performance marketing on Meta, SEO with Semrush and Google Analytics, influencer marketing and viral content strategy.",
    gave: "the marketing toolbox",
    image: { src: "/images/journey/bootcamp.jpg", alt: "Digital Marketing Bootcamp certificate", position: "left center" },
  },
  {
    period: "2025 – 2026",
    short: "2025–26",
    title: "Learning to code",
    where: "Full-Stack Web Developer Bootcamp, GoIT",
    summary: "Full-Stack bootcamp at GoIT: React, TypeScript, Next.js and Node.js.",
    text: "React, TypeScript, Next.js and Node.js, with team projects run as Agile sprints: standups, code reviews and shared deadlines.",
    gave: "how to think in systems",
    image: { src: "/images/journey/coding.jpg", alt: "My coding setup", position: "center 55%" },
  },
  {
    period: "Jan – Jul 2026",
    short: "Jan–Jul 26",
    title: "Building products",
    where: "Front-End Developer, JuniusTech and Invora",
    summary: "Front-end developer at JuniusTech and Invora. I learned how products are built.",
    text: "Interfaces for an online therapy platform at JuniusTech, then an enterprise SaaS product at Invora. React, Next.js and TypeScript, UX and UI decisions, and close work with backend teams.",
    gave: "how products get built and shipped",
    // TODO: add a photo from this period to /public/images/journey/ and set src, e.g. "/images/journey/frontend.jpg"
    image: { src: "", alt: "Photo from JuniusTech or Invora", position: "center" },
  },
  {
    period: "2026",
    short: "2026",
    title: "Running brand channels",
    where: "Marketing Specialist, Eva Commerce",
    summary: "Marketing Specialist: podcast, video and brand social for an ecommerce group.",
    text: "A podcast from zero, Reels, LinkedIn and YouTube, two sub-brands, and monthly reports built on the data.",
    gave: "putting it all together",
    image: { src: "/images/journey/filming.jpg", alt: "Selfie while filming", position: "center 30%" },
  },
  {
    period: "Now",
    short: "Now",
    title: "Creating on my own channels",
    where: "itshalegurel on Instagram, TikTok and YouTube",
    summary: "Creating on my own channels and looking for my next brand.",
    text: "Testing formats and hooks on my own audience, and looking for the next brand to grow.",
    gave: "what's next",
    image: { src: "/images/journey/creator.jpg", alt: "Shooting creator content", position: "center 35%" },
  },
];

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export const workPage = {
  kicker: "selected work",
  title: "Work that started conversations.",
  intro:
    "Three kinds of work: talking to customers, building brand channels, and growing my own.",
  insideTitle: "Inside the brand work",
  insideNote: "smaller pieces →",
};

export type Tone = "coral" | "navy" | "paper";

export const caseStudies = [
  {
    slug: "my-channels",
    tone: "coral" as Tone,
    label: "My own channels",
    longLabel: "My own channels",
    title: "Growing itshalegurel",
    teaser: "Who each post is for, the hook, and why it landed.",
    description:
      "Who each post is for, the hook, and why it landed. Plus what I've learned about each platform's algorithm.",
    image: {
      src: "/images/work/instagram-profile.jpg",
      alt: "Instagram profile of itshalegurel",
      kind: "phone" as const,
      background: "#8F3322",
    },
  },
  {
    slug: "customer-relations",
    tone: "navy" as Tone,
    label: "Customer relations",
    longLabel: "Customer relations · SunExpress Airlines",
    title: "Turning complaints into loyal followers",
    teaser: "How I handled an airline's social inbox, and what the KPI reports showed.",
    description:
      "How I handled an airline's social inbox for three and a half years, and what the weekly KPI reports showed.",
    image: {
      src: "/images/work/sunexpress.jpg",
      alt: "SunExpress Airlines illustration",
      kind: "contain" as const,
      background: "#F29200",
    },
  },
  {
    slug: "brand-content",
    tone: "paper" as Tone,
    label: "Brand content",
    longLabel: "Brand content · Eva Commerce",
    title: "A podcast, Reels and LinkedIn for a B2B brand",
    teaser: "Why we made each format and how I shot and edited it.",
    description:
      "Why we made each format, how I shot and edited it, and what changed.",
    image: {
      src: "/images/work/eva-accelerate.jpg",
      alt: "Eva Commerce post for Amazon Accelerate 2026",
      kind: "contain" as const,
      background: "#FFFFFF",
    },
  },
];

/* ---------- Case study: my own channels ---------- */

export const myChannels = {
  kicker: "case study · my own channels",
  title: "I test ideas on my own audience first.",
  intro:
    "Over a year of growing itshalegurel on Instagram, TikTok and YouTube: what I post, who it's for, and what the numbers taught me.",
  stats: [
    { value: "6.4K", label: "Instagram followers" },
    { value: "171", label: "Instagram posts" },
    { value: "3", label: "Platforms: Instagram, TikTok, YouTube" },
    { value: "12+", label: "Months creating" },
  ],
  profileTitle: "The profile today",
  profileText:
    "A beauty channel built around nail polish, makeup and skincare. Every post is a small test: a hook, a format, a time of day.",
  // Who you make content for (2–3 audiences).
  audiences: [
    { title: "[Audience 1]", text: "[Who they are, what they want from my content, and what makes them save or share.]" },
    { title: "[Audience 2]", text: "[Who they are, what they want from my content, and what makes them save or share.]" },
    { title: "[Audience 3]", text: "[Who they are, what they want from my content, and what makes them save or share.]" },
  ],
  // Your best posts. Add or remove items to change how many are shown.
  posts: [
    {
      format: "[Reel / Carousel / TikTok]",
      title: "[Post title or topic]",
      image: { src: "", alt: "Post 01 cover" },
      madeFor: "[Target audience]",
      hook: "[First line or first 2 seconds]",
      whyItWorked: "[Trend, timing, relatability, format]",
      howIEdited: "[Cuts, captions, sound, cover]",
      results: [
        { value: "[views]", label: "Views" },
        { value: "[saves]", label: "Saves" },
        { value: "[shares]", label: "Shares" },
        { value: "[follows]", label: "Follows from post" },
      ],
    },
    {
      format: "[Reel / Carousel / TikTok]",
      title: "[Post title or topic]",
      image: { src: "", alt: "Post 02 cover" },
      madeFor: "[Target audience]",
      hook: "[First line or first 2 seconds]",
      whyItWorked: "[Trend, timing, relatability, format]",
      howIEdited: "[Cuts, captions, sound, cover]",
      results: [
        { value: "[views]", label: "Views" },
        { value: "[saves]", label: "Saves" },
        { value: "[shares]", label: "Shares" },
        { value: "[follows]", label: "Follows from post" },
      ],
    },
  ] as {
    format: string;
    title: string;
    image: Picture;
    madeFor: string;
    hook: string;
    whyItWorked: string;
    howIEdited: string;
    results: { value: string; label: string }[];
  }[],
  // What each platform rewards and how you test it.
  algorithms: [
    { platform: "Instagram", text: "[What you've noticed this platform rewards, and how you test it.]" },
    { platform: "TikTok", text: "[What you've noticed this platform rewards, and how you test it.]" },
    { platform: "YouTube", text: "[What you've noticed this platform rewards, and how you test it.]" },
  ],
};

/* ---------- Case study: customer relations ---------- */

export const customerRelations = {
  kicker: "case study · customer relations",
  title: "Turning complaints into loyal followers.",
  intro:
    "Three and a half years answering SunExpress Airlines customers in public, on Instagram, X and Facebook.",
  facts: [
    { label: "Role", value: "Social Media Customer Relations Specialist" },
    { label: "Where", value: "Turkcell Global Bilgi for SunExpress" },
    { label: "When", value: "Oct 2021 – Feb 2025" },
    { label: "Channels", value: "Instagram · X · Facebook" },
  ],
  challenge:
    "[Airline customers write when something has gone wrong: a delay, lost luggage, a refund. Describe the volume, the tone, and why answering well in public mattered for the brand.]",
  handled: [
    "Answered and resolved inquiries across three platforms, often while the whole timeline was watching",
    "Kept the brand's social content fresh and in line with current trends",
    "Monitored brand and competitor conversations, turning them into insights for B2B clients",
    "Prepared weekly KPI reports: engagement, audience demographics and sentiment",
    "Joined B2B meetings to shape CRM solutions, sales personas and social selling",
  ],
  // One real (anonymised) conversation. Blur names and photos in the screenshots.
  proudReply: {
    text: "[Walk through one real (anonymised) conversation: what the customer needed, how you answered, and how it ended.]",
    images: [
      { src: "", alt: "Anonymised complaint", ratio: "4 / 5" },
      { src: "", alt: "My reply and the outcome", ratio: "4 / 5" },
    ] as Picture[],
  },
  results: [
    { value: "+100%", label: "Customer loyalty growth, year on year" },
    { value: "+75%", label: "Customer satisfaction" },
    { value: "+80%", label: "User engagement on refreshed content" },
  ],
  // Shown under the numbers. Leave "" to hide.
  resultsNote: "[Add context: how each was measured and over what period.]",
  taught:
    "[How talking to customers every day shapes the way you write content now: tone, empathy, speed.]",
};

/* ---------- Case study: brand content ---------- */

export const brandContent = {
  kicker: "case study · brand content",
  title: "A podcast, Reels and LinkedIn for a B2B brand.",
  intro:
    "What I built for Eva Commerce, an ecommerce services group: why we made each format, and how I made it.",
  facts: [
    { label: "Role", value: "Marketing Specialist" },
    { label: "Company", value: "Eva Commerce" },
    { label: "When", value: "Jul 2026 – [end]" },
    { label: "Tools", value: "CapCut · Canva · Notion · AI tools" },
  ],
  // For each block: why we made it, how you made it, what changed, and pictures.
  blocks: [
    {
      id: "podcast",
      label: "Podcast",
      title: "Connected Commerce, from zero",
      why: "[The goal of the podcast and who it was for.]",
      how: "Guest outreach, scripting, recording and editing, then cutting clips for Shorts, Instagram and LinkedIn. [Your editing process.]",
      changed: "[Episodes published, listens, guests.]",
      images: [
        { src: "", alt: "Episode cover", ratio: "1 / 1" },
        { src: "", alt: "Recording still", ratio: "16 / 9" },
        { src: "", alt: "Short clip", ratio: "9 / 16" },
      ] as Picture[],
    },
    {
      id: "instagram",
      label: "Instagram",
      title: "Reels and a daily rhythm",
      why: "[What the account looked like before, and who the brand needed to reach.]",
      how: "Introduced Reels, a daily posting cadence and branded Story Highlights; carousels in Canva; motion from AI visuals. [Your hooks and cuts.]",
      changed: "Average views per post up more than 400% in 90 days. [From X to Y.]",
      images: [
        { src: "", alt: "Reel", ratio: "9 / 16" },
        { src: "", alt: "Carousel", ratio: "4 / 5" },
        { src: "", alt: "Highlights", ratio: "1 / 1" },
      ] as Picture[],
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      title: "Newsletter and CEO posts",
      why: "[Why LinkedIn mattered for a B2B brand.]",
      how: "Wrote the company newsletter and designed a CEO amplification plan with original posts and reposts.",
      changed: "In 90 days: impressions +41%, page views +40%, new followers +32%. [Add real numbers.]",
      images: [
        { src: "", alt: "Newsletter", ratio: "4 / 5" },
        { src: "", alt: "CEO post", ratio: "4 / 5" },
      ] as Picture[],
    },
    {
      id: "youtube",
      label: "YouTube",
      title: "Marketplace Monday and a channel brought back",
      why: "[Why restart the channel.]",
      how: "Filmed, edited and produced the Marketplace Monday series in CapCut, and moved reporting to an API data pipeline.",
      changed: "Views and watch time grew sharply in 90 days. [From X to Y views.]",
      images: [
        { src: "", alt: "Video thumbnail", ratio: "16 / 9" },
        { src: "", alt: "Series still", ratio: "16 / 9" },
      ] as Picture[],
    },
    {
      id: "sub-brands",
      label: "Sub-brands",
      title: "Positioning Ravlexo and Vueria",
      why: "[What each sub-brand needed.]",
      how: "Developed social media positioning for Ravlexo and wrote employee-generated content scripts for Vueria.",
      changed: "[Launch, first posts, reception.]",
      images: [
        { src: "", alt: "Ravlexo visual", ratio: "1 / 1" },
        { src: "", alt: "Vueria script or still", ratio: "9 / 16" },
      ] as Picture[],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillsPage = {
  kicker: "what i bring",
  title: "Six sides of the same job.",
  intro:
    "Social media is customer care, content, production, data and a bit of algorithm-reading. Here is what I bring to each.",
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiencePage = {
  kicker: "experience",
  title: "Five years in social, with a product detour.",
  intro:
    "Every role, in full. Social and content work first, with the product years that taught me how digital things get built.",
};

export const experience = [
  {
    role: "Marketing Specialist",
    company: "Eva Commerce",
    period: "Jul 2026 – [end]",
    location: "Remote",
    tag: "Brand content",
    bullets: [
      "Launched and ran the Connected Commerce podcast end to end: guest outreach, scripting, editing and distribution across YouTube, Shorts, Spotify, Instagram and LinkedIn",
      "Rebuilt the Instagram strategy with Reels, a daily posting cadence and branded Story Highlights",
      "Grew the LinkedIn company page, wrote the company newsletter and designed a CEO amplification strategy",
      "Reactivated the YouTube channel; filmed, edited and produced the Marketplace Monday video series in CapCut",
      "Built social media brand positioning for Ravlexo and wrote employee-generated content scripts for Vueria",
      "Ran the client case study and testimonial pipeline, and partnership outreach to ecommerce agencies",
      "Designed carousels and blog visuals in Canva, and created images and video with AI tools",
      "Tracked LinkedIn, Instagram and YouTube in monthly reports, moving YouTube reporting to an API-based pipeline",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Invora",
    period: "Apr 2026 – Jul 2026",
    location: "Remote",
    tag: "Product",
    bullets: [
      "Built an enterprise SaaS product with React, Redux Toolkit, Next.js and TypeScript",
      "Designed the product's UX and UI with user-centred, accessible decisions",
      "Audited API endpoints against UI needs and tracked gaps with the backend team in Notion",
    ],
  },
  {
    role: "Full-Stack Web Developer Intern",
    company: "JuniusTech",
    period: "Jan 2026 – Mar 2026",
    location: "Remote",
    tag: "Product",
    bullets: [
      "Worked in an Agile team with daily standups, sprint planning and code reviews",
      "Built React, TypeScript and Tailwind interfaces, and NestJS and MongoDB API modules for an online therapy platform",
    ],
  },
  {
    role: "Social Media Customer Relations Specialist",
    company: "Turkcell Global Bilgi · SunExpress Airlines",
    period: "Oct 2021 – Feb 2025",
    location: "İzmir, Türkiye",
    tag: "Customer relations",
    bullets: [
      "Managed and answered customer conversations across Instagram, X and Facebook",
      "Resolved customer issues in public channels with clear, calm troubleshooting",
      "Kept SunExpress social content fresh and aligned with current trends",
      "Monitored brand and competitor trends to give B2B clients strategic insight",
      "Prepared weekly KPI reports: engagement, audience demographics and sentiment",
      "Joined B2B meetings on CRM solutions, sales personas and social selling",
    ],
  },
];

export const education = [
  {
    period: "Sep 2025 – Apr 2026",
    degree: "Full-Stack Web Developer Bootcamp",
    school: "GoIT Global",
  },
  {
    period: "Jun – Aug 2024",
    degree: "Digital Marketing Bootcamp",
    school: "Digital Hub",
  },
  {
    period: "2014 – 2019",
    degree: "BA Sociology (English)",
    school: "İzmir University of Economics · Full scholarship",
  },
];

export const certificates = [
  "Power of Storytelling · Neoskola",
  "Meta Business 101 · Digital Hub",
  "Digital Marketing · Digital Hub",
  "McKinsey Forward Program",
  "Understanding JIRA · Udemy",
];

export const languages = ["Turkish · Native", "English · Advanced"];

/* ------------------------------------------------------------------ */
/* Dev projects (footer link only)                                     */
/* ------------------------------------------------------------------ */

export const devPage = {
  kicker: "the product side",
  title: "I also speak developer.",
  intro:
    "A year of React, TypeScript and Next.js taught me how digital products are built. That helps me work with product and tech teams as a marketer.",
};

export const projects = [
  {
    title: "Psychologists Services",
    role: "Solo",
    period: "May 2026",
    summary: "Therapist discovery & booking · Next.js · Firebase · Zustand",
    github: "https://github.com/halenurgurel/psychologists-services",
    live: "https://hales-psychologist-services.vercel.app/",
    image: "/screenshots/psy1.png",
  },
  {
    title: "Travel Trucks",
    role: "Solo",
    period: "Apr 2026",
    summary: "Camper van rental · React · Redux Toolkit · React Router",
    github: "https://github.com/halenurgurel/travel-trucks",
    live: "https://halenur-gurel-travel-trucks.vercel.app/",
    image: "/screenshots/travel-trucks1.png",
  },
  {
    title: "CinePink",
    role: "Solo",
    period: "2026",
    summary: "Movie discovery · React · Firebase · TMDB API",
    github: "https://github.com/halenurgurel/cinepink",
    live: "https://cinepink.vercel.app/",
    image: "/screenshots/cinepink1.png",
  },
  {
    title: "Slim Mom",
    role: "Team lead",
    period: "2026",
    summary: "Calorie tracker · React · Node.js · MongoDB",
    github: "https://github.com/halenurgurel/slim-moms",
    live: "https://goit-slim-moms.vercel.app/",
    image: "/screenshots/slim-mom1.png",
  },
  {
    title: "Money Guard",
    role: "Team lead of 8",
    period: "2026",
    summary: "Personal finance tracker · React · Redux · Chart.js",
    github: "https://github.com/halenurgurel/money-guard",
    live: "https://goit-react-money-guard.vercel.app/",
    image: "/screenshots/money-guard1.png",
  },
  {
    title: "Cinemania",
    role: "Scrum master",
    period: "2026",
    summary: "Movie search · Vanilla JS · Vite",
    github: "https://github.com/halenurgurel/cinemania",
    live: "https://january-javascript-project.github.io/cinemania/",
    image: "/screenshots/cinemania1.png",
  },
];
