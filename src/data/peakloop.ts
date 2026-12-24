export const PEAKLOOP_CONTACT = {
  brand: "PeakLoop Agency",
  tagline: "Growth Through Content",
  email: "bhargav@peakloopagency.com",
  phone: "+91 9133802992",
  phoneHref: "tel:+919133802992",
  calendlyUrl: "https://calendly.com/bhargav-peakloopagency/30min",
  domain: "https://www.peakloopagency.com",
  logoPath: "/LOGO_main.jpeg",
};

export interface ShowcaseFormat {
  id: string;
  category: string;
  deliverableFormat: string;
  title: string;
  summary: string;
  niches: string[];
  beatBreakdown: string[];
  hookFormula: string;
}

export const PORTFOLIO_SHOWCASES: ShowcaseFormat[] = [
  {
    id: "founder-authority-reel",
    category: "Founders & Personal Brands",
    deliverableFormat: "9:16 Vertical · Authority Reel · 60s",
    title: "Founder Authority Reel",
    summary:
      "We turn your expertise into a story-led reel that builds trust before a prospect ever messages you.",
    niches: [
      "Coaches",
      "Consultants",
      "Startup founders",
      "Doctors & clinicians",
      "Finance & advisors",
    ],
    beatBreakdown: [
      "0–3s Bold POV Hook + Credibility Frame",
      "3–22s Real Client Tension & Mistake Breakdown",
      "22–48s Proof-Backed Mechanism + Visual Callouts",
      "48–60s Direct Inbound Enquiry CTA",
    ],
    hookFormula:
      "Lead with a counter-intuitive founder insight backed by real client proof.",
  },
  {
    id: "product-led-reel",
    category: "D2C Brands",
    deliverableFormat: "9:16 Vertical · Product Reel · 30-45s",
    title: "Product-Led Reel",
    summary:
      "A scripted hook, the product in action and a clear CTA, built so views turn into orders.",
    niches: [
      "Skincare & beauty",
      "Fashion & apparel",
      "Food & beverages",
      "Jewellery",
      "Home & lifestyle",
    ],
    beatBreakdown: [
      "0–3s Scroll-Stopping Texture / Product Reveal",
      "3–15s Core Problem & Tactile Demo in Action",
      "15–32s Social Proof & Differentiation Beat",
      "32–45s Offer-Driven Conversion CTA",
    ],
    hookFormula:
      "Pair immediate sensory product proof with a specific problem-solution payoff.",
  },
  {
    id: "local-walk-in-reel",
    category: "Local Businesses",
    deliverableFormat: "9:16 Vertical · Walk-in Reel · 30-45s",
    title: "Local Walk-In Reel",
    summary:
      "Show your space, your work and your team in a way that gets people to call or visit.",
    niches: [
      "Salons & spas",
      "Restaurants & cafes",
      "Gyms & studios",
      "Clinics & dental",
      "Real estate",
    ],
    beatBreakdown: [
      "0–3s Recognizable Local Hook + Atmosphere Shot",
      "3–18s Behind-the-Scenes Craft & Team Showcase",
      "18–32s Transformation / Client Experience Proof",
      "32–45s Location, Booking & Walk-In CTA",
    ],
    hookFormula:
      "Ground the opening second in local relevance, then showcase real space and craft.",
  },
  {
    id: "educational-reel",
    category: "Creators & Educators",
    deliverableFormat: "9:16 Vertical · Educational Reel · 30-60s",
    title: "Educational Reel",
    summary:
      "Turn what you know into a scripted, retention-edited reel that teaches fast and keeps people watching.",
    niches: [
      "Course creators",
      "Tutors & coaching institutes",
      "Fitness educators",
      "Finance educators",
      "Niche experts",
    ],
    beatBreakdown: [
      "0–3s Specific Promise + Pattern-Break Visual",
      "3–24s Fast Step-by-Step Visual Breakdown",
      "24–45s 20s Rehook + Common Pitfall Twist",
      "45–60s Free Resource / Keyword CTA",
    ],
    hookFormula:
      "Compress one high-value lesson into crisp 1–3 second visual beats.",
  },
];

export interface ReelProtocolStep {
  id: string;
  num: string;
  side: "left" | "right";
  row: 0 | 1 | 2;
  title: string;
  description: string;
  tag: string;
}

export const PROTOCOL_REEL_STEPS: ReelProtocolStep[] = [
  {
    id: "idea",
    num: "01",
    side: "left",
    row: 0,
    title: "Idea",
    tag: "NICHE VALIDATION",
    description:
      "We study winning videos in your niche. We keep the proven topic and add your angle and proof. Every idea must help your ideal viewer.",
  },
  {
    id: "hook",
    num: "02",
    side: "left",
    row: 1,
    title: "Hook",
    tag: "FIRST 3 SECONDS",
    description:
      "We start with the strongest opening visual. We write short lines: context, interrupt, twist. Spoken, text and visual hook all say the same thing.",
  },
  {
    id: "storytelling",
    num: "03",
    side: "left",
    row: 2,
    title: "Storytelling",
    tag: "RETENTION ARC",
    description:
      "We write the first and last line before the middle. We link every beat with \"but\" and \"therefore\". We rehook every 20-25 seconds.",
  },
  {
    id: "visual-layout",
    num: "04",
    side: "right",
    row: 0,
    title: "Visual Layout",
    tag: "9:16 COMPOSITION",
    description:
      "We use one repeatable layout for your brand. Every line gets matching B-roll or a screen capture. The visual changes every 1-3 seconds.",
  },
  {
    id: "motion-sound",
    num: "05",
    side: "right",
    row: 1,
    title: "Motion and Sound",
    tag: "PACING & SFX",
    description:
      "We add zooms, tracking and keyframes on key moments. Captions stay clean, in one font and colour. SFX and whooshes go on every movement and text.",
  },
  {
    id: "cta-publish",
    num: "06",
    side: "right",
    row: 2,
    title: "CTA and Publish",
    tag: "CONVERSION LOOP",
    description:
      "We offer a free resource tied to the video's problem. We write an SEO caption with a keyword CTA. We post, then track saves, shares and leads.",
  },
];

export interface ComparisonRow {
  aspect: string;
  traditional: string;
  peakloop: string;
}

export const WHY_PEAKLOOP_COMPARISONS: ComparisonRow[] = [
  {
    aspect: "One Team",
    traditional:
      "A separate writer, editor and designer, each with their own priorities. You end up managing them.",
    peakloop:
      "One team from strategy to publishing, working toward one goal: enquiries.",
  },
  {
    aspect: "Research First",
    traditional: "Random trends and posts made to hit a quota.",
    peakloop:
      "Ideas come from your niche and competitors: what’s already winning, remixed for your brand.",
  },
  {
    aspect: "Scripted Before Shot",
    traditional:
      "The camera comes out first and the story gets figured out in the edit.",
    peakloop:
      "Every reel has a hook, body, CTA, shot list and on-screen text before we film.",
  },
  {
    aspect: "Retention-First Editing",
    traditional:
      "Generic templates and jump cuts that look like every other video.",
    peakloop:
      "Cuts, motion, sound and subtitles built to hold attention from the first 3 seconds.",
  },
  {
    aspect: "Measured on Enquiries",
    traditional:
      "Post and hope, with no review of where viewers dropped off.",
    peakloop:
      "A monthly report on reach, watch time, saves and enquiries, then a plan for next month.",
  },
];
