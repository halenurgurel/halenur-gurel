/*
 * All site copy lives here. Pages only read from this file.
 *
 * Pictures and videos live in /public/images/... and are referenced as
 * "/images/...". Optional fields: if a text is "" or a list is empty, that
 * part of the page is hidden.
 */

export type Tone = "coral" | "navy" | "paper" | "sand";

export type Media = { src: string; alt: string };

export type Video = {
  src: string;
  poster: string;
  label: string;
};

export type Slide = { src: string; alt: string };

/* Instagram accounts shown on the reel screens. */
const IG_HALE = { account: "itshalegurel", avatar: "/images/ig/hale.png", verified: true, follow: false };
const IG_EVA = { account: "eva_commerce", avatar: "/images/ig/eva.png", verified: false, follow: true };
const IG_SUN = { account: "sunexpress", avatar: "/images/ig/sunexpress.png", verified: true, follow: true };

export const site = {
  name: "Halenur Gurel",
  shortName: "HALENUR GUREL",
  location: "İzmir",
  // Put your CV in /public (e.g. /public/halenur-gurel-cv.pdf) and set the path here.
  // While this is empty, every "Download CV" button stays hidden.
  cvUrl: "/Halenur-Gurel-CV.pdf",
};

export const contact = {
  email: "halenur.gurel@hotmail.com",
  linkedin: "https://www.linkedin.com/in/halenurgurel/",
  instagram: "https://instagram.com/itshalegurel",
  tiktok: "https://tiktok.com/@itshalegurel",
  youtube: "https://youtube.com/@itshalegurel",
  creatorSite: "https://itshalegurel.vercel.app",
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
  title: "Let's grow your brand's social media together.",
};

/* Small interface texts: buttons, labels, page titles in the browser tab. */
export const ui = {
  social: {
    email: "Email me",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    tiktok: "TikTok",
    youtube: "YouTube",
    github: "GitHub",
  },
  langSwitch: { label: "TR", title: "Türkçe" },
  meta: {
    siteTitle: "Halenur Gurel · Social media and content specialist",
    description:
      "Social media and content specialist: customer relations, brand content, data and my own creator channels.",
    locale: "en_US",
    journey: "My journey",
    work: "Work",
    myChannels: "Content creator",
    brandContent: "Eva Commerce brand content",
    customerRelations: "SunExpress customer relations",
    skills: "Skills",
    experience: "Experience",
    dev: "Dev projects",
  },
  home: {
    seeMyWork: "See my work ↗",
    downloadCv: "Download CV",
    readJourney: "Read the full journey →",
    allWork: "All work →",
    learningTitle: "Always learning",
    learningNote: "courses, bootcamps, certificates",
  },
  journey: {
    chapter: "Chapter {n}",
    gave: "What it gave me: ",
    nextLabel: "Next",
    nextTitle: "See the work",
  },
  next: "Next",
  backTo: "Back to",
  allWork: "All work",
  madeFor: "Made for",
  theHook: "The hook",
  whyItWorked: "Why it worked",
  swipe: "Swipe for {n} slides →",
  seeInPractice: "See it in practice →",
  downloadCv: "Download CV",
  roles: "Roles",
  certificates: "Certificates",
  languages: "Languages",
  education: "Education",
  live: "Live ↗",
  github: "GitHub ↗",
  screenshot: "screenshot",
  carousel: {
    previous: "Previous slide",
    next: "Next slide",
    of: "of",
    goTo: "Go to slide",
  },
  reel: {
    follow: "Follow",
    addComment: "Add a comment…",
    play: "Play",
    pause: "Pause",
    soundOn: "Turn sound on",
    soundOff: "Turn sound off",
  },
};

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const home = {
  hello: "Hi, I'm Hale.",
  title: "Social media, from the comment box to the content plan.",
  intro:
    "Social media and content specialist. From an airline's DMs to a B2B brand's every channel to my own creator accounts, I make **content people save and share**.",
  sayHi: "or say hi:",
  photo: { src: "/halenur-gurel.jpg", alt: "Portrait of Halenur Gurel" },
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
      title: "Content strategy & management",
      text: "Planning calendars, writing scripts and running brand channels from idea to published post.",
      href: "/skills",
    },
    {
      title: "Brand reputation & customer relations",
      text: "3+ years managing SunExpress Airlines' reputation on Instagram, X and Facebook, keeping customer satisfaction high in public.",
      href: "/work/customer-relations",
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
      text: "Studying which formats grow organically and what creators in every category do. Social media is a psychology game: win the first 3 seconds.",
      href: "/skills",
    },
    {
      title: "Content Creator on Instagram, TikTok and YouTube",
      text: "Testing formats, hooks and edits on my own channels, within my own category.",
      href: "/work/my-channels",
    },
  ],
  journeyTitle: "My journey",
  journeyIntro:
    "Sociology taught me how people behave. Customer relations taught me how they talk to brands. Content taught me how to reach them, and code taught me how products are built.",
  workTitle: "Selected work",
};

/* The six skill pillars on the Skills page. */
export const pillars = [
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
    title: "Brand reputation & customer relations",
    long: "3+ years managing SunExpress Airlines' reputation on Instagram, X and Facebook, keeping customer satisfaction high in public.",
    tags: [
      "Inbox and comment management",
      "Crisis-aware replies",
      "Sentiment tracking",
      "CRM and sales personas",
    ],
    href: "/work/customer-relations",
  },
  {
    title: "Video & podcast production",
    long: "Shooting, editing and cutting one recording into many pieces.",
    tags: [
      "Short & long form editing",
      "CapCut",
      "Podcast production end to end",
      "Canva carousels & visuals",
      "AI video & image tools (Higgsfield, Sora, Veo3)",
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
    long: "Studying which formats grow organically and what creators in every category do. Social media is a psychology game: win the first 3 seconds.",
    tags: [
      "Trend & competitor monitoring",
      "Organic format research",
      "Instagram & TikTok analytics",
      "Audience psychology",
    ],
    href: "/work/my-channels",
  },
  {
    title: "Content Creator on Instagram, TikTok and YouTube",
    long: "Testing formats, hooks and edits on my own channels, within my own category.",
    tags: [
      "Hook and format testing",
      "Filming & editing",
      "Instagram, TikTok, YouTube",
      "Claude & GPT Image",
    ],
    href: "/work/my-channels",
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
    text: "100% merit scholarship. Social research methods, consumer behaviour and how groups make decisions.",
    gave: "why people do what they do",
    image: { src: "/images/journey/campus.jpg", alt: "Graduation day", position: "center 30%", wide: false },
  },
  {
    period: "2021 – 2025",
    short: "2021–25",
    title: "Where it all started",
    where: "Social Media Customer Relations, Turkcell Global Bilgi for SunExpress Airlines",
    summary: "Social media customer relations for SunExpress Airlines.",
    text: "Three and a half years in an airline's Instagram, X and Facebook inbox: solving problems in public, updating content, tracking competitors and reporting KPIs every week.",
    gave: "how people talk to brands",
    image: { src: "/images/journey/work.jpg", alt: "At work for SunExpress", position: "center 30%", wide: false },
  },
  {
    period: "2024",
    short: "2024",
    title: "Learning the craft",
    where: "Digital Marketing Bootcamp, Digital Hub",
    summary:
      "Digital Marketing Bootcamp: SEO, Meta Business, Social Media and Influencer Marketing.",
    text: "^^What I learned^^\nPerformance marketing on Meta, SEO with Semrush and Google Analytics, Social Media Marketing, Influencer Marketing and Viral Content Strategy.",
    gave: "the marketing toolbox",
    image: { src: "/images/journey/bootcamp.jpg", alt: "Digital Marketing Bootcamp certificate", position: "center", wide: true },
  },
  {
    period: "2025 – 2026",
    short: "2025–26",
    title: "Learning to code",
    where: "Full-Stack Web Developer Bootcamp, GoIT",
    summary: "Full-Stack bootcamp at GoIT: React, TypeScript, Next.js and Node.js.",
    text: "React, TypeScript, Next.js and Node.js, with team projects run as Agile sprints: standups, code reviews and shared deadlines.",
    gave: "how to think in systems",
    image: { src: "/images/journey/coding.jpg", alt: "My coding setup", position: "center 55%", wide: false },
  },
  {
    period: "Jan – Jul 2026",
    short: "Jan–Jul 26",
    title: "Building products",
    where: "Front-End Developer, JuniusTech and Invora",
    summary: "Front-end developer at JuniusTech and Invora. I learned how products are built.",
    text: "Interfaces for an online therapy platform at JuniusTech, then an enterprise SaaS product at Invora. React, Next.js and TypeScript, UX and UI decisions, and close work with backend teams.",
    gave: "how products get built and shipped",
    image: { src: "/images/journey/frontend.jpg", alt: "At my desk as a front-end developer", position: "center", wide: false },
  },
  {
    period: "2026",
    short: "2026",
    title: "Running brand channels",
    where: "Marketing Specialist, Eva Commerce",
    summary: "Marketing Specialist: podcast, video and brand social for an ecommerce group.",
    text: "A podcast from zero, Reels, LinkedIn and YouTube, two sub-brands, and monthly reports built on the data.",
    gave: "putting it all together",
    image: { src: "/images/journey/filming.jpg", alt: "Selfie while filming", position: "center 30%", wide: false },
  },
  {
    period: "Dec 2025 – now",
    short: "Dec 25 – now",
    title: "Creating my own content",
    where: "itshalegurel on Instagram, TikTok and YouTube",
    summary: "Content creator on Instagram, TikTok and YouTube.",
    text: "Content for Instagram, TikTok and YouTube since December 2025. I test formats, hooks and edits within my own category and learn what holds an audience.",
    gave: "what works, first-hand",
    image: { src: "/images/journey/creator.jpg", alt: "Shooting creator content", position: "center 35%", wide: false },
  },
];

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export const workPage = {
  kicker: "selected work",
  title: "From my own channels to a brand's whole voice.",
};

/* Work cards, newest first. Used on Home (short) and the Work page (long). */
export const workCards = [
  {
    href: "/work/my-channels",
    tone: "coral" as Tone,
    label: "Content Creator",
    longLabel: "Content Creator · Dec 2025 – now",
    title: "Content that solves a problem gets shared",
    teaser: "A beauty channel with 17.6M Instagram views in 2026.",
    description:
      "A beauty channel on manicure, makeup and skincare. 17.6M views on Instagram in 2026. Three of the posts broken down, plus what I've learned about getting a post shown to more people.",
    cta: "See the work →",
    visual: {
      kind: "phone" as const,
      background: "#8F3322",
      images: [{ src: "/images/work/instagram-profile.jpg", alt: "itshalegurel Instagram profile" }],
    },
  },
  {
    href: "/work/brand-content",
    tone: "paper" as Tone,
    label: "Marketing · Eva Commerce",
    longLabel: "Marketing · Eva Commerce · 2026",
    title: "Building a B2B brand's voice across every channel",
    teaser: "Why we made each format and how I shot and edited it.",
    description: "Why we made each format, how I shot and edited it, and what changed.",
    cta: "See the work →",
    visual: {
      kind: "contain" as const,
      background: "#FFFFFF",
      images: [{ src: "/images/work/eva-accelerate.jpg", alt: "Eva Commerce at Amazon Accelerate 2026 post" }],
    },
  },
  {
    href: "/dev",
    tone: "sand" as Tone,
    label: "Front-end developer",
    longLabel: "Front-end developer · JuniusTech & Invora · Jan – Jul 2026",
    title: "Building products with React and Next.js",
    teaser: "Seven months at JuniusTech and Invora, and the projects I built along the way.",
    description:
      "Seven months at JuniusTech and Invora, and the six projects I built along the way, from a calorie tracker to a therapist booking app.",
    cta: "See the projects →",
    visual: {
      kind: "screens" as const,
      background: "#D6CCB9",
      images: [
        { src: "/screenshots/slim-mom1.png", alt: "Slim Mom project" },
        { src: "/screenshots/money-guard1.png", alt: "Money Guard project" },
      ],
    },
  },
  {
    href: "/work/customer-relations",
    tone: "navy" as Tone,
    label: "Customer relations · SunExpress",
    longLabel: "Customer relations · SunExpress Airlines · 2021 – 2025",
    title: "Managing an airline's reputation on social",
    teaser:
      "Where it all started: social customer care for SunExpress, trend ideas for the feed, and our response to the 2023 earthquake.",
    description:
      "Where it all started. Three and a half years looking after SunExpress Airlines' brand reputation with my team, plus two things we're proud of: trend research for the marketing team and our response to the 2023 earthquake.",
    cta: "See the work →",
    visual: {
      kind: "photo" as const,
      background: "#2C3A5C",
      images: [{ src: "/images/work/sunexpress-flag.jpg", alt: "SunExpress flag on the customer relations desk" }],
    },
  },
];

/* ---------- Case study: my own channels ---------- */

export const myChannels = {
  kicker: "content creator · itshalegurel",
  title: "Content that solves a problem gets shared.",
  intro:
    "Over a year of growing itshalegurel on Instagram, TikTok and YouTube: what I post, who it's for, and what the numbers taught me.",
  stats: [
    { value: "6.5K", label: "Instagram followers" },
    { value: "17.6M", label: "Instagram views in 2026" },
    { value: "3M", label: "YouTube views" },
    { value: "102K", label: "TikTok likes" },
    { value: "12+", label: "Months creating" },
  ],
  profileTitle: "The profile today",
  profileText:
    "A beauty channel built around manicure, makeup and skincare. Every post is a small test: a hook, a format, and a reason to **stop scrolling**.",
  creatorPortfolio: {
    note: "my creator portfolio",
    title: "Take a look at my content creator portfolio",
    button: "Visit the site ↗",
  },
  profileImage: { src: "/images/work/instagram-profile.jpg", alt: "itshalegurel Instagram profile" },
  audiencesTitle: "Who I make content for",
  audiencesIntro:
    "Every post either solves a problem or teaches something, and I design it around what the viewer gets out of it. When someone finds the answer to their own problem in a post, they **save it**, **share it**, and it spreads.",
  audiences: [
    {
      title: "Manicure & nail care",
      text: "For people who want to try new colours and keep their nails healthy.",
      points: [
        "Trying eye-catching and newly released polishes",
        "Comparing similar shades of one colour, from reds to blues, so viewers can see which tone suits them",
        "Matching each nail problem to a fix: a 4-step buffer for smooth nails, cuticle oil for brittle nails, strengtheners for thin nails",
        "Tips that make polish last: thin coats, sealing the edges, a durable top coat",
      ],
    },
    {
      title: "Makeup",
      text: "For people who want to know if a product is worth it before they buy.",
      points: [
        "Testing viral products, so viewers see an honest review before they buy",
        "Makeup hacks, from long-lasting lip combos to colourful looks",
        "Side-by-side comparisons of similar products",
      ],
    },
    {
      title: "Skincare",
      text: "For people who want skin that looks good with or without makeup.",
      points: [
        "Skincare tricks that help makeup sit better",
        "What I did to take my skin from acne-prone to smooth",
        "My skincare routines",
      ],
    },
  ],
  postsTitle: "Post breakdowns",
  postsNote: "who it was for, and why it landed",
  posts: [
    {
      title: "5 summer nail polishes",
      video: { src: "/images/work/creator/reel01.mp4", poster: "/images/work/creator/reel01.jpg", label: "5 summer nail polishes Reel", ig: { ...IG_HALE, caption: "5 tane olayyy niteliğinde Pastel marka yaz ...", music: "manifest, Ajda Pekkan", counts: ["15.4K", "187", "648", "27K", "29.8K"] } },
      madeFor: "People looking for new polish colours to wear this summer",
      hook: "“5 summer nail polishes”, with every shade already on screen",
      whyItWorked:
        "I showed all five polishes up front, on my nails and on the brush. Viewers stayed to the end to learn each shade's number.",
      results: [
        { value: "1.7M", label: "Views" },
        { value: "15.4K", label: "Likes" },
        { value: "29.9K", label: "Saves" },
        { value: "27K", label: "Shares" },
      ],
      links: [{ label: "See it on Instagram ↗", href: "https://www.instagram.com/p/DYhlcI2sEWv/" }],
    },
    {
      title: "Light polish picks for back to school",
      video: { src: "/images/work/creator/reel02.mp4", poster: "/images/work/creator/reel02.jpg", label: "Light polish picks Reel", ig: { ...IG_HALE, caption: "Abla okulda sürebileceğim açık renkli oje ...", music: "", counts: ["17.4K", "96", "580", "18.4K", "40.6K"] } },
      madeFor: "People heading back to school or work who want a light, clean polish",
      hook: "Text: “5 light polishes you can wear to school”. Visual: every bottle held up to the camera",
      whyItWorked:
        "A side-by-side of light shades for people who want nails that look clean and natural. It spoke to exactly that need, and over 40K people saved it.",
      results: [
        { value: "1.2M", label: "Views" },
        { value: "17.4K", label: "Likes" },
        { value: "40.6K", label: "Saves" },
        { value: "18.3K", label: "Shares" },
      ],
      links: [{ label: "See it on Instagram ↗", href: "https://www.instagram.com/p/DdMlopssOEx/" }],
    },
    {
      title: "LYKD's viral highlighter",
      video: { src: "/images/work/creator/reel03.mp4", poster: "/images/work/creator/reel03.jpg", label: "LYKD highlighter review Reel", ig: { ...IG_HALE, caption: "Lykd’ın cam gibi aydınlatan viral highlighter’ı ...", music: "", counts: ["1,806", "26", "23", "1,828", "3,155"] } },
      madeFor: "People who want to see a viral product tried before they buy it",
      hook: "Text: “LYKD's viral highlighter”, with the product in hand from the first second",
      whyItWorked:
        "The product was already viral, so people curious about it wanted to see someone try it. A simple review grew past 100K views and reached the retailer selling it, who asked to repost it on their own TikTok.",
      results: [
        { value: "157K", label: "Views" },
        { value: "1.8K", label: "Likes" },
        { value: "3.1K", label: "Saves" },
        { value: "1.8K", label: "Shares" },
      ],
      links: [
        { label: "See it on Instagram ↗", href: "https://www.instagram.com/p/DfnBQftsr23/" },
        {
          label: "See the retailer's repost on TikTok ↗",
          href: "https://www.tiktok.com/@gratistr/video/7713920853964115221",
        },
      ],
    },
  ],
  algorithmsTitle: "What I've learned about the social media algorithms",
  algorithmsIntro: "",
  lessons: [
    {
      title: "Know the viewer's psychology",
      text: "Understanding what my audience worries about and wants shapes every script. Vertical content has to be built around a problem and its solution.",
    },
    {
      title: "Win the first 3 seconds",
      text: "In the first 3 seconds the viewer has to see what they will get from the video, told in the most attention-grabbing way.",
    },
    {
      title: "Hook with words, voice or visuals",
      text: "A written, spoken or visual hook is what makes someone stop scrolling and stay.",
    },
    {
      title: "Deliver, then earn the save",
      text: "After the hook, the post has to give the answer it promised. If people find it valuable enough to save or send to a friend, it gets shown to more people.",
    },
  ],
  hooksTitle: "Hooks that keep people watching",
  hooks: [
    "“If you want to …, you should (never) …”",
    "“You're doing … and still not seeing results, because …”",
    "“Check these 3 things before you …”",
    "“5 ways to …”",
    "“Everyone says …, but actually it's the opposite.”",
    "“Would you do this if you were me?”",
    "“Am I wrong for thinking this?”",
  ],
  reach: {
    title: "How I get a post shown to more people",
    intro:
      "The algorithm pushes a post further when viewers find it valuable. I build every video to pass these checks:",
    checks: [
      "It holds the viewer in the first 3 seconds.",
      "Users keep watching after the hook.",
      "It takes one problem and carries it through to a solution.",
      "At least half of viewers need to still be watching at the halfway point.",
      "It's valuable enough to save, or to send to someone.",
    ],
    outro: "Likes matter less now. When a post does all of this, it reaches a much wider audience. That comes from **Instagram's CEO Adam Mosseri**.",
    stats: [
      { value: "326K", label: "Saves", highlight: true },
      { value: "173K", label: "Shares", highlight: true },
      { value: "169K", label: "Likes", highlight: false },
    ],
    note: "My Instagram in 2026: people **saved and shared** my posts more often than they liked them.",
  },
  upToDate: {
    label: "Instagram · staying up to date",
    text: "I follow Instagram's CEO Adam Mosseri very closely. Algorithm changes and tips show up on his account first, and his Friday Q&As in Stories and his Voice Notes channel teach me a lot about how the Instagram algorithm works.",
    link: { label: "@mosseri on Instagram ↗", href: "https://www.instagram.com/mosseri/" },
  },
};

/* ---------- Case study: brand content (Eva Commerce) ---------- */

export const brandContent = {
  kicker: "marketing · Eva Commerce",
  title: "Building a B2B brand's voice across every channel.",
  intro:
    "What I built for Eva Commerce, an ecommerce services group: why we made each format, and how I made it.",
  facts: [
    { label: "Role", value: "Marketing Specialist" },
    { label: "Company", value: "Eva Commerce" },
    { label: "When", value: "Jul 2026 – Nov 2026" },
    { label: "Tools", value: "CapCut · Canva · Notion · AI tools" },
  ],
  podcast: {
    kicker: "01 · Podcast · YouTube, Instagram & Spotify",
    title: "Connected Commerce, from zero",
    columns: [
      {
        label: "Why we made it",
        text: "Selling on one marketplace isn't enough. The show is about being on every platform at once, with guests from across ecommerce: sellers, platform CEOs and brand managers.",
      },
      {
        label: "How I made & edited it",
        text: "I edited and published every piece from August to October. For each Reel I found one problem-and-solution moment and cut it to 40–50 seconds, with no pauses or filler.",
      },
      {
        label: "What changed",
        text: "13 episodes, 13 guests. Each guest got a content kit (links, video, cover and a collab link) to share it from their own accounts.",
      },
    ],
    cover: { src: "/images/work/eva/podcast/cover.jpg", alt: "Connected Commerce episode cover", caption: "Episode cover" },
    reel: {
      src: "/images/work/eva/podcast/reel.mp4",
      poster: "/images/work/eva/podcast/reel-poster.jpg",
      label: "Connected Commerce Reel",
      ig: { ...IG_EVA, account: "eva_commerce and arshenyuk.growth", caption: "Your Amazon listing has two audiences now ...", music: "", counts: ["55", "91", "7", "153", "4"] },
      caption: "The Reel",
    },
    highlight: {
      note: "a B2B reel that travelled",
      quote: "“Your Amazon listing has two audiences now: humans and AI.”",
      text: "Eva's CEO and Yuliia Arsheniuk of White Label Agency on writing Amazon listings that both shoppers and AI understand. Posted as a collab with the guest.",
      stats: [
        { value: "17.1K", label: "Views", highlight: true },
        { value: "91", label: "Comments", highlight: true },
        { value: "54", label: "Likes", highlight: false },
      ],
      links: [
        { label: "Watch the full episode on YouTube ↗", href: "https://youtu.be/mNiDR6sa0-c" },
        { label: "See the Reel on Instagram ↗", href: "https://www.instagram.com/reel/DecS3f2CPiw/" },
      ],
    },
  },
  marketplaceMonday: {
    kicker: "02 · Weekly series · YouTube, Reels & carousel",
    title: "Marketplace Monday",
    columns: [
      {
        label: "Why we made it",
        text: "Every Monday, a short recap of what happened in ecommerce the week before: Amazon, Shopify, TikTok Shop, Walmart, Google and Meta.",
      },
      {
        label: "How I made it",
        text: "I named the show, designed its logo, wrote the script and presented it on camera. One episode became a 4–5 minute YouTube video, a one-line-per-platform Reel and a carousel.",
      },
    ],
    youtube: {
      href: "https://youtu.be/McQJeF4S8Xs",
      image: { src: "/images/work/eva/marketplace-monday/youtube.jpg", alt: "Marketplace Monday YouTube episode thumbnail" },
      label: "Watch the episode on YouTube ↗",
    },
    reel: {
      src: "/images/work/eva/marketplace-monday/reel.mp4",
      poster: "",
      label: "Marketplace Monday Reel",
      ig: { ...IG_EVA, caption: "Six platforms. One big shift ...", music: "", counts: ["11", "", "", "", ""] },
      caption: "Reels with one line per platform",
    },
    carousel: {
      caption: "The carousel: swipe for all 9 slides →",
      slides: Array.from({ length: 9 }, (_, i) => ({
        src: `/images/work/eva/marketplace-monday/slide-${i + 1}.jpg`,
        alt: `Marketplace Monday carousel slide ${i + 1}`,
      })),
    },
  },
  bigDealDays: {
    kicker: "03 · Campaign · Carousels",
    title: "Prime Big Deal Days, before and after",
    columns: [
      {
        label: "Why we made it",
        text: "Sellers needed a plan before Amazon's October sale, and proof afterwards that it worked.",
      },
      {
        label: "How I made it",
        text: "I researched and designed all four carousels myself: the plan, two days of real client results, and what to do next.",
      },
    ],
    carousels: [
      { tag: "Before", caption: "A 6-step plan to leave the event with profit.", file: "c1", count: 8 },
      { tag: "Day 1", caption: "Three client stores: up to 3.3× a usual day.", file: "c2", count: 6 },
      { tag: "Day 2", caption: "Two days: up to 2× the week before.", file: "c3", count: 6 },
      { tag: "After", caption: "Five moves for the week after.", file: "c4", count: 7 },
    ].map((c) => ({
      tag: c.tag,
      caption: c.caption,
      slides: Array.from({ length: c.count }, (_, i) => ({
        src: `/images/work/eva/big-deal-days/${c.file}-${i + 1}.jpg`,
        alt: `Prime Big Deal Days ${c.tag.toLowerCase()} carousel slide ${i + 1}`,
      })),
    })),
  },
  accelerate: {
    kicker: "04 · Live event · Reels & post",
    title: "Amazon Accelerate, on the ground",
    columns: [
      {
        label: "Why we made it",
        text: "Eva had Booth #112 at Amazon Accelerate 2026. The content had to bring sellers to the booth and bring the event to everyone who wasn't there.",
      },
      {
        label: "How I made it",
        text: "A teaser before the event, then a post or a Reel from the booth on each day, through to the last day.",
      },
    ],
    items: [
      {
        tag: "Giveaway",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/giveaway.mp4",
        poster: "/images/work/eva/accelerate/giveaway.jpg",
        alt: "Amazon Accelerate ticket giveaway video",
        ig: { ...IG_EVA, caption: "We are heading to Amazon Accelerate 👀 ...", music: "", counts: ["10", "", "", "2", ""] },
        caption: "The $599 ticket giveaway: we took one follower to Accelerate with us. Idea, shoot and edit by me.",
      },
      {
        tag: "Before",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/teaser.mp4",
        poster: "/images/work/eva/accelerate/teaser.jpg",
        alt: "Amazon Accelerate teaser Reel",
        ig: { ...IG_EVA, caption: "We’re heading to Amazon Accelerate, and ...", music: "", counts: ["4", "", "", "", ""] },
        caption: "The Accelerate teaser video",
      },
      {
        tag: "Day 1",
        kind: "image" as const,
        src: "/images/work/eva/accelerate/day-1.jpg",
        poster: "",
        alt: "Amazon Accelerate Day 1 post: come visit Eva at Booth #112",
        caption: "The Day 1 post: come visit us at Booth #112",
      },
      {
        tag: "At the booth",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/booth.mp4",
        poster: "/images/work/eva/accelerate/booth.jpg",
        alt: "Reel from Eva's booth at Amazon Accelerate",
        ig: { ...IG_EVA, caption: "Where are you ...", music: "", counts: ["12", "6", "", "", ""] },
        caption: "What's happening at Booth 112: everyone making bracelets",
      },
      {
        tag: "Last day",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/last-day.mp4",
        poster: "/images/work/eva/accelerate/last-day.jpg",
        alt: "Last day of Amazon Accelerate Reel",
        ig: { ...IG_EVA, caption: "Today is the last day of Amazon Accelerate ...", music: "", counts: ["11", "3", "", "", "1"] },
        caption: "The last day, with a thank-you from our CEO",
      },
    ],
  },
  fullService: {
    kicker: "05 · Service · Carousels",
    title: "I explained the Amazon & Shopify full service",
    columns: [
      {
        label: "Why we made it",
        text: "A full service is hard to picture. Each carousel turns one offer into a few slides a seller can read in a minute.",
      },
      {
        label: "How I made it",
        text: "One carousel per platform: Amazon as one system run by one team, and Shopify through an SEO and AI search checklist.",
      },
    ],
    carousels: [
      {
        tag: "Amazon",
        caption: "Advertising, search, creative, operations and recovery, run as one system.",
        slides: Array.from({ length: 6 }, (_, i) => ({
          src: `/images/work/eva/full-service/amazon-${i + 1}.jpg`,
          alt: `Amazon full-service carousel slide ${i + 1}`,
        })),
      },
      {
        tag: "Shopify",
        caption: "AI search readiness starts with Shopify SEO basics.",
        slides: Array.from({ length: 5 }, (_, i) => ({
          src: `/images/work/eva/full-service/shopify-${i + 1}.jpg`,
          alt: `Shopify SEO and AI search carousel slide ${i + 1}`,
        })),
      },
    ],
  },
};

/* ---------- Case study: customer relations (SunExpress) ---------- */

export const customerRelations = {
  kicker: "Social Media Customer Relations · SunExpress",
  title: "Managing an airline's reputation on social.",
  intro:
    "Where it all started. For three and a half years my team and I looked after SunExpress Airlines' reputation on Instagram, X and Facebook. The role got me hooked on social media, and in summer 2024 I took a [digital marketing bootcamp](/experience) alongside it.",
  photo: { src: "/images/work/sunexpress/hq.jpg", alt: "Hale at SunExpress headquarters", caption: "where it all started" },
  facts: [
    { label: "Role", value: "Social Media Customer Relations Specialist" },
    { label: "Where", value: "Turkcell Global Bilgi for SunExpress" },
    { label: "When", value: "Oct 2021 – Feb 2025" },
    { label: "Channels", value: "Instagram · X · Facebook" },
  ],
  didTitle: "What we did for SunExpress",
  did: [
    "Answered and resolved customer messages on Instagram, X and Facebook, often while the whole timeline was watching",
    "Kept the brand's social content fresh and in line with current trends",
    "Monitored brand and competitor conversations, turning them into insights for B2B clients",
    "Prepared weekly KPI reports: engagement, audience demographics and sentiment",
    "Joined B2B meetings to shape CRM solutions, sales personas and social selling",
  ],
  proudTitle: "Two things we're proud of",
  trends: {
    kicker: "01 · Trend research · Instagram",
    title: "Trends that fed the marketing team",
    columns: [
      {
        label: "Why it mattered",
        text: "A travel feed needs fresh ideas every season, and the customer team sees what people ask for first.",
      },
      {
        label: "What we did",
        text: "We researched what was trending in travel content and brought it to the marketing team as ideas for the SunExpress feed.",
      },
    ],
    reel: {
      src: "/images/work/sunexpress/reel.mp4",
      poster: "/images/work/sunexpress/reel-poster.jpg",
      label: "SunExpress summer destinations Reel",
      ig: { ...IG_SUN, caption: "☀️🌊 Vacation Mode: ON! 🌴✨ ...", music: "", counts: ["86", "5", "", "", "1"] },
      caption: "Reel: summer spots on the Turkish coast",
    },
    posts: [
      { src: "/images/work/sunexpress/moodboard-izmir.jpg", alt: "SunExpress Instagram post: Moodboard Izmir", caption: "Moodboard: İzmir" },
      { src: "/images/work/sunexpress/top-5.jpg", alt: "SunExpress Instagram post: Top 5 bucket list destinations", caption: "Top 5 bucket list destinations" },
      { src: "/images/work/sunexpress/romantic-escapes.jpg", alt: "SunExpress Instagram post: Moodboard Romantic Escapes", caption: "Moodboard: Romantic Escapes" },
    ],
  },
  earthquake: {
    kicker: "02 · Crisis response · 6 February 2023",
    title: "We became a bridge to help after the earthquake",
    columns: [
      {
        label: "Why it mattered",
        text: "After the Kahramanmaraş earthquake, messages flooded in: people needed to change tickets, and many asked for free rescue flights.",
      },
      {
        label: "What we did",
        text: "We passed the flight requests to corporate communications fast so they could act, and pointed people and volunteers abroad who wanted to help to the right places.",
      },
    ],
    posts: [
      { src: "/images/work/sunexpress/quake-1.jpg", alt: "SunExpress post sending condolences after the earthquake", caption: "Day one: condolences to everyone affected" },
      { src: "/images/work/sunexpress/quake-2.jpg", alt: "SunExpress post announcing free flights to and from the earthquake region", caption: "Then: free flights to and from six cities in the region, until 13 February" },
      { src: "/images/work/sunexpress/quake-3.jpg", alt: "Aid boxes being loaded onto a SunExpress plane", caption: "Aid on its way on SunExpress flights" },
    ],
  },
  results: [
    { value: "+100%", label: "Customer loyalty growth, year on year" },
    { value: "+75%", label: "Customer satisfaction" },
    { value: "+80%", label: "User engagement on refreshed content" },
  ],
  resultsNote:
    "Measured monthly and yearly from comment volume and sentiment, likes, and DMs that turned positive.",
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillsPage = {
  kicker: "what i bring",
  title: "Six sides of the same job.",
  intro:
    "Social media is strategy, reputation, production, data, trends and creating. Here is what I bring to each, and where you can see it in practice.",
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
    period: "Jul 2026 – Nov 2026",
    location: "Remote",
    tag: "Brand content",
    bullets: [
      "Launched and ran the Connected Commerce podcast end to end: guest outreach, scripting, editing and distribution across YouTube, Shorts, Spotify, Instagram and LinkedIn",
      "Rebuilt the Instagram strategy with Reels, a daily posting cadence and branded Story Highlights",
      "Grew the LinkedIn company page, wrote the company newsletter and designed a CEO amplification strategy",
      "Reactivated the YouTube channel; filmed, edited and produced the Marketplace Monday video series in CapCut",
      "Built social media brand positioning for Ravlexo and wrote employee-generated content scripts for Vueria",
      "Ran the client case study and testimonial pipeline, and partnership outreach to ecommerce agencies",
      "Wrote SEO-focused blog articles guided by Google Analytics, and kept the community engaged by answering comments quickly",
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
      "Contributed to full-stack features, connecting client-side logic with the wider product structure",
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
/* Dev projects (linked from the "Front-end developer" work card)      */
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
