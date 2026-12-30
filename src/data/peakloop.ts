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

export interface ShowcaseBeat {
  label: string;
  timing: string;
  focus: string;
  description: string;
  strategy: string;
  visualPacing: string;
}

export interface ShowcaseFormat {
  id: string;
  category: string;
  deliverableFormat: string;
  title: string;
  summary: string;
  niches: string[];
  beatBreakdown: ShowcaseBeat[];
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
      {
        label: "0—3s Bold POV Hook + Credibility Frame",
        timing: "0-3s",
        focus: "Pattern-Interrupt POV Hook",
        description:
          "Open with a direct contrarian insight grounded in real client stakes so your ideal buyer stops scrolling immediately.",
        strategy:
          "Sync spoken line, crisp kinetic headline, and founder framing around one clear claim.",
        visualPacing: "Tight medium shot + headline lock + subtle push-in",
      },
      {
        label: "3—22s Real Client Tension & Mistake Breakdown",
        timing: "3-22s",
        focus: "Diagnose the Expensive Mistake",
        description:
          "Expose the exact bottleneck costing prospects time or revenue using causal 'but' and 'therefore' story transitions.",
        strategy:
          "Bridge empathy into authority before pitching any solution.",
        visualPacing: "A-roll cutaways + screen receipts every 2-3s",
      },
      {
        label: "22—48s Proof-Backed Mechanism + Visual Callouts",
        timing: "22-48s",
        focus: "Rehook & Tangible Proof",
        description:
          "Reset attention around the 22-second mark, then walk through your repeatable system using real metrics or client frames.",
        strategy:
          "Let proof carry conviction instead of vague agency claims.",
        visualPacing: "Tracked UI callouts + keyframed zoom on proof",
      },
      {
        label: "48—60s Direct Inbound Enquiry CTA",
        timing: "48-60s",
        focus: "Low-Friction Lead Conversion",
        description:
          "Close with one clear next step tied directly to the problem unpacked—either a keyword DM trigger or discovery call.",
        strategy:
          "Keep the closing beat punchy while momentum is highest.",
        visualPacing: "Clean lower-third CTA card + ambient SFX sting",
      },
    ],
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
      {
        label: "0—3s Scroll-Stopping Texture / Product Reveal",
        timing: "0-3s",
        focus: "Sensory Hero Frame",
        description:
          "Lead with the sharpest macro texture, pour, or unboxing moment paired with an instant outcome statement.",
        strategy:
          "Visually qualify shoppers in frame one without slow intro logos.",
        visualPacing: "Macro close-up + crisp foley snap + bold 4-word hook",
      },
      {
        label: "3—15s Core Problem & Tactile Demo in Action",
        timing: "3-15s",
        focus: "Problem-to-Application Payoff",
        description:
          "Show the everyday friction your customer hates, then cut directly into real hands-on product application.",
        strategy:
          "Replace generic feature lists with visible transformation.",
        visualPacing: "1.5s tactile cuts + clean caption callouts",
      },
      {
        label: "15—32s Social Proof & Differentiation Beat",
        timing: "15-32s",
        focus: "Why This Beats Alternatives",
        description:
          "Highlight one signature ingredient, craft detail, or customer reaction that separates your SKU from cheaper lookalikes.",
        strategy:
          "Anchor perceived value so price objections drop.",
        visualPacing: "Split-screen comparison + review sticker overlay",
      },
      {
        label: "32—45s Offer-Driven Conversion CTA",
        timing: "32-45s",
        focus: "Cart & Order Action",
        description:
          "End on the finished product beside a clear bundle, shade, or link-in-bio action that turns intent into checkout.",
        strategy:
          "Tie urgency to the exact SKU shown on screen.",
        visualPacing: "Hero packshot + crisp offer pill + clean swoosh out",
      },
    ],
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
      {
        label: "0—3s Recognizable Local Hook + Atmosphere Shot",
        timing: "0-3s",
        focus: "Hyper-Local Hook & Vibe",
        description:
          "Anchor the opening second in your neighbourhood and signature space so local viewers immediately recognize it is for them.",
        strategy:
          "Pair familiar local context with an irresistible visual peek.",
        visualPacing: "Smooth doorway gimbal glide + bold location pin text",
      },
      {
        label: "3—18s Behind-the-Scenes Craft & Team Showcase",
        timing: "3-18s",
        focus: "Human Trust & Execution",
        description:
          "Spotlight your specialists in motion—prep, precision tools, hygiene, or warmth—so first-time visitors feel comfortable booking.",
        strategy:
          "People visit local businesses when they trust the team inside.",
        visualPacing: "Handheld detail cuts + natural ambient sound bed",
      },
      {
        label: "18—32s Transformation / Client Experience Proof",
        timing: "18-32s",
        focus: "Before-to-After Experience",
        description:
          "Reveal the finished result, plated dish, or satisfied client reaction so prospects can picture themselves walking in.",
        strategy:
          "Bridge behind-the-scenes craft into an aspirational outcome.",
        visualPacing: "Match-cut reveal + warm reaction close-up",
      },
      {
        label: "32—45s Location, Booking & Walk-In CTA",
        timing: "32-45s",
        focus: "Maps, Hours & Booking Prompt",
        description:
          "Close with landmark directions, hours, and a direct prompt to book via bio, WhatsApp, or save for the weekend.",
        strategy:
          "Remove every ounce of friction between watching and visiting.",
        visualPacing: "Exterior sign-off + clean address & booking overlay",
      },
    ],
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
      {
        label: "0—3s Specific Promise + Pattern-Break Visual",
        timing: "0-3s",
        focus: "Specific Outcome Hook",
        description:
          "Name the exact skill or fix the viewer will walk away with in the first line, backed by a crisp visual contrast.",
        strategy:
          "Skip long throat-clearing so completion rate starts high.",
        visualPacing: "High-contrast framing + kinetic 1-line title card",
      },
      {
        label: "3—24s Fast Step-by-Step Visual Breakdown",
        timing: "3-24s",
        focus: "Step-by-Step Value Delivery",
        description:
          "Deliver the promised value through rapid, high-retention visual steps. Use fast cuts (1.5-2s), clear on-screen numbering, and dynamic live b-roll or screen recordings.",
        strategy:
          "Keep every beat moving forward with zero filler.",
        visualPacing: "Fast cuts + text overlays",
      },
      {
        label: "24—45s 20s Rehook + Common Pitfall Twist",
        timing: "24-45s",
        focus: "Mid-Reel Pattern Reset",
        description:
          "Pivot at 24s with the silent mistake most learners make when applying step two, re-earning attention through the finale.",
        strategy:
          "Use 'but' and 'therefore' tension to spike 50%+ retention.",
        visualPacing: "Punch-in zoom + warning callout + SFX transition",
      },
      {
        label: "45—60s Free Resource / Keyword CTA",
        timing: "45-60s",
        focus: "Save, Share & Lead Capture",
        description:
          "Offer a free checklist, template, or breakdown tied directly to the lesson via a single keyword comment CTA.",
        strategy:
          "Turn saves and comments into qualified pipeline automatically.",
        visualPacing: "Resource preview mock + clean keyword badge",
      },
    ],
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
