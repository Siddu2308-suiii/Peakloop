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

export interface ShowcaseProject {
  id: string;
  index: string;
  title: string;
  tag: string;
  audience: string;
  summary: string;
  architecture: string[];
  hookFormula: string;
  retentionCurve: number[];
  deliverableFormat: string;
}

export const PORTFOLIO_SHOWCASES: ShowcaseProject[] = [
  {
    id: "micro-doc-engine",
    index: "01",
    title: "Micro-Documentary Authority Format",
    tag: "FOUNDERS & PERSONAL BRANDS",
    audience: "B2B Founders, Consultants & Coaches",
    summary:
      "Transforms founder talking-head insights into cinema-grade vertical narratives engineered to pre-sell offers before a prospect books a call.",
    architecture: [
      "0–3s Pattern-Interrupt Visual + Bold Thesis",
      "3–18s Market Tension & Story Escalation",
      "18–45s Visual Proof + Motion Data Callouts",
      "45–60s Native Conversion Bridge CTA",
    ],
    hookFormula: "Packaging-first thesis paired with visual motion proof in the first 3 seconds.",
    retentionCurve: [100, 84, 76, 72, 68, 63, 59, 55],
    deliverableFormat: "9:16 Vertical Micro-Doc · 60s",
  },
  {
    id: "hook-lab-sprint",
    index: "02",
    title: "30-Concept Validation Sprint",
    tag: "CREATORS & EDUCATORS",
    audience: "Digital Educators & Niche Creators",
    summary:
      "Reverse-engineers top outliers in your vertical to produce a pre-validated 30-script bank with modular hooks for algorithmic discovery.",
    architecture: [
      "Niche Outlier Mining & Signal Extraction",
      "30+ Modular Script Blueprints per Batch",
      "Multi-Variant Hook Testing (A/B/C Openings)",
      "Re-hook Transitions Every 6–8 Seconds",
    ],
    hookFormula: "Curiosity-gap packaging paired with a rapid 6-second re-hook cadence.",
    retentionCurve: [100, 88, 79, 75, 70, 66, 62, 58],
    deliverableFormat: "Short-Form Batch System · 30 Scripts",
  },
  {
    id: "batch-studio-blueprint",
    index: "03",
    title: "Zero-Friction Batch Studio Setup",
    tag: "EXECUTIVE & CREATOR TEAMS",
    audience: "Busy Entrepreneurs & Operators",
    summary:
      "Eliminates camera fatigue and technical hurdles through calibrated lighting, framing, cue cards, and guided 2-hour batch recording sessions.",
    architecture: [
      "Camera, Lens, Framing & Key-Light Calibration",
      "Line-by-Line Production Briefs & Cue Cards",
      "2-Hour Monthly Batch Filming Cadence",
      "Direct Post-Production Ingest & Sound QA",
    ],
    hookFormula: "Two hours of guided filming turned into a full month of distribution.",
    retentionCurve: [100, 82, 74, 71, 69, 64, 60, 56],
    deliverableFormat: "Studio Direction + 20–30 Monthly Cuts",
  },
  {
    id: "compound-distribution-loop",
    index: "04",
    title: "Compounding Feedback & Funnel Loop",
    tag: "REVENUE-FIRST GROWTH",
    audience: "Scaling Brands & Agencies",
    summary:
      "Connects organic reach directly to inbound pipeline by feeding weekly retention telemetry back into scripting and offer positioning.",
    architecture: [
      "Retention Drop-Off Frame Audits",
      "Buyer-Intent Topic Weighting",
      "Weekly Format Kill / Double-Down Reviews",
      "Direct-to-Calendly Inbound Funnel Alignment",
    ],
    hookFormula: "Every video proves a thesis, builds trust, or routes qualified intent.",
    retentionCurve: [100, 86, 80, 77, 73, 69, 65, 61],
    deliverableFormat: "Continuous Weekly Optimization Engine",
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
      "We start with the strongest opening visual. We write short lines: context, interrupt, twist. Spoken, text, and visual hook all say the same thing.",
  },
  {
    id: "storytelling",
    num: "03",
    side: "left",
    row: 2,
    title: "Storytelling",
    tag: "RETENTION ARC",
    description:
      "We write the first and last line before the middle. We link every beat with \"but\" and \"therefore\". We rehook every 20–25 seconds.",
  },
  {
    id: "visual-layout",
    num: "04",
    side: "right",
    row: 0,
    title: "Visual Layout",
    tag: "9:16 COMPOSITION",
    description:
      "We use one repeatable layout for your brand. Every line gets matching B-roll or a screen capture. The visual changes every 1–3 seconds.",
  },
  {
    id: "motion-sound",
    num: "05",
    side: "right",
    row: 1,
    title: "Motion and Sound",
    tag: "PACING & SFX",
    description:
      "We add zooms, tracking, and keyframes on key moments. Captions stay clean, in one font and colour. SFX and whooshes go on every movement and text.",
  },
  {
    id: "cta-publish",
    num: "06",
    side: "right",
    row: 2,
    title: "CTA and Publish",
    tag: "CONVERSION LOOP",
    description:
      "We offer a free resource tied to the video's problem. We write an SEO caption with a keyword CTA. We post, then track saves, shares, and leads.",
  },
];

export const WHY_PEAKLOOP_COMPARISONS = [
  {
    aspect: "Team Alignment",
    traditional: "Managing separate freelancers—writer, editor, designer, and analyst—with conflicting priorities.",
    peakloop: "One unified PeakLoop pod aligned around a single goal: qualified pipeline and brand authority.",
  },
  {
    aspect: "Content Direction",
    traditional: "Chasing random trends and posting calendar fillers just to hit an upload quota.",
    peakloop: "Buyer-focused pillars and 30+ validated concepts built from proven niche outliers.",
  },
  {
    aspect: "Post-Production",
    traditional: "Generic templates and jump-cuts that blend into every other video on the feed.",
    peakloop: "Micro-documentary pacing, custom motion graphics, color grading, and layered sound design.",
  },
  {
    aspect: "Feedback Loop",
    traditional: "Publish and hope—with no structured review of viewer drop-off.",
    peakloop: "Weekly retention telemetry reviews that sharpen the very next batch of scripts.",
  },
];

export const SYSTEM_WORKFLOW_STEPS = [
  {
    step: "Step 01",
    stage: "Strategy",
    title: "Strategy & Market Positioning",
    description:
      "We define your ideal audience, pinpoint their core pain points, and focus on one niche and one primary platform. By analyzing top competitors and reverse-engineering winning formats, we lock clear content pillars built for algorithmic reach.",
  },
  {
    step: "Step 02",
    stage: "Strategy",
    title: "Idea Generation",
    description:
      "We track top creators in your vertical, break down the mechanics behind their highest-retention videos, and build a custom bank of 30+ ready-to-film concepts so you never start from a blank page.",
  },
  {
    step: "Step 03",
    stage: "Creation",
    title: "Scripting & Packaging",
    description:
      "Title and packaging are locked before a line is written. We craft scroll-stopping hooks, curiosity-driven story arcs with natural rehooks, and conversion-ready calls to action woven seamlessly into the payoff.",
  },
  {
    step: "Step 04",
    stage: "Creation",
    title: "Production Guidance",
    description:
      "We calibrate your framing, lighting, audio, and delivery pacing, then guide you through focused 2-hour batch-recording sessions—eliminating technical stress while capturing weeks of content in one sitting.",
  },
  {
    step: "Step 05",
    stage: "Distribution & Optimization",
    title: "Video Editing, Distribution & Optimization",
    description:
      "Cuts are built around retention first, then elevated with strategic motion, visual proof, and sound design. Once published on a consistent weekly cadence, we audit retention graphs and double down on what performs.",
  },
];

export const PROTOCOL_PILLARS = [
  {
    num: "01",
    stage: "STRATEGY",
    id: "protocol-architecture",
    title: "Strategic Architecture",
    lead: "We map your market geometry and funnels to build a precision-guided strategy—every asset is engineered to route high-intent attention into your pipeline.",
    body: "Content without architecture is guesswork. We audit competitors, define exact viewer avatars, and lock clear content pillars so we know who we are targeting and how they convert before hitting record.",
  },
  {
    num: "02",
    stage: "CREATION",
    id: "protocol-editing",
    title: "Cinematic Creation & Editing",
    lead: "Attention is earned in three seconds and held through craft. We pair sharp scripting and guided batch filming with color grading, sound design, and custom motion graphics.",
    body: "In a feed saturated with generic templates, execution quality is the ultimate pattern interrupt. We transform standard talking-head footage into authoritative micro-documentaries built to command focus.",
  },
  {
    num: "03",
    stage: "DISTRIBUTION",
    id: "protocol-audience",
    title: "Audience Acquisition & Distribution",
    lead: "Algorithmic reach is systematic. Consistent weekly publishing and rapid hook A/B testing lock your brand into the feeds of your highest-value audience.",
    body: "By dissecting short-form retention curves, we engineer the opening three seconds toward a >70% hold rate and sustain curiosity through the final call to action.",
  },
  {
    num: "04",
    stage: "OPTIMIZATION",
    id: "protocol-branding",
    title: "Brand Positioning & Optimization",
    lead: "Views mean little without trust. Weekly retention reviews refine every angle so your brand becomes the unmistakable standard in its category.",
    body: "Every cycle feeds real performance signals back into scripting and offer alignment—compounding authority so prospects arrive pre-sold before they ever book a call.",
  },
];
