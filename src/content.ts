export type SocialLinks = {
  linkedin: string;
  github?: string;
  email: string;
  resume?: string;
  portfolio?: string;
};

export type Project = {
  name: string;
  category: string;
  description: string;
  bullets: string[];
  role: string;
  timeframe: string;
  technologies: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  images: string[];
};

export type Experience = {
  title: string;
  role: string;
  timeframe: string;
  description: string;
};

export type CommunityItem = {
  name: string;
  role: string;
  timeframe: string;
  description: string;
};

export type Education = {
  degree: string;
  institution: string;
  timeframe: string;
  scoreLabel: string;
  score: string;
};

export type Fact = {
  value: string;
  label: string;
};

export type CaseStudySection = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

export type CaseStudy = {
  title: string;
  category: string;
  statement: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  overview: {
    label: string;
    text: string;
  }[];
  sections: CaseStudySection[];
  figmaBoard?: string;
  designDocument?: string;
  uspDocument?: string;
  prototypeLinks?: {
    label: string;
    href: string;
  }[];
  insights?: {
    title: string;
    description: string;
  }[];
  decisions?: {
    title: string;
    description: string;
  }[];
  palette?: {
    name: string;
    hex: string;
  }[];
  experienceSteps?: {
    title: string;
    description: string;
  }[];
  testMetrics?: {
    value: string;
    label: string;
  }[];
  nextSteps?: string[];
  gallery?: {
    src: string;
    alt: string;
    caption: string;
    presentation: "phone" | "wide";
  }[];
  galleryTitle?: string;
  galleryTone?: "blue" | "lilac";
};

export type PortfolioContent = {
  profile: {
    name: string;
    fullName: string;
    role: string;
    tagline: string;
    intro: string;
    logoName: string;
    logoSuffix: string;
    portrait: string;
    portraitAlt: string;
    portraitNote: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  heroActions: {
    label: string;
    href: string;
  }[];
  resumeLabel: string;
  heroTags: string[];
  work: {
    eyebrow: string;
    title: string;
    caseStudyLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    captions: string[];
  };
  projects: Project[];
  journey: {
    eyebrow: string;
    title: string;
  };
  experience: Experience[];
  communitySection: {
    eyebrow: string;
    title: string;
    description: string;
    linkLabel: string;
  };
  community: CommunityItem[];
  education: Education[];
  skills: {
    eyebrow: string;
    title: string;
    educationLabel: string;
    understandLabel: string;
    shapeLabel: string;
    makeLabel: string;
    understand: string[];
    shape: string[];
    make: string[];
  };
  facts: Fact[];
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    question: string;
    productTitle: string;
    productDescription: string;
    collaborationTitle: string;
    collaborationDescription: string;
    resumeLabel: string;
    copyright: string;
  };
  caseStudies: {
    paynora: CaseStudy;
    headroom: CaseStudy;
  };
  links: SocialLinks;
};

export const portfolioContent: PortfolioContent = {
  profile: {
    name: "NagaMalli",
    fullName: "Naga Malleswari Chennamsetti",
    role: "UX Designer",
    tagline: "I turn real needs into clear experiences.",
    intro:
      "After five years building healthcare, fintech, and education software, I now bring an engineer's eye and a designer's care to the digital products people use every day.",
    logoName: "Malli",
    logoSuffix: ".",
    portrait: "/images/profile/myphoto.jpg",
    portraitAlt: "Naga Malleswari smiling at a community event",
    portraitNote: "curious by nature",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Community", href: "#leadership" },
    { label: "Journey", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  heroActions: [
    { label: "See the work", href: "#work" },
    { label: "Download Resume", href: "/resume.pdf" },
  ],
  resumeLabel: "Resume",
  heroTags: [
    "Product Design",
    "UX Research",
    "Interaction Design",
    "Human–AI Interaction Design",
    "Conversational UX",
    "Prototyping",
    "Design Systems",
    "Accessibility",
  ],
  work: {
    eyebrow: "Selected work",
    title: "Designing for the feeling underneath the problem",
    caseStudyLabel: "View case study",
  },
  about: {
    eyebrow: "Design practice",
    title: "Research first. Make it feel human.",
    description:
      "I move between conversations, sketches, flows, and prototypes to find the clearest expression of a real need. My work spans healthcare, fintech, education, branding, and digital experiences, with care for the people who have to live with the outcome.",
    aside:
      "From the first question to the final detail, I design for understanding.",
    captions: ["start with a sketch", "design, in context", "make it matter"],
  },
  projects: [
    {
      name: "PayNora",
      category: "Fintech",
      description:
        "A payments app built for senior and cautious users - the people most likely to fear a wrong tap. Guided flows, voice-assisted confirmation, and a risk-free practice mode let them build real confidence before real money moves.",
      bullets: [
        "Addressed fraud anxiety and fear of mistakes head-on",
        "Simplified navigation for low digital-confidence users",
        "Practice-based learning before live transactions",
      ],
      role: "UX Research + Product Design",
      timeframe: "Two-month team project",
      technologies: ["User Research", "UX Research", "Product Design", "Figma", "FigJam", "Prototyping"],
      links: {
        caseStudy: "/paynora",
      },
      images: [
        "/images/paynora/paynora.png",
        "/images/paynora/paynora.webp",
        "/images/paynora/paynora-prototype-practice-detail.png",
        "/images/paynora/paynora-prototype-senior.webp",
        "/images/paynora/research-board.jpeg",
        "/images/paynora/research-board.webp",
      ],
    },
    {
      name: "Headroom",
      category: "EdTech",
      description:
        "A study companion for students preparing for competitive exams - designed around burnout, not around streaks. Soft colour, rounded components, and gentle feedback keep the pressure down while the momentum stays up.",
      bullets: [
        "Designed for emotional pressure, not just productivity",
        "A calm visual system: soft colour, rounded forms, clear hierarchy",
        "Gentle feedback loops that support recovery, not guilt",
      ],
      role: "Lead UX",
      timeframe: "8 weeks",
      technologies: ["UX Research", "Visual Design", "Prototyping", "Usability Testing", "Design Systems"],
      links: {
        caseStudy: "/headroom",
      },
      images: [
        "/images/headroom/headroom.png",
        "/images/headroom/headroom.webp",
        "/images/headroom/headroom-reset-offer.png",
        "/images/headroom/headroom-reset-plan.png",
        "/images/headroom/colour-system.jpg",
        "/images/headroom/components.jpg",
        "/images/headroom/prototype-flow.jpeg",
        "/images/headroom/research_headroom.jpeg",
        "/images/headroom/research_headroom.webp",
      ],
    },
  ],
  journey: {
    eyebrow: "The journey",
    title: "A design practice grounded in how things get made",
  },
  experience: [
    {
      title: "Independent Designer",
      role: "UX Research, Visual Design & Digital Experiences",
      timeframe: "2018 - Present",
      description:
        "Created branding, visual communication, campaign, and promotional designs for community, business, education, and digital initiatives.",
    },
    {
      title: "Software development, Cognizant",
      role: "Enterprise Financial Invoice Automation",
      timeframe: "Mar 2021 - Jun 2024",
      description:
        "Built enterprise automation and reporting solutions, developing the systems thinking and collaboration habits that now support my design work.",
    },
    {
      title: "Product interfaces, Monad Health",
      role: "Elumina - EHR & Home Healthcare Platform",
      timeframe: "Mar 2024 - Present",
      description:
        "Supporting the design of an EHR and home healthcare platform, refining Referrals, Orders, Scheduling, and Billing Denials workflows through research with clinicians, nurses, and non-technical users.",
    },
  ],
  communitySection: {
    eyebrow: "Beyond the screen",
    title: "Design grows in community.",
    description:
      "Making, mentoring, and organising have shaped how I listen, collaborate, and bring people into the process.",
    linkLabel: "See my design work",
  },
  community: [
    {
      name: "SwechaAP",
      role: "Community Organizer and Graphic Designer",
      timeframe: "2017 - Present",
      description:
        "Mentored 30+ student teams through technical camps and community initiatives.",
    },
    {
      name: "Global Shapers",
      role: "Design Lead",
      timeframe: "2025 - Present",
      description:
        "creating organizational communication materials and collaborating with developers on the GSC website.",
    },
    {
      name: "Design For Change",
      role: "",
      timeframe: "2025 - Present",
      description:
        "Participated in three design and innovation hackathons and received a Creative Finisher Award.",
    },
  ],
  education: [
    {
      degree: "B.Tech, Electronics & Communication Engineering",
      institution: "KL University",
      timeframe: "2017 - 2021",
      scoreLabel: "CGPA",
      score: "9.16",
    },
  ],
  skills: {
    eyebrow: "Design toolkit",
    title: "The ways I turn questions into experiences",
    educationLabel: "Education",
    understandLabel: "Understand",
    shapeLabel: "Shape",
    makeLabel: "Make",
    understand: [
      "User Interviews",
      "Research Synthesis",
      "Problem Framing",
      "Design Thinking",
      "Usability Testing",
      "Competitive Research",
    ],
    shape: [
      "Interface Design",
      "Human-AI Interaction Design",
      "Conversational UX",
      "Information Architecture",
      "Prototyping",
      "Design Systems",
    ],
    make: ["Figma", "FigJam", "Claude", "Relume", "Lovable", "Jira"],
  },
  facts: [
    {
      value: "30+",
      label: "student teams mentored on story telling, wireframing",
    },
    {
      value: "3",
      label: "design and innovation hackathons",
    },
    {
      value: "1",
      label: "Creative Finisher Award",
    },
  ],
  caseStudies: {
    paynora: {
      title: "PayNora",
      category: "Fintech · Research + Product Design",
      statement: "Making digital payments feel safer for older adults.",
      intro:
        "Over two months, our team designed a payment app concept to help older adults practise safely and pay with confidence.",
      heroImage: "/images/paynora/paynora.png",
      heroImageAlt:
        "PayNora mobile app concept showing a clear home screen and an option to practise payments",
      heroCaption:
        "Practice Mode lets people try the flow before using real money.",
      overview: [
        {
          label: "Audience",
          text: "Older adults building confidence with digital payments",
        },
        {
          label: "Challenge",
          text: "A payment can feel hard to undo",
        },
        {
          label: "Project",
          text: "Two-month team project, from research to prototype",
        },
        {
          label: "Design anchors",
          text: "Senior Mode · Practice · Caregiver control",
        },
      ],
      sections: [
        {
          eyebrow: "01 · Research",
          title:
            "The hardest part wasn’t pressing Pay. It was trusting what happened next.",
          paragraphs: [
            "We paired secondary research with six interviews with adults aged 55–72 and observed payments at home and at a shop. The concern wasn’t just using the technology; it was making a mistake that felt hard to undo. People wanted reassurance without giving up independence.",
            "How might we help older adults feel sure about a payment without taking away their independence?",
          ],
        },
        {
          eyebrow: "02 · Synthesis & ideation",
          title:
            "We began designing for confidence, not just fewer steps.",
          paragraphs: [
            "People wanted to pay independently, but feared getting an important step wrong. We prioritized clearer choices and spacing, then developed Senior Mode and Practice Mode. Fraud alerts and caregiver support remained ideas to evaluate.",
            "A supplier payment shouldn’t mean asking someone else to take over.",
            "We designed around a shop owner paying a supplier—a familiar task she wanted to complete herself.",
            "Safe practice, clear payment steps, and support for larger amounts.",
          ],
        },
        {
          eyebrow: "03 · Visual direction",
          title:
            "We kept the interface calm and made important details easier to scan.",
          paragraphs: [
            "We used blue for main actions, familiar status colours, readable type, and consistent spacing to keep screens clear without feeling clinical.",
            "16px body text, clear type sizes, readable labels.",
          ],
        },
        {
          eyebrow: "04 · The experience",
          title: "We built in a pause before money changed hands.",
          paragraphs: [
            "We also explored language support, voice assistance, trusted contacts, and fraud alerts; each needs further research.",
            "Testing showed strong Easy Mode task success, alongside Practice Mode drop-off and misclicks on closely spaced controls.",
            "Moderated prototype results, not live use. We increased spacing after the misclicks, but haven’t retested that change.",
          ],
        },
        {
          eyebrow: "05 · What’s next",
          title: "Testing gave us a first read. There’s still more to learn.",
          paragraphs: [
            "The prototype gave us an early read, not a picture of everyday use. Next, we’d test whether the changes help people pay independently.",
          ],
        },
      ],
      figmaBoard:
        "https://www.figma.com/board/XGbj3h1HjS7xycSHDnjA8f/Mars?node-id=0-1&t=h24ShCx1prnRynMw-1",
      designDocument:
        "/documents/paynora/Visual_Design_Justification_optimized.pdf",
      uspDocument:
        "/documents/paynora/USP_UseCase_Document_optimized.pdf",
      insights: [
        {
          title: "Mistakes felt hard to undo",
          description: "Uncertainty made people pause before sending money.",
        },
        {
          title: "Too many choices got in the way",
          description: "People weren’t sure where to begin.",
        },
        {
          title: "Help, without taking over",
          description: "People wanted to handle everyday payments themselves.",
        },
      ],
      decisions: [
        {
          title: "Senior Mode",
          description: "Fewer choices make the first action easier to find.",
        },
        {
          title: "Practice Mode",
          description: "Rehearse a payment before using real money.",
        },
        {
          title: "Caregiver control",
          description: "Extra support for larger payments; still needs testing.",
        },
      ],
      palette: [
        { name: "Primary blue", hex: "#4472E9" },
        { name: "Neutral dark", hex: "#111827" },
        { name: "Success", hex: "#0F843E" },
        { name: "Alert", hex: "#D64545" },
        { name: "Warning", hex: "#AF7419" },
        { name: "Light gray", hex: "#F3F4F6" },
      ],
      experienceSteps: [
        {
          title: "Home",
          description: "Familiar actions first; Practice Mode easy to find.",
        },
        {
          title: "Practice",
          description: "A clear, no-money simulation.",
        },
        {
          title: "Payment",
          description: "Recipient and amount easy to check.",
        },
        {
          title: "Safety check",
          description:
            "Caregiver approval for larger payments; everyday payments stay independent.",
        },
        {
          title: "Confirmation",
          description: "A clear result and next step.",
        },
      ],
      testMetrics: [
        { value: "85.7%", label: "Completed the Easy Mode task" },
        {
          value: "66.7%",
          label: "First-time users completed Practice Mode",
        },
        { value: "61.9%", label: "Misclicks on tightly spaced controls" },
        {
          value: "33.3%",
          label: "Dropped off when the flow felt unfamiliar or risky",
        },
      ],
      nextSteps: [
        "Retest the wider spacing and measure whether misclicks go down.",
        "See whether someone can practise once, then complete a payment independently.",
        "Explore whether caregiver alerts, voice, or language support help without taking control away.",
      ],
      gallery: [
        {
          src: "/images/paynora/paynora-prototype-senior.webp",
          alt:
            "PayNora Senior Mode home screen with large, clearly labelled payment actions and an entry to Practice Mode",
          caption: "High-fidelity screen · Senior Mode home",
          presentation: "phone",
        },
        {
          src: "/images/paynora/paynora-prototype-practice-detail.png",
          alt:
            "PayNora Practice and Learning screen with a no-real-money notice, practice session, and safety resources",
          caption: "High-fidelity screen · Practice and learning",
          presentation: "phone",
        },
        {
          src: "/images/paynora/research-board.webp",
          alt:
            "PayNora FigJam research board with primary interviews, secondary research, and synthesis notes",
          caption: "Interview and desk research, brought together",
          presentation: "wide",
        },
      ],
      galleryTitle: "Main screens from the high-fidelity prototype",
      galleryTone: "blue",
    },
    headroom: {
      title: "Headroom",
      category: "EdTech · Research + Product Design",
      statement:
        "A study companion for exam pressure, shaped around how students actually study.",
      intro:
        "Over eight weeks, I led UX with our 10-person team—from student and parent research to an interactive prototype we tested together.",
      heroImage: "/images/headroom/headroom.png",
      heroImageAlt:
        "Headroom study companion app shown on two smartphones",
      heroCaption: "Study planning with support close at hand.",
      overview: [
        { label: "My role", text: "Lead UX" },
        { label: "Team", text: "10 people" },
        { label: "Timeline", text: "8 weeks" },
        {
          label: "What we made",
          text: "Research · UX · Prototype · Testing",
        },
      ],
      sections: [
        {
          eyebrow: "01 · Research",
          title: "Students needed more than another study plan.",
          paragraphs: [
            "We spoke with students and parents, reviewed existing research, and looked at study and wellbeing tools. It brought our focus to younger exam aspirants—and to the pressure that can build when they feel alone or fall behind.",
          ],
        },
        {
          eyebrow: "02 · Synthesis & ideation",
          title: "We chose a study companion, with support built in.",
          paragraphs: [
            "Arjun brings together patterns we heard: a disciplined student looking for private, practical support—not another pep talk.",
            "A way to reset and return to studying without guilt.",
            "We grouped ideas around How Might We questions and chose to bring everyday study tools and emotional support into the same experience.",
          ],
        },
        {
          eyebrow: "03 · Visual direction",
          title: "We wanted Headroom to feel calm, not clinical.",
          paragraphs: [
            "We called the visual direction Glass Sanctuary: soft gradients, frosted cards, rounded shapes, and coral actions to make a high-pressure product feel gentler.",
            "Product type: Nohemi for display · Satoshi for utility",
            "Brand mark: The Floating Dot: a small pause above the pressure.",
          ],
        },
        {
          eyebrow: "04 · Prototype & test",
          title:
            "We took five key flows from wireframes to a working prototype.",
          paragraphs: [
            "We connected five flows in Figma, then built an HTML prototype to try Ask AI and Buddy conversations. We refined the AI prompts over seven rounds.",
            "These are prototype task results, not long-term outcomes. Onboarding received an ease rating of 3.5/5.",
          ],
        },
        {
          eyebrow: "05 · What we learned",
          title: "What worked, what changed, and what I’d test next.",
          paragraphs: [
            "We turned student research into a study-first idea and tested its key flows.",
            "Testing showed us where people got stuck. We made those steps clearer.",
            "We’d test Buddy, Vent, and Tracker in students’ everyday routines.",
            "My biggest takeaway: test assumptions early, then decide what to change with the team—not from guesswork.",
          ],
        },
      ],
      figmaBoard:
        "https://www.figma.com/board/ZTZ3QDs0jjNj9oM6H3CSIi/Hackathon-8.0_Team-4?node-id=0-1&t=BGnzFMFSDFkmw7IO-1",
      designDocument:
        "/documents/headroom/Visual_Design_Justification_optimized.pdf",
      prototypeLinks: [
        {
          label: "Figma design file",
          href: "https://www.figma.com/design/vzzPcsVOsXL9cizrpbvGos/Hackathon-8.0_Team-4?node-id=1477-1852&t=dGemKbAnZOFQwzLJ-1",
        },
        {
          label: "Interactive prototype",
          href: "https://www.figma.com/proto/vzzPcsVOsXL9cizrpbvGos/Hackathon-8.0_Team-4?node-id=1477-1882&t=7hRkTXKRhT9iDPKT-0&scaling=min-zoom&content-scaling=fixed&page-id=1477%3A1852&starting-point-node-id=1477%3A1882",
        },
      ],
      insights: [
        {
          title: "Hard moments came late",
          description: "Students often faced them on their own.",
        },
        {
          title: "Scores were hard to sit with",
          description:
            "Comparisons could arrive before students had time to process.",
        },
        {
          title: "One missed day could derail the plan",
          description: "A strict schedule made it harder to start again.",
        },
        {
          title: "Study support felt easier to approach",
          description:
            "Students preferred it to a mental-health label.",
        },
      ],
      decisions: [
        {
          title: "Study tools",
          description: "Planner · Study mode · Tracker",
        },
        {
          title: "Support in the flow",
          description: "Ask AI · Buddy · Vent · Burnout Reset",
        },
        {
          title: "A clear safeguard",
          description: "Emergency support always free",
        },
      ],
      palette: [
        { name: "Coral", hex: "#FF8870" },
        { name: "Aubergine", hex: "#2A1F3A" },
        { name: "Peach", hex: "#F8D8CB" },
        { name: "Lavender", hex: "#E8E3F2" },
      ],
      experienceSteps: [
        { title: "Pressure builds", description: "" },
        { title: "A setback lands", description: "" },
        { title: "Existing support misses the moment", description: "" },
        { title: "Take a breath", description: "" },
        { title: "Find a way back to study", description: "" },
      ],
      testMetrics: [
        {
          value: "94%",
          label: "Onboarding + Home task completion",
        },
        {
          value: "31.6%",
          label: "Onboarding misclick rate",
        },
        { value: "89%", label: "Ask AI task completion" },
        { value: "100%", label: "Burnout Reset task completion" },
      ],
      nextSteps: [
        "Confirmed the subject before a study session.",
        "Added a first-use label to the Ask AI button.",
        "Cut the home tour from eight cards to five.",
        "Fixed JEE profiles defaulting to Biology.",
      ],
      gallery: [
        {
          src: "/images/headroom/research_headroom.webp",
          alt:
            "Headroom research board showing primary research synthesis and a competitive research matrix",
          caption: "Our primary and secondary research, brought together",
          presentation: "wide",
        },
        {
          src: "/images/headroom/prototype-flow.jpeg",
          alt:
            "Headroom prototype flow map showing connected screens and the progression from early flows to a working implementation",
          caption: "How the five prototype flows connect.",
          presentation: "wide",
        },
        {
          src: "/images/headroom/headroom-reset-offer.png",
          alt:
            "Burnout Reset screen noticing Arjun's late nights, venting, and shorter focus sessions before offering a reset day",
          caption: "Spot the pattern",
          presentation: "phone",
        },
        {
          src: "/images/headroom/headroom-reset-plan.png",
          alt:
            "A lighter reset-day plan for Arjun with a breathing break, a walk, and an easier study task",
          caption: "Start with small resets",
          presentation: "phone",
        },
      ],
      galleryTitle: "Burnout Reset · Prototype screens",
      galleryTone: "lilac",
    },
  },
  contact: {
    eyebrow: "A quiet open channel",
    title: "Bring me the question behind the brief.",
    subtitle: "Open to remote, onsite roles and thoughtful collaborations.",
    question: "What would you like to explore?",
    productTitle: "A product worth making",
    productDescription: "Start a private email",
    collaborationTitle: "A thoughtful collaboration",
    collaborationDescription: "Find me on LinkedIn",
    resumeLabel: "Download Resume",
    copyright: "© 2026 Naga Malleswari Chennamsetti · made with curiosity",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/nagamalleswarichennamsetti/",
    github: undefined,
    email: "ch.nagamalli148@gmail.com",
    resume: "/resume.pdf",
    portfolio: "https://nagamalli.crevado.com/for-clients",
  },
};
