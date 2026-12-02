export type BlogCategory =
  | "Design"
  | "Technology"
  | "Travel"
  | "Lifestyle"
  | "Wellness";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  author: {
    name: string;
    role: string;
    initials: string;
    bg: string;
  };
  content: {
    heading?: string;
    paragraphs: string[];
    quote?: string;
  }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Design",
  "Technology",
  "Travel",
  "Lifestyle",
  "Wellness",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "quiet-architecture-of-calm-digital-interfaces",
    title: "The Quiet Architecture of Calm Digital Interfaces",
    description:
      "How generous whitespace, tactile pill surfaces, and muted natural palettes turn busy web apps into serene reading spaces.",
    category: "Design",
    date: "Dec 02, 2026",
    readTime: "6 min read",
    image: "/images/blog-design.jpg",
    featured: true,
    author: {
      name: "Nadia Rahman",
      role: "Design Editor",
      initials: "NR",
      bg: "#7C9F8B",
    },
    content: [
      {
        paragraphs: [
          "Modern digital products rarely suffer from a lack of features; they suffer from a lack of breathing room. When every card shouts for attention with heavy shadows and saturated gradients, readers experience visual fatigue before absorbing a single sentence.",
          "Across contemporary editorial design, a quieter language has emerged. Inspired by Nordic print studios and tactile hardware, calm interfaces rely on soft rounded containers, deliberate contrast between crisp white paper and deep charcoal actions, and restrained sage or mineral accents.",
        ],
        quote:
          "Whitespace is not empty canvas — it is the pacing mechanism that lets ideas settle.",
      },
      {
        heading: "Designing with Tactile Rhythm",
        paragraphs: [
          "Notice how pill-shaped navigation controls and frosted glass overlays echo physical stationery. Instead of rigid rectangular dividers, gentle corner radii guide the eye fluidly from hero photography into structured editorial grids.",
          "Pair high-contrast typography with subtle micro-interactions: a smooth arrow rotation on hover, an instant filter transition, and clear hierarchy between category badges, headlines, and publication dates.",
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "edge-first-web-architecture-in-practice",
    title: "Edge-First Web Architecture in Modern Full-Stack Apps",
    description:
      "Practical patterns for pairing Next.js Server Components with smart caching and crisp responsive layouts that load in milliseconds.",
    category: "Technology",
    date: "Nov 29, 2026",
    readTime: "7 min read",
    image: "/images/blog-tech.jpg",
    featured: true,
    author: {
      name: "Tariq Hasan",
      role: "Staff Engineer",
      initials: "TH",
      bg: "#1F2937",
    },
    content: [
      {
        paragraphs: [
          "Speed shapes trust. Readers decide within the first second whether an editorial publication feels effortless or sluggish. Combining static pre-rendering with granular client islands lets content arrive instantly while preserving rich interactivity.",
          "With Tailwind CSS utility tokens and Next.js App Router, teams can ship cohesive multi-route blogs without bloated runtime style sheets or layout shifts.",
        ],
        quote:
          "Performance is a design material, every bit as visible to readers as typography or photography.",
      },
      {
        heading: "Keeping State Where It Belongs",
        paragraphs: [
          "Reserve client state for live search bars, category tabs, and newsletter forms. Keep article content, metadata, and structured routes server-rendered so search engines and readers alike get immediate HTML.",
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "dawn-trails-across-the-misty-nordic-ridges",
    title: "Dawn Trails Across the Misty Alpine Ridges",
    description:
      "A field journal from five days traversing high-altitude pine valleys, quiet mountain huts, and untracked morning snow.",
    category: "Travel",
    date: "Nov 25, 2026",
    readTime: "5 min read",
    image: "/images/blog-travel.jpg",
    featured: true,
    author: {
      name: "Elena Vance",
      role: "Field Correspondent",
      initials: "EV",
      bg: "#4E6E5D",
    },
    content: [
      {
        paragraphs: [
          "At five-thirty in the morning, the valley still holds the night's slate-blue stillness. Only the crunch of boots on frost and the distant rush of meltwater break the quiet as golden light crests the eastern ridge.",
          "Traveling slowly through mountain terrain teaches a different cadence of observation. Without constant connectivity, every bend in the trail becomes memorable: weathered timber markers, low clouds drifting between pines, and the warmth of a thermos shared on a windswept pass.",
        ],
        quote:
          "You do not conquer a mountain ridge; you simply match your stride to its weather.",
      },
      {
        heading: "Packing Light for Cold Mornings",
        paragraphs: [
          "Three breathable merino layers, a windproof shell, and a compact film camera were all we needed across forty kilometers of ridge trails. Less gear leaves more mental space for the landscape itself.",
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "slow-morning-rituals-for-creative-clarity",
    title: "Slow Morning Rituals for Deep Creative Clarity",
    description:
      "Why replacing the first thirty minutes of notifications with analog reading, warm espresso, and quiet reflection transforms your workday.",
    category: "Lifestyle",
    date: "Nov 21, 2026",
    readTime: "4 min read",
    image: "/images/blog-lifestyle.jpg",
    featured: true,
    author: {
      name: "Sadia Karim",
      role: "Culture Writer",
      initials: "SK",
      bg: "#6B7280",
    },
    content: [
      {
        paragraphs: [
          "Most creative burnout begins before breakfast. Reaching straight for an inbox hands your morning's attention to someone else's priorities before you have formed a single original thought.",
          "Creating a thirty-minute analog buffer—pouring coffee, opening a notebook or print essay beside natural daylight—lets your mind surface long-horizon ideas instead of reactive fragments.",
        ],
        quote:
          "Protect the first hour of daylight, and the rest of the studio day aligns around it.",
      },
      {
        heading: "Designing a Distraction-Free Corner",
        paragraphs: [
          "You don't need an entire studio room. A single sunlit table cleared of cables, paired with one physical notebook and a reliable mug, signals to your brain that this space belongs to unhurried thinking.",
        ],
      },
    ],
  },
  {
    id: "5",
    slug: "cold-water-horizons-and-mindful-endurance",
    title: "Cold Water Horizons and Mindful Endurance",
    description:
      "Lessons in breathwork, patience, and mental resilience learned from dawn surf sessions along misty northern coastlines.",
    category: "Wellness",
    date: "Nov 17, 2026",
    readTime: "5 min read",
    image: "/images/blog-wellness.jpg",
    author: {
      name: "Arif Chowdhury",
      role: "Wellness Contributor",
      initials: "AC",
      bg: "#3B5E4C",
    },
    content: [
      {
        paragraphs: [
          "Paddling out into chill morning swells strips away every abstraction. When cold ocean spray meets your face, your breathing becomes immediate, rhythmic, and honest.",
          "Endurance sports and outdoor water rituals share a surprising link with creative problem-solving: both ask you to stay relaxed inside discomfort and read subtle shifts in momentum before reacting.",
        ],
      },
      {
        heading: "Rhythm Over Force",
        paragraphs: [
          "Seasoned surfers rarely fight every wave. They conserve energy, scan the horizon, and commit fully when the right set arrives—a philosophy that carries effortlessly back to studio work.",
        ],
      },
    ],
  },
  {
    id: "6",
    slug: "typography-systems-that-scale-across-screens",
    title: "Typography Systems That Scale Across Every Screen",
    description:
      "A practical guide to fluid display headings, crisp reading measures, and harmonious font pairing in Tailwind CSS.",
    category: "Design",
    date: "Nov 12, 2026",
    readTime: "6 min read",
    image: "/images/hero-bg.jpg",
    author: {
      name: "Nadia Rahman",
      role: "Design Editor",
      initials: "NR",
      bg: "#7C9F8B",
    },
    content: [
      {
        paragraphs: [
          "Great editorial typography feels invisible until it's missing. From compact smartphone viewports to wide desktop monitors, line lengths between 60 and 75 characters preserve effortless eye tracking.",
          "Using tight letter-spacing on bold geometric headings alongside relaxed line-height on body prose creates unmistakable authority without sacrificing warmth.",
        ],
      },
    ],
  },
  {
    id: "7",
    slug: "building-local-first-notes-with-web-standards",
    title: "Building Local-First Reading Lists with Web Standards",
    description:
      "Exploring resilient browser storage, keyboard-first search bars, and zero-latency filtering for content-heavy web apps.",
    category: "Technology",
    date: "Nov 08, 2026",
    readTime: "5 min read",
    image: "/images/blog-tech.jpg",
    author: {
      name: "Tariq Hasan",
      role: "Staff Engineer",
      initials: "TH",
      bg: "#1F2937",
    },
    content: [
      {
        paragraphs: [
          "Readers love instantaneous search and category switching. Rather than waiting on heavy round-trips for small editorial catalogs, client-side filtering synced with URL query parameters delivers instant feedback and shareable links.",
        ],
      },
    ],
  },
  {
    id: "8",
    slug: "micro-adventures-for-busy-city-weekends",
    title: "Micro-Adventures for Busy City Weekends",
    description:
      "How a forty-eight-hour reset in nearby pine forests and coastal trails restores focus without long-haul flights.",
    category: "Travel",
    date: "Nov 03, 2026",
    readTime: "4 min read",
    image: "/images/blog-travel.jpg",
    author: {
      name: "Elena Vance",
      role: "Field Correspondent",
      initials: "EV",
      bg: "#4E6E5D",
    },
    content: [
      {
        paragraphs: [
          "You don't need two weeks of vacation to feel restored. Catching the earliest train out of the city on Saturday morning and spending one night beneath evergreens resets your internal clock remarkably fast.",
        ],
      },
    ],
  },
];

export const EDITORIAL_TEAM = [
  {
    name: "Nadia Rahman",
    role: "Design Editor",
    bio: "Writes on calm interfaces, spatial typography, and minimalist visual systems.",
    image: "/images/blog-design.jpg",
    articles: 18,
  },
  {
    name: "Tariq Hasan",
    role: "Technology Lead",
    bio: "Explores Next.js architecture, web performance, and resilient engineering.",
    image: "/images/blog-tech.jpg",
    articles: 24,
  },
  {
    name: "Elena Vance",
    role: "Travel Correspondent",
    bio: "Documents slow journeys across alpine trails, coastal towns, and wild valleys.",
    image: "/images/blog-travel.jpg",
    articles: 15,
  },
  {
    name: "Sadia Karim",
    role: "Lifestyle & Wellness",
    bio: "Covers mindful routines, outdoor endurance, and modern studio culture.",
    image: "/images/blog-lifestyle.jpg",
    articles: 21,
  },
];
