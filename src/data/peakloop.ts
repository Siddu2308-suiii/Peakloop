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

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  headline: string;
  description: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
}

export const PEAKLOOP_SERVICES: ServiceItem[] = [
  {
    id: "strategy",
    index: "01",
    title: "Content Strategy & Market Geometry",
    category: "ARCHITECTURE",
    headline: "Reverse-engineer what already wins in your niche before hitting record.",
    description:
      "We define your ideal buyer avatar, audit top-performing competitors, isolate winning retention patterns, and lock rigid content pillars focused on one niche and one primary platform.",
    deliverables: [
      "Competitor & market geometry audits",
      "Ideal buyer & viewer avatar mapping",
      "30+ validated content concepts per batch",
      "Algorithmic content pillar architecture",
    ],
    metricLabel: "CONCEPT BANK",
    metricValue: "30+ / BATCH",
  },
  {
    id: "production",
    index: "02",
    title: "Creative Production & Batch Direction",
    category: "DIRECTION",
    headline: "Eliminate camera anxiety and shoot weeks of converting content in hours.",
    description:
      "Title and packaging are locked first, followed by psychological hook scripts and guided batch-recording sessions covering framing, lighting, gear, pacing, and delivery.",
    deliverables: [
      "Packaging-first title & hook scripting",
      "Framing, lighting & gear calibration",
      "Guided batch-recording workflows",
      "Delivery & vocal pacing coaching",
    ],
    metricLabel: "HOOK TARGET",
    metricValue: ">70% 3S HOLD",
  },
  {
    id: "editing",
    index: "03",
    title: "Cinematic Video Editing & VFX",
    category: "POST-PRODUCTION",
    headline: "Turn standard talking-head clips into high-status micro-documentaries.",
    description:
      "Every first cut is built strictly around retention—stripping dead air and layering dynamic keyframes, bespoke motion graphics, 3D tracking, color grading, and visceral sound design.",
    deliverables: [
      "Retention-engineered pacing & cuts",
      "Bespoke motion graphics & 3D tracking",
      "Cinematic color grading & visual proof",
      "Layered sound design & script QA",
    ],
    metricLabel: "QUALITY BAR",
    metricValue: "PATTERN-BREAK",
  },
  {
    id: "marketing",
    index: "04",
    title: "A–Z Organic Content Marketing",
    category: "FULL SYSTEM",
    headline: "Strategist, scriptwriter, editor, and analyst unified under one roof.",
    description:
      "Forget managing scattered freelancers. From the initial concept to captions, publishing rhythm, and revenue attribution, we run as one synchronized growth engine.",
    deliverables: [
      "End-to-end idea-to-publish execution",
      "Captions, packaging & distribution prep",
      "Weekly predictable publishing volume",
      "Revenue-tied asset qualification",
    ],
    metricLabel: "OWNERSHIP",
    metricValue: "100% A-TO-Z",
  },
  {
    id: "growth",
    index: "05",
    title: "Growth Analytics & Scaling Loops",
    category: "OPTIMIZATION",
    headline: "Cut what stalls, double down on what compounds—automatically every week.",
    description:
      "We dissect retention graphs frame by frame, run rapid A/B tests on hooks and formats, and feed winning signals straight back into the next ideation sprint.",
    deliverables: [
      "Frame-by-frame retention graph audits",
      "Rapid hook & format A/B testing",
      "Weekly kill-or-scale iteration sprints",
      "Compounding pipeline attribution",
    ],
    metricLabel: "CADENCE",
    metricValue: "WEEKLY LOOP",
  },
];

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
      "Transforms raw founder talking-head insights into cinema-grade vertical narratives engineered to pre-sell high-ticket offers before a prospect ever books a call.",
    architecture: [
      "0–3s Pattern-Interrupt Visual + Bold Claim",
      "3–18s Market Tension & Story Escalation",
      "18–45s Visual Proof + Motion Data Callouts",
      "45–60s Native Conversion Bridge CTA",
    ],
    hookFormula: "Packaging-first thesis + 3D motion proof within the opening 3 seconds.",
    retentionCurve: [100, 84, 76, 72, 68, 63, 59, 55],
    deliverableFormat: "9:16 Vertical Micro-Doc // 60s",
  },
  {
    id: "hook-lab-sprint",
    index: "02",
    title: "30-Concept Validation Sprint",
    tag: "CREATORS & EDUCATORS",
    audience: "Digital Educators & Niche Creators",
    summary:
      "Reverse-engineers top outliers in a target vertical to produce a pre-validated 30-script bank with modular opening hooks built for rapid A/B algorithmic discovery.",
    architecture: [
      "Niche Outlier Mining & Signal Extraction",
      "30+ Modular Script Blueprints per Batch",
      "Multi-Variant Hook Testing (A/B/C Openings)",
      "Re-hook Transitions Every 6–8 Seconds",
    ],
    hookFormula: "Curiosity-gap packaging paired with rapid 6-second re-hook cadence.",
    retentionCurve: [100, 88, 79, 75, 70, 66, 62, 58],
    deliverableFormat: "Short-Form Batch System // 30 Scripts",
  },
  {
    id: "batch-studio-blueprint",
    index: "03",
    title: "Zero-Friction Batch Studio Setup",
    tag: "EXECUTIVE & CREATOR TEAMS",
    audience: "Busy Entrepreneurs & Operators",
    summary:
      "Eliminates technical bottlenecks and camera fatigue through calibrated lighting, framing, teleprompter rhythm, and guided 2-hour batch recording sessions.",
    architecture: [
      "Camera, Lens, Framing & Key-Light Calibration",
      "Line-by-Line Production Briefs & Cue Cards",
      "2-Hour Monthly Batch Filming Cadence",
      "Direct Post-Production Ingest & Sound QA",
    ],
    hookFormula: "2 hours of guided filming → 1 full month of authority distribution.",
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
      "Connects top-of-funnel organic reach directly to inbound pipeline by feeding weekly retention telemetry back into scripting and offer positioning.",
    architecture: [
      "Retention Drop-Off Frame Audits",
      "Buyer-Intent Topic Weighting",
      "Weekly Format Kill / Double-Down Reviews",
      "Direct-to-Calendly Inbound Funnel Alignment",
    ],
    hookFormula: "Every video either proves a thesis, earns trust, or routes buyer intent.",
    retentionCurve: [100, 86, 80, 77, 73, 69, 65, 61],
    deliverableFormat: "Continuous Weekly Optimization Engine",
  },
];

export interface ApproachStage {
  step: string;
  phase: string;
  title: string;
  summary: string;
  details: string[];
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: "01",
    phase: "STRATEGY",
    title: "Strategy",
    summary: "Map market geometry, buyer pain points, and winning niche patterns.",
    details: [
      "Single-niche, single-platform focus for fast algorithmic clarity",
      "Competitor reverse-engineering & content pillar design",
      "30+ validated video concepts mapped before production",
    ],
  },
  {
    step: "02",
    phase: "CREATION",
    title: "Creation",
    summary: "Package, script, direct, and edit with cinematic retention craft.",
    details: [
      "Packaging-first scripting targeting >70% 3-second hold",
      "Guided batch-filming direction (lighting, framing, delivery)",
      "Retention cuts, motion graphics, VFX & layered sound design",
    ],
  },
  {
    step: "03",
    phase: "DISTRIBUTION",
    title: "Distribution",
    summary: "Consistent weekly publishing built around algorithmic momentum.",
    details: [
      "Strategic captions, hooks, and publishing cadence",
      "Authority positioning that pre-sells ideal buyers",
      "Zero freelancer friction—one synchronized team",
    ],
  },
  {
    step: "04",
    phase: "OPTIMIZATION",
    title: "Optimization",
    summary: "Dissect retention graphs weekly and compound winning signals.",
    details: [
      "Rapid A/B hook & format diagnostics",
      "Cut underperforming angles automatically",
      "Double down on high-converting formats into the next loop",
    ],
  },
];

export const WHY_PEAKLOOP_COMPARISONS = [
  {
    aspect: "Team Structure",
    traditional: "Juggling 4 disconnected freelancers—scriptwriter, editor, designer, and analyst pulling in different directions.",
    peakloop: "One unified pod under one roof where every role optimizes for a single metric: qualified revenue growth.",
  },
  {
    aspect: "Creative Direction",
    traditional: "Random trend-chasing and generic calendar fillers made just to hit an upload quota.",
    peakloop: "Reverse-engineered niche winners, buyer-specific pillars, and 30+ validated concepts per sprint.",
  },
  {
    aspect: "Post-Production",
    traditional: "Template captions and jump-cuts that blend into every other video on the feed.",
    peakloop: "Micro-documentary pacing, bespoke motion graphics, 3D tracking, and sound design built to command focus.",
  },
  {
    aspect: "Iteration Speed",
    traditional: "Post and hope—zero structured review of why viewers dropped off at second 4.",
    peakloop: "Weekly retention telemetry audits that feed winning patterns straight back into the next scripting loop.",
  },
];

export const SYSTEM_WORKFLOW_STEPS = [
  {
    step: "Step 01",
    title: "Strategy",
    description:
      "We define your ideal audience, identify what they care about, and build content around their biggest pain points. We focus on one niche and one platform, analyze top-performing competitors, and reverse-engineer what works. Then, we create clear content pillars and a strategy designed to help the algorithm consistently reach the right audience.",
  },
  {
    step: "Step 02",
    title: "Idea Generation",
    description:
      "We track top creators in your niche, analyze their best-performing content, and break down the core components that drive high retention. By remixing these proven elements, we generate a custom bank of 30+ ready-to-film, validated content concepts so you never have to start from scratch.",
  },
  {
    step: "Step 03",
    title: "Scripting",
    description:
      "We lock the title and packaging first, then build the script around delivering on that promise. We write scroll-stopping hooks using proven formats that grab attention instantly. The body is structured to increase value and curiosity, keeping viewers engaged until the payoff. Every transition acts as a rehook, while the CTA is naturally woven into the content to drive action.",
  },
  {
    step: "Step 04",
    title: "Production Guidance",
    description:
      "We provide comprehensive direction on framing, lighting, and gear setup to ensure your videos look and sound incredibly premium. You receive personalized feedback on your delivery, pacing, and hooks to keep viewers hooked from the very first frame. We guide you step-by-step through batch-recording sessions so you can shoot weeks of high-converting content in just a couple of hours.",
  },
  {
    step: "Step 05",
    title: "Video Editing",
    description:
      "The first cut is built around retention, removing anything that doesn't move the story forward. Motion, zooms, and keyframes are strategically added to keep attention high without feeling overwhelming. Supporting visuals are placed exactly where they strengthen the message, turning explanations into proof, with layered sound design and final script QA.",
  },
];

export const PROTOCOL_PILLARS = [
  {
    num: "01",
    id: "protocol-architecture",
    title: "Strategic Architecture",
    lead: "We analyze your entire market geometry and current funnels to map out a precision-guided strategy. Every asset we deploy is engineered to drive targeted, high-intent traffic directly into your pipeline.",
    body: "Content creation without a system is merely a gamble. Our Strategic Architecture phase eliminates guesswork. We run comprehensive data audits on your competitors, define exact viewer avatars, and create rigid content pillars so we know who we are targeting and how they convert before we hit record.",
  },
  {
    num: "02",
    id: "protocol-audience",
    title: "Audience Acquisition",
    lead: "Algorithmic alignment is not luck; it's a science. We execute rapid A/B testing on hooks, formats, and pacing to permanently lock into the feeds of your most valuable demographic.",
    body: "By dissecting short-form video retention graphs, we optimize the first 3 seconds of every video to target greater than 70% viewership. Once we capture attention, we utilize psychological pacing and narrative structures to keep viewers watching until the final call to action.",
  },
  {
    num: "03",
    id: "protocol-editing",
    title: "Cinematic Editing",
    lead: "Attention is the new oil, and retention is how we refine it. We elevate raw footage with cinematic color grading, visceral sound design, and hypnotic motion graphics to command absolute focus.",
    body: "In a feed full of generic templates, extreme quality is the ultimate pattern interrupt. Using advanced VFX, 3D tracking, and intricate soundscapes, we transform standard talking-head videos into premium micro-documentaries that exude authority.",
  },
  {
    num: "04",
    id: "protocol-branding",
    title: "Brand Positioning",
    lead: "We don't just build an audience; we build category authority. By cultivating a distinct, authoritative voice, we ensure your brand transcends being a commodity and becomes the undeniable industry standard.",
    body: "Views are meaningless without trust. We architect your content so that every video reinforces your unique value proposition—pre-selling prospects through high-status, omnipresent brand positioning.",
  },
];

