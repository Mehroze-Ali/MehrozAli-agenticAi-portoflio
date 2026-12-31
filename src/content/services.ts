/* The services wheel. Leave work out where there is no finished project to show; never fill it with an invented one. */

export type Service = {
  name: string;
  line: string;
  items: string[];
  tools: string;
  /** id of a project in projects.ts, or "site" for this website */
  work?: string;
  /** icon path on a 24 by 24 grid */
  icon: string;
  /** extra words the search box understands */
  find: string;
};

export const services: Service[] = [
  {
    name: "AI Solutions",
    line: "Assistants and agents that answer, decide and get things done.",
    items: ["AI agents", "Chatbots", "Voice agents", "Answers from company documents", "AI added to existing apps", "AI consulting"],
    tools: "OpenAI, Gemini, Claude, ElevenLabs",
    work: "support-voice-agent",
    icon: "M12 3L14 10L21 12L14 14L12 21L10 14L3 12L10 10Z",
    find: "gpt llm assistant rag knowledge support call bot",
  },
  {
    name: "Automation",
    line: "The repeated work in your day, done without you.",
    items: ["n8n workflows", "WhatsApp automation", "Booking systems", "Email and lead follow-up", "CRM automation", "Automatic reports"],
    tools: "n8n, Webhooks, Google Calendar API",
    work: "whatsapp-booking-agent",
    icon: "M5 5H10V10H5ZM14 14H19V19H14ZM10 7.5H16.5V14M7.5 10V16.5H14",
    find: "zapier calendar appointment schedule sales",
  },
  {
    name: "Machine Learning and Data",
    line: "Models that see, read, listen and predict.",
    items: ["Custom models", "Image recognition", "Text and sentiment analysis", "Speech to text", "Smart search", "Data analysis"],
    tools: "TensorFlow Lite, Hugging Face, Whisper ASR, Pandas",
    work: "audiotracer-ai",
    icon: "M12 4L20 8L12 12L4 8ZM4 12L12 16L20 12M4 16L12 20L20 16",
    find: "ml vision photo audio transcription prediction classify",
  },
  {
    name: "App Development",
    line: "Phone apps for Android and iOS from one codebase.",
    items: ["Android apps", "iOS apps", "Flutter apps", "Apps with built-in AI", "App redesigns", "App store publishing"],
    tools: "Flutter, Dart, Firebase, Supabase",
    work: "venture-car-renting",
    icon: "M8 3H16C17 3 17.5 3.5 17.5 4.5V19.5C17.5 20.5 17 21 16 21H8C7 21 6.5 20.5 6.5 19.5V4.5C6.5 3.5 7 3 8 3ZM10.5 18H13.5",
    find: "mobile phone iphone play store",
  },
  {
    name: "Software Development",
    line: "Desktop and business systems built around how you work.",
    items: ["ERP systems", "POS and inventory", "Desktop software", "Custom business tools", "First versions for startups"],
    tools: "Java, JavaFX, MariaDB, Python",
    work: "enterprise-erp-system",
    icon: "M4 5H20V16H4ZM9 20H15M12 16V20M9 8.5L7 10.5L9 12.5M15 8.5L17 10.5L15 12.5",
    find: "mvp windows shop stock accounting program",
  },
  {
    name: "Interactive Websites",
    line: "Sites people remember, like the one you are on now.",
    items: ["3D and animated sites", "Portfolios", "Landing pages", "Business websites", "Website redesigns"],
    tools: "Next.js, React, Tailwind CSS",
    work: "site",
    icon: "M4 5H20V19H4ZM4 9H20M7 7H7.1M12 12L17 14L14.8 15L14 17Z",
    find: "web page animation design company",
  },
  {
    name: "Web Apps and Backend",
    line: "The product behind the page: accounts, data and payments.",
    items: ["SaaS products", "Dashboards", "Admin panels", "APIs", "Databases", "Logins and payments"],
    tools: "Next.js, Laravel, PostgreSQL, Supabase",
    work: "tickettriage-ai",
    icon: "M5 6C5 3 19 3 19 6V18C19 21 5 21 5 18ZM5 6C5 9 19 9 19 6M5 12C5 15 19 15 19 12",
    find: "server platform portal stripe auth",
  },
  {
    name: "E-commerce",
    line: "Online stores that sell and look after themselves.",
    items: ["Shopify stores", "Store AI agents", "Product and inventory automation", "Sales dashboards"],
    tools: "Shopify API, n8n, Gemini API",
    work: "shopify-store-agent",
    icon: "M6 8H18L19 20H5ZM9 10V7C9 3 15 3 15 7V10",
    find: "shop online store products orders",
  },
  {
    name: "Web Scraping and Data Collection",
    line: "Public data gathered, cleaned and ready to use.",
    items: ["Price tracking", "Lead lists", "Market research", "Data cleaning"],
    tools: "Python, Pandas",
    icon: "M12 3V6M12 18V21M3 12H6M18 12H21M12 7C18.7 7 18.7 17 12 17C5.3 17 5.3 7 12 7ZM12 11.9V12.1",
    find: "scraper crawl extract competitor excel leads",
  },
  {
    name: "DevOps and AWS",
    line: "Getting your product online and keeping it running.",
    items: ["Cloud hosting", "Automatic deployments", "Docker", "Server setup", "Monitoring", "Cost checks"],
    tools: "Git, GitHub, Vercel, Render",
    icon: "M7 18C2 18 2.5 11.5 7 11.5C7 5.5 15.5 5 16.5 10.5C21.5 10.5 21.5 18 17 18ZM12 20V13M9.5 15.5L12 13L14.5 15.5",
    find: "cloud ci cd deploy server amazon hosting",
  },
  {
    name: "Video and Creative",
    line: "Short, sharp videos made with modern AI tools.",
    items: ["Video editing", "AI videos", "Reels and shorts", "Product promos"],
    tools: "ElevenLabs for voice",
    icon: "M4 6H16V18H4ZM16 10.5L21 7.5V16.5L16 13.5M8.5 9.5V14.5L12.5 12Z",
    find: "youtube tiktok instagram ads editor",
  },
  {
    name: "Design and Growth",
    line: "Interfaces that are clear, and pages people can find.",
    items: ["UI and UX in Figma", "SEO", "AI content"],
    tools: "Figma, Claude",
    icon: "M4 19L10 12L14 15L20 6M15 6H20V11",
    find: "google ranking marketing writing logo ui ux",
  },
];
