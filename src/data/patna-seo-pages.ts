export interface LocalSeoPageConfig {
  slug: string;
  keyword: string;
  h1: string;
  metaTitle: string;
  metaDesc: string;
  badge: string;
  heroSummary: string;
  duration: string;
  fee: number;
  salaryRange: string;
  modules: string[];
  tools: string[];
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ question: string; answer: string }>;
}

const sharedAreas =
  "Students regularly join our Chitragupta Nagar campus from Kankarbagh, Patliputra Colony, Bailey Road, Rajendra Nagar, Phulwari Sharif, Danapur, and Kurji, as well as live online across Gaya, Muzaffarpur, Bhagalpur, and Darbhanga.";

export const PATNA_SEO_PAGES: Record<string, LocalSeoPageConfig> = {
  "digital-marketing-course-in-patna": {
    slug: "digital-marketing-course-in-patna",
    keyword: "digital marketing course in Patna",
    h1: "Best AI-Powered Digital Marketing Course in Patna with Placement",
    metaTitle: "Digital Marketing Course in Patna | AI + Placement | DDIS",
    metaDesc:
      "Join the #1 AI-powered digital marketing course in Patna at DDIS Academy. Live projects, 2-month internship, 12+ certifications & 100% placement support.",
    badge: "Patna Flagship Track • 4.9★ Rated",
    heroSummary:
      "Master SEO, Google Ads, Meta Ads, Social Media, Analytics & Generative AI workflows with live ad-budget labs and guaranteed placement support in Patna.",
    duration: "6 Months (Classroom + Live)",
    fee: 32500,
    salaryRange: "₹3.5 LPA – ₹7.2 LPA",
    modules: [
      "Website Creation & Conversion Funnels",
      "ChatGPT, Claude & AI Creative Automation",
      "Technical, On-Page & Local Patna SEO",
      "Google Search, Shopping & YouTube Ads",
      "Meta Ads (Instagram & Facebook) Scaling",
      "GA4, GTM, CRM & Live Internship",
    ],
    tools: ["ChatGPT", "Google Ads", "Meta Ads", "Semrush", "GA4", "Canva Pro", "WordPress", "Make.com"],
    sections: [
      {
        heading: "Why Choose DDIS Academy for a Digital Marketing Course in Patna?",
        paragraphs: [
          "Patna's business landscape has evolved rapidly. Educational institutes, hospitals, retail chains, real-estate developers, and fast-growing D2C brands across Bihar now rely heavily on measurable digital acquisition rather than traditional print or hoardings alone. Yet most generic training centers in the city still teach outdated slide decks without live campaign budgets or modern AI tools.",
          "DDIS Academy bridges this gap with a practitioner-built curriculum taught by mentors who have managed crores in real ad spend across Razorpay, Nykaa, Schbang, and PhysicsWallah. Every concept you learn in our Chitragupta Nagar smart classrooms is immediately applied to live websites, real Google Ads accounts, and active Meta Business Manager funnels.",
          `${sharedAreas} Whether you prefer morning, afternoon, or weekend hybrid batches, our structured LMS keeps every class recording, assignment rubric, and project brief accessible 24/7.`,
        ],
      },
      {
        heading: "AI-First Curriculum Built for 2026 Hiring Standards",
        paragraphs: [
          "Employers no longer hire digital marketers who work manually. During this digital marketing course in Patna, you build automated AI content engines using ChatGPT and Claude, generate scroll-stopping visual variations with Midjourney and Canva AI, and connect lead-generation forms directly to WhatsApp and HubSpot CRM using Make.com.",
          "Alongside AI automation, you gain deep mastery over core fundamentals: keyword clustering, technical Core Web Vitals, Google Business Profile local ranking, Google Tag Manager event tracking, Conversions API deduplication, and ROAS optimization math. You graduate with a verifiable public Student ID Pass displaying real campaign metrics—not just a paper certificate.",
        ],
      },
      {
        heading: "Live-Project Internship, Fees, EMI & Placement Support in Bihar",
        paragraphs: [
          "Our 6-month Digital Marketing Master track is priced transparently at ₹32,500 (discounted from ₹42,000) with zero-cost EMI options starting at ₹3,250/month. Every enrolled learner gets a 2-month live internship working on real client campaigns, weekly 1:1 resume and LinkedIn reviews, and mock interviews with hiring managers.",
          "Our Placement Cell partners with 120+ digital agencies, EdTech startups, e-commerce brands, and local Patna enterprises. Graduates secure roles as Performance Marketing Executives, SEO Analysts, Social Media Strategists, and Growth Associates—or launch profitable freelancing practices from Patna serving clients globally.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the fees for a digital marketing course in Patna?",
        answer: "At DDIS Academy, our 6-month Digital Marketing Master course is ₹32,500 with EMI from ₹3,250/month. Short single-skill modules start at ₹7,999.",
      },
      {
        question: "Where is DDIS Academy located in Patna?",
        answer: "Our campus is at Sudha Milk Parlor, 3rd Floor, Mahatma Gandhi Nagar, Chitragupta Nagar, Patna 800026—easily reachable from Kankarbagh, Rajendra Nagar, Bailey Road, and Danapur.",
      },
      {
        question: "Do I get placement support after completing the course?",
        answer: "Yes, every Elite and Master student gets live internship experience, mock interviews, and dedicated placement drives with 120+ hiring partners.",
      },
      {
        question: "Can I join right after 12th or while in college?",
        answer: "Yes! We offer flexible morning, evening, and weekend batches tailored for 12th pass students, college undergraduates, and working professionals.",
      },
      {
        question: "Do I get hands-on practice with paid ads?",
        answer: "Yes, DDIS Academy provides supervised live ad budgets so you launch and optimize real Google and Meta campaigns.",
      },
      {
        question: "Is there a free demo class available?",
        answer: "Yes, book a free demo class online or visit our Chitragupta Nagar center before enrolling.",
      },
      {
        question: "What certifications are included?",
        answer: "You earn DDIS Academy QR-verified certificates plus prep for Google Ads, GA4, Meta, Semrush, and HubSpot certifications.",
      },
      {
        question: "What is the average starting salary in Patna?",
        answer: "Freshers typically start between ₹3.5 LPA and ₹6.0 LPA depending on specialization and portfolio strength.",
      },
    ],
  },
  "ai-course-in-patna": {
    slug: "ai-course-in-patna",
    keyword: "AI course in Patna",
    h1: "Practical Generative AI & Automation Course in Patna",
    metaTitle: "AI Course in Patna | ChatGPT, Agents & Automation | DDIS",
    metaDesc:
      "Learn practical Generative AI in Patna: ChatGPT, Claude, Midjourney, AI video & Make.com no-code automation for careers & business growth.",
    badge: "AI & Automation • No Coding Needed",
    heroSummary:
      "Become an AI-augmented marketer, analyst, or creator in Patna. Master prompt engineering, AI creatives, and automated CRM workflows in 10 weeks.",
    duration: "10 Weeks (Hybrid Lab)",
    fee: 16500,
    salaryRange: "₹4.2 LPA – ₹9.0 LPA",
    modules: [
      "Prompt Engineering Systems (ChatGPT & Claude)",
      "AI Visuals, Branding & Video Avatars",
      "No-Code Automation with Make.com & Zapier",
      "WhatsApp & Email AI Lead Qualification Bots",
      "AI for SEO, Research & Data Dashboards",
      "Capstone: Deploy Live Business AI Workflow",
    ],
    tools: ["ChatGPT-4o", "Claude", "Midjourney", "Make.com", "HeyGen", "Canva AI", "HubSpot"],
    sections: [
      {
        heading: "Why an Applied AI Course in Patna Is Your Biggest Career Advantage",
        paragraphs: [
          "Artificial intelligence is no longer reserved for software engineers. Businesses across Patna—from coaching institutes and healthcare clinics to retail showrooms and agencies—desperately need professionals who can deploy AI tools to cut costs, speed up content creation, and automate customer follow-ups.",
          "Our AI course in Patna focuses 100% on real-world business applications without requiring a computer science degree. You learn how to turn ChatGPT and Claude into structured strategy partners, generate studio-quality product visuals in Midjourney, and produce multilingual marketing videos in minutes.",
          `${sharedAreas} Every weekend and weekday lab includes guided hands-on builds inside our LMS.`,
        ],
      },
      {
        heading: "Build Real No-Code AI Agents & Business Automations",
        paragraphs: [
          "Most short workshops stop at basic prompting. At DDIS Academy, you go further by wiring live tools together using Make.com, webhooks, Google Sheets, and WhatsApp Business APIs. Imagine a prospect filling out an ad form at 11 PM and instantly receiving a personalized AI-crafted brochure and demo slot link—you will build that exact system in class.",
          "Students also build custom GPT knowledge assistants trained on brand tone, automate competitor price and SEO tracking, and create automated executive dashboards in Looker Studio.",
        ],
      },
      {
        heading: "Career Paths & Business ROI After This AI Course",
        paragraphs: [
          "Priced at ₹16,500 (EMI from ₹2,750/month), this 10-week program prepares you for high-growth roles such as AI Marketing Specialist, Automation Consultant, Content Strategist, and Growth Analyst—or lets Patna entrepreneurs automate 60% of repetitive marketing tasks immediately.",
        ],
      },
    ],
    faqs: [
      { question: "Do I need coding knowledge for this AI course in Patna?", answer: "No coding is required. Everything is taught through no-code visual workflows and structured prompting." },
      { question: "Who should join this AI program?", answer: "Students, digital marketers, agency freelancers, teachers, and business owners in Patna looking to 10x productivity." },
      { question: "Will I build live projects?", answer: "Yes, you deploy at least 2 end-to-end AI automation workflows and a full AI creative campaign." },
      { question: "Are classes offline in Patna?", answer: "Yes, offline labs are held at Chitragupta Nagar, Patna alongside live hybrid Zoom access." },
      { question: "Do I receive a certificate?", answer: "Yes, a QR-verifiable DDIS Academy AI & Automation certificate upon capstone submission." },
      { question: "Can I combine this with Digital Marketing?", answer: "Yes! Our Elite and Master programs bundle this complete AI track inside." },
      { question: "What is the batch size?", answer: "Capped at 25 learners per cohort for personal mentor review." },
      { question: "How do I book a demo?", answer: "Click Book Free Demo on this page or call our Patna admissions desk." },
    ],
  },
  "seo-course-in-patna": {
    slug: "seo-course-in-patna",
    keyword: "SEO course in Patna",
    h1: "Advanced SEO & Google Maps Ranking Course in Patna",
    metaTitle: "SEO Course in Patna | Technical, Local & AI SEO | DDIS",
    metaDesc:
      "Join the best SEO course in Patna. Learn keyword research, technical SEO, Semrush, Ahrefs, GMB local ranking & AI SEO with live website projects.",
    badge: "Search Growth • Live Website Labs",
    heroSummary:
      "Learn how to rank websites and Google Business Profiles on Page 1 of Google using modern Technical SEO, AI content systems, and authoritative link building.",
    duration: "8 Weeks",
    fee: 11500,
    salaryRange: "₹3.0 LPA – ₹6.5 LPA",
    modules: [
      "Search Intent & Keyword Architecture",
      "On-Page Optimization & Semantic Entities",
      "Technical SEO, Crawl Budget & Core Web Vitals",
      "Google Business Profile (GMB) Local Pack",
      "Off-Page Outreach & Digital PR Links",
      "GA4, Search Console & Client Reporting",
    ],
    tools: ["Semrush", "Ahrefs", "Google Search Console", "Screaming Frog", "GA4", "ChatGPT"],
    sections: [
      {
        heading: "Master Practical SEO in Patna on Live Websites",
        paragraphs: [
          "Organic search drives the highest-margin traffic for every serious business. Yet ranking in 2026 requires far more than stuffing keywords into meta tags. In our SEO course in Patna, you work on live WordPress and Next.js websites to master crawlability, structured JSON-LD schema, topical authority clusters, and E-E-A-T signals.",
          `${sharedAreas} You also master Google Business Profile (GMB) optimization so local Patna businesses appear in the top 3 Google Maps results for high-intent 'near me' searches.`,
        ],
      },
      {
        heading: "Tools, Audits & Freelance Retainer Readiness",
        paragraphs: [
          "You gain hands-on mastery over Semrush, Ahrefs, Screaming Frog SEO Spider, PageSpeed Insights, and Google Search Console. By week 8, you present a complete 50-point SEO audit and 90-day traffic roadmap for a real business—making it effortless to impress agency interviewers or close ₹15,000–₹35,000/month freelance retainers.",
        ],
      },
    ],
    faqs: [
      { question: "Is coding required for SEO?", answer: "No. We teach you how to inspect HTML/schema and work smoothly with WordPress and developers." },
      { question: "Does the course cover Local SEO & GMB?", answer: "Yes, an entire module is dedicated to ranking Google Business Profiles in Patna and Bihar." },
      { question: "How long is the SEO course?", answer: "8 weeks of practical training plus capstone audit review." },
      { question: "What is the fee?", answer: "₹11,500 (2 installments available)." },
      { question: "Will I get Semrush/tool exposure?", answer: "Yes, guided access is provided during lab sessions." },
      { question: "Are placements available for SEO roles?", answer: "Yes, SEO Analysts are among our most recruited roles across agencies and D2C brands." },
      { question: "Can beginners join?", answer: "Yes, it starts from search fundamentals and scales to advanced technical audits." },
      { question: "Is certification included?", answer: "Yes, QR-verified DDIS certification plus Semrush Academy exam prep." },
    ],
  },
  "google-ads-course-in-patna": {
    slug: "google-ads-course-in-patna",
    keyword: "Google Ads course in Patna",
    h1: "Google Ads & Performance Search Certification in Patna",
    metaTitle: "Google Ads Course in Patna | Search, PMax & YouTube | DDIS",
    metaDesc:
      "Master Google Ads in Patna with live ad budgets. Learn Search, Display, Shopping, YouTube, Performance Max, GTM & GA4 conversion tracking.",
    badge: "Google Partner Prep • Live Budgets",
    heroSummary:
      "Launch, track, and scale high-ROI Search, Shopping, YouTube, and Performance Max campaigns with Google Tag Manager & GA4 mastery.",
    duration: "6 Weeks",
    fee: 8999,
    salaryRange: "₹3.6 LPA – ₹7.5 LPA",
    modules: [
      "Keyword Match Types & Quality Score Engineering",
      "High-CTR Responsive Search Ads & Extensions",
      "Google Tag Manager & Enhanced Conversions",
      "YouTube Video Funnels & Display Remarketing",
      "Performance Max & Google Shopping Feeds",
      "Bidding Strategies & Looker Studio Reporting",
    ],
    tools: ["Google Ads", "Google Tag Manager", "GA4", "Keyword Planner", "Looker Studio"],
    sections: [
      {
        heading: "Why Learn Google Ads Hands-On in Patna?",
        paragraphs: [
          "Businesses pay top salaries to specialists who can turn ₹1 of Google Ads spend into ₹4+ of revenue. In our Google Ads course in Patna, you never learn solely from screenshots—you structure live campaigns, audit search term reports, set up negative keyword lists, and configure GTM conversion tags in real time.",
          `${sharedAreas} You also prepare directly for all official Google Skillshop certifications.`,
        ],
      },
    ],
    faqs: [
      { question: "Do we practice on real Google Ads accounts?", answer: "Yes, supervised live campaign budgets are part of the curriculum." },
      { question: "Are GTM and GA4 included?", answer: "Yes, accurate conversion tracking is mandatory in every module." },
      { question: "What is the course fee in Patna?", answer: "₹8,999 for the 6-week intensive." },
      { question: "Who teaches this module?", answer: "Vikramaditya Roy (7+ yrs SEM experience across Performics & TCS)." },
      { question: "Can business owners join to run their own ads?", answer: "Absolutely—many Patna clinic, coaching, and retail owners join to eliminate wasted ad spend." },
      { question: "Do I get placement help?", answer: "Yes, access to DDIS placement board and interview prep." },
      { question: "What certifications will I earn?", answer: "DDIS certificate + Google Search, Display, Video & Measurement prep." },
      { question: "Are weekend slots available?", answer: "Yes, weekend and weekday evening slots are open." },
    ],
  },
  "meta-ads-course-in-patna": {
    slug: "meta-ads-course-in-patna",
    keyword: "Meta Ads course in Patna",
    h1: "Meta Ads (Facebook & Instagram) Scaling Course in Patna",
    metaTitle: "Meta Ads Course in Patna | FB & Insta Performance | DDIS",
    metaDesc:
      "Learn Meta Ads in Patna from media buyers. Master Business Manager, Pixel, CAPI, creative testing, lead gen & D2C ROAS scaling.",
    badge: "Meta Blueprint Prep • D2C & Lead Gen",
    heroSummary:
      "Master Meta Business Manager, Advantage+ campaigns, creative hook testing, Meta Pixel, Conversions API, and profitable retargeting funnels.",
    duration: "6 Weeks",
    fee: 8999,
    salaryRange: "₹3.5 LPA – ₹7.0 LPA",
    modules: [
      "Meta Business Manager, Pixel & Domain Verification",
      "Conversions API (CAPI) & Event Deduplication",
      "Lead Gen Funnels for Local & Coaching Brands",
      "D2C E-Commerce Catalog & Advantage+ Shopping",
      "Creative Testing Frameworks & AI Ad Hooks",
      "CBO vs ABO Scaling & Metric Diagnostics",
    ],
    tools: ["Meta Ads Manager", "Meta Events Manager", "Canva AI", "CapCut", "WhatsApp API"],
    sections: [
      {
        heading: "Scale Instagram & Facebook Campaigns with Data",
        paragraphs: [
          "Boosting posts wastes money. Our Meta Ads course in Patna trains you like a real performance media buyer—reading Thumbstop Ratio, Hold Rate, CPM, CTR, and CPA to scale winning creatives profitably.",
          `${sharedAreas} Ideal for aspiring media buyers, freelancers, and local D2C founders.`,
        ],
      },
    ],
    faqs: [
      { question: "Is Facebook & Instagram ads taught on Business Manager?", answer: "Yes, 100% inside Meta Ads Manager—not the Boost button." },
      { question: "Does it cover WhatsApp & Lead Form ads?", answer: "Yes, including CRM integration." },
      { question: "What is the duration & fee?", answer: "6 weeks at ₹8,999." },
      { question: "Are AI creative tools covered?", answer: "Yes, you design and script high-converting hooks using AI." },
      { question: "Can beginners join?", answer: "Yes, we start from account setup to advanced scaling." },
      { question: "Is live budget practice included?", answer: "Yes, in guided cohort labs." },
      { question: "Do you help with jobs?", answer: "Yes, Meta media buyers are in high demand at agencies." },
      { question: "Where is the campus?", answer: "Chitragupta Nagar, Patna." },
    ],
  },
  "social-media-marketing-course-in-patna": {
    slug: "social-media-marketing-course-in-patna",
    keyword: "social media marketing course in Patna",
    h1: "Social Media Marketing & Reels Growth Course in Patna",
    metaTitle: "Social Media Marketing Course in Patna | Reels & Brand | DDIS",
    metaDesc:
      "Master Instagram, LinkedIn & YouTube growth in Patna. Learn Reels scripting, content calendars, creator collabs, Canva AI & analytics.",
    badge: "Organic + Creator Growth",
    heroSummary:
      "Build viral brand communities across Instagram, LinkedIn, and YouTube Shorts with AI content systems, studio reels frameworks, and social analytics.",
    duration: "8 Weeks",
    fee: 10500,
    salaryRange: "₹3.0 LPA – ₹6.0 LPA",
    modules: [
      "Platform Algorithms: Instagram, LinkedIn & YouTube",
      "30-Day Content Pillar & Calendar Architecture",
      "Short-Form Video Hooks, Scripting & CapCut",
      "LinkedIn Personal Branding for B2B Leads",
      "Influencer Marketing & UGC Campaigns",
      "Social Analytics & Client Monthly Reporting",
    ],
    tools: ["Instagram", "LinkedIn", "CapCut", "Canva Pro", "ChatGPT", "Buffer"],
    sections: [
      {
        heading: "Turn Social Attention into Real Business Revenue",
        paragraphs: [
          "Brands in Patna and across India need strategists who understand retention curves, storytelling, and community monetization—not random daily posting. In our social media marketing course in Patna, you manage a live 30-day brand sprint and build a complete portfolio.",
          `${sharedAreas}`,
        ],
      },
    ],
    faqs: [
      { question: "Is video editing covered?", answer: "Yes, practical Reels & Shorts editing in CapCut and Canva." },
      { question: "Does it include LinkedIn growth?", answer: "Yes, a full module on B2B personal branding and lead generation." },
      { question: "What is the fee?", answer: "₹10,500 for 8 weeks." },
      { question: "Can college students join?", answer: "Yes, batches fit easily around college hours." },
      { question: "Do I get real projects?", answer: "Yes, you run a 30-day organic launch project." },
      { question: "Are certificates provided?", answer: "Yes, QR-verified certificate on completion." },
      { question: "Is placement assistance included?", answer: "Yes, for social media executive & strategist roles." },
      { question: "How to start?", answer: "Book a free demo session via the form below." },
    ],
  },
  "graphic-design-course-in-patna": {
    slug: "graphic-design-course-in-patna",
    keyword: "graphic design course in Patna",
    h1: "Graphic Design, Brand Identity & AI Visuals Course in Patna",
    metaTitle: "Graphic Design Course in Patna | Canva, Figma & AI | DDIS",
    metaDesc:
      "Learn graphic design in Patna with Canva Pro, Figma, Photoshop & Midjourney AI. Build brand kits, ad creatives & a Behance portfolio.",
    badge: "Design + AI Studio • Portfolio Ready",
    heroSummary:
      "Master visual hierarchy, typography, brand identity kits, high-CTR performance ad creatives, and Midjourney AI design workflows in 8 weeks.",
    duration: "8 Weeks",
    fee: 10999,
    salaryRange: "₹3.0 LPA – ₹6.2 LPA",
    modules: [
      "Color Theory, Typography & Grid Systems",
      "Brand Identity Kits & Packaging Basics",
      "Performance Ad Creatives & Carousels (Canva Pro)",
      "UI & Social Systems in Figma",
      "Photo Retouching & Photoshop Essentials",
      "Midjourney AI Visuals & Portfolio Curation",
    ],
    tools: ["Canva Pro", "Figma", "Adobe Photoshop", "Midjourney", "Behance"],
    sections: [
      {
        heading: "Modern Graphic Design Training in Patna for Digital Brands",
        paragraphs: [
          "Agencies and D2C brands today want designers who combine timeless visual taste with speed—delivering conversion-focused ad creatives, social carousels, and clean UI assets using Figma, Canva Pro, Photoshop, and Midjourney.",
          `${sharedAreas} By graduation, you publish a polished portfolio ready for agency jobs or freelance clients.`,
        ],
      },
    ],
    faqs: [
      { question: "Do I need drawing skills?", answer: "Not at all! Digital design relies on grids, typography, and visual hierarchy." },
      { question: "Which software is taught?", answer: "Canva Pro, Figma, Photoshop essentials, and Midjourney AI." },
      { question: "What is the course fee in Patna?", answer: "₹10,999 for 8 weeks." },
      { question: "Will I build a portfolio?", answer: "Yes, you graduate with 15+ brand & ad creative case studies." },
      { question: "Are lab systems available?", answer: "Bring your laptop or use our Chitragupta Nagar campus workstations." },
      { question: "Can marketers join to design their own ads?", answer: "Yes, it is tailored for both aspiring designers and performance marketers." },
      { question: "Is placement support offered?", answer: "Yes, through DDIS Placement Cell & agency network." },
      { question: "Can I attend a demo class?", answer: "Yes, book your free session anytime." },
    ],
  },
};
