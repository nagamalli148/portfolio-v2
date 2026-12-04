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
  chapter: string;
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
  engineering: {
    eyebrow: string;
    title: string;
    description: string;
    capabilities: {
      title: string;
      description: string;
      tools: string[];
    }[];
    orientation: {
      title: string;
      description: string;
    };
  };
  learningProject: {
    eyebrow: string;
    project: {
      title: string;
      description: string;
      tools: string[];
    };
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
    description: string;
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
    understand: string[];
    shape: string[];
    buildLabel: string;
    build: string[];
    deliverLabel: string;
    deliver: string[];
    toolsLabel: string;
    tools: string[];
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
    role: "UI Engineer and UX Designer",
    tagline: "I now bring an engineer's eye and a designer's care",
    intro:
      "Five years in software taught me how the pieces behind a screen fit together. Listening to users showed me where those systems can feel confusing or incomplete. Now I bring both perspectives to the work, making digital products clearer, more useful, and dependable.",
    logoName: "Malli",
    portrait: "/images/profile/myphoto.webp",
    portraitAlt: "Naga Malleswari smiling at a community event",
    portraitNote: "Always curious",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "AI project", href: "#ai-project" },
    { label: "Engineering", href: "#engineering" },
    { label: "Community", href: "#leadership" },
    { label: "Journey", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  heroActions: [
    { label: "See the work", href: "#work" },
    { label: "Download Resume", href: "/nagamalli_resume.pdf" },
  ],
  resumeLabel: "Resume",
  heroTags: [
    "Frontend Engineering",
    "Vue.js & Nuxt.js",
    "React",
    "REST APIs",
    "Product Design",
    "UX Research",
    "Interaction Design",
    "Prototyping",
    "Design Systems",
    "AI-assisted Development",
  ],
  work: {
    eyebrow: "Selected work",
    title: "Ideas shaped by listening, made real through design.",
    caseStudyLabel: "View case study",
  },
  engineering: {
    eyebrow: "Engineering and design",
    title: "From the interface to the systems behind it",
    description:
      "Across healthcare and finance, I’ve built interfaces, connected APIs, and supported software in production. Seeing how the pieces fit together helps me shape experiences that work for people and the teams behind them.",
    capabilities: [
      {
        title: "Frontend architecture",
        description:
          "Healthcare and finance projects gave me room to build with Vue, Nuxt, and React. In larger applications, Higher-Order Components and Pinia helped keep shared patterns and state consistent.",
        tools: [
          "Vue.js",
          "Nuxt.js",
          "React",
          "Quasar",
          "Tailwind CSS",
          "Oracle ADF",
          "JavaScript",
          "Pinia",
          "Reusable components",
        ],
      },
      {
        title: "APIs & workflow logic",
        description:
          "A screen is only part of the work. I’ve connected interfaces to REST APIs and databases, then built the logic behind clinical orders, staff schedules, invoice automation, and reports.",
        tools: [
          "Node.js",
          "REST APIs",
          "MySQL",
          "Java / JDBC",
          "SQL",
          "SOA",
          "MongoDB",
          "Python",
        ],
      },
      {
        title: "Cloud, delivery & reliability",
        description:
          "From AWS Lambda services to Bitbucket Pipelines, I’ve supported software from development through production. When an issue appears, I work with product and QA to trace it and help put things right.",
        tools: [
          "AWS Lambda",
          "Docker",
          "Bitbucket Pipelines",
          "Git",
          "Jira",
        ],
      },
    ],
    orientation: {
      title: "Design-aware engineering",
      description:
        "Conversations with clinicians, nurses, and people who aren’t technical have shown me where workflows become confusing. Their perspective helps guide the design and engineering choices behind the software.",
    },
  },
  learningProject: {
    eyebrow: "A project I built",
    project: {
      title: "Learning simulations for school students",
      description:
        "For government-school students, I built and deployed web simulations that make lessons interactive. That work has led me to explore a conversational learning assistant grounded in trusted learning materials.",
      tools: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Prompt engineering",
        "AI-assisted development",
      ],
    },
  },
  about: {
    eyebrow: "Design practice",
    title: "I start by listening.",
    description:
      "Before I sketch, I want to understand the person, the task, and what is getting in the way. That approach has travelled with me through healthcare, finance, education, and community projects, helping me make experiences easier to understand and use.",
    aside:
      "I keep asking: does this make sense to the person using it?",
    captions: ["sketching ideas", "working through a design", "making it together"],
  },
  projects: [
    {
      name: "PayNora",
      category: "Fintech",
      description:
        "A payment app concept for older adults who worry about making a costly mistake. Guided steps and a practice mode let people try a payment before using real money.",
      bullets: [
        "Made the next step easier to find",
        "Added a practice flow with no real money involved",
        "Explored voice guidance and support for larger payments",
      ],
      role: "UX research and product design",
      timeframe: "",
      technologies: ["User research", "Product design", "Figma", "FigJam", "Prototyping"],
      links: {
        caseStudy: "/paynora",
      },
      images: [
        "/images/paynora/paynora.webp",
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
        "A study companion for students preparing for competitive exams. It brings study tools and emotional support together, with a reset flow to help students pause after a setback and find their way back to studying.",
      bullets: [
        "Put study tools and emotional support in one place",
        "Used softer colours and rounded shapes",
        "Designed a reset flow for returning to study after a setback",
      ],
      role: "Lead UX",
      timeframe: "",
      technologies: ["UX research", "Visual design", "Prototyping", "Usability testing", "Design systems"],
      links: {
        caseStudy: "/headroom",
      },
      images: [
        "/images/headroom/headroom.webp",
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
    eyebrow: "The path so far",
    title: "Design taught me to see the details. Engineering taught me how they work.",
    description:
      "Before design lived on a screen, it lived in my notebook. I have always loved rangoli: collecting patterns I came across, saving them, drawing my own, and taking part in competitions. In college, the computer became a new canvas. As I explored digital tools, graphic design, and software development, I found I did not have to choose between creativity and technology. Since 2018, design has stayed beside my software career, and today I enjoy bringing the two together to create thoughtful experiences for people.",
  },
  experience: [
    {
      chapter: "Design practice",
      title: "Independent Designer",
      role: "UX research, visual design and digital experiences",
      timeframe: "2018 to present",
      description:
        "Community groups, small businesses, and education projects were where I first shaped visual identities and communications. That work grew into research and prototyping to help teams make their digital experiences clearer.",
    },
    {
      chapter: "Software in production",
      title: "Cognizant Technology Solutions",
      role: "Programmer Analyst / Associate Developer",
      timeframe: "March 2021 to June 2024",
      description:
        "At Cognizant, I worked on an invoice and reporting platform for a global financial services client. I built Oracle ADF and React screens, Java automation, REST workflows, and SQL reports, while helping investigate production issues and onboard new developers.",
    },
    {
      chapter: "Healthcare workflows",
      title: "Monad Health",
      role: "Full Stack Developer, EHR Platform",
      timeframe: "June 2024 to October 2026",
      description:
        "At Monad Health, I built Vue and Nuxt interfaces and Node.js APIs for a healthcare platform serving home health and other care services. I worked on referrals, orders, scheduling, and billing with clinicians, nurses, product, and QA, and supported shared components, clinical checks, AWS services, and production releases.",
    },
  ],
  communitySection: {
    eyebrow: "Beyond the screen",
    title: "Some of my best lessons came from working with people.",
    description:
      "Mentoring students, organising events, and working across different backgrounds taught me to listen before reaching for a solution. That habit still shapes how I work with teams and communities.",
    linkLabel: "See my design work",
  },
  community: [
    {
      name: "SwechaAP",
      role: "Community Organizer and Graphic Designer",
      timeframe: "2017 to present",
      description:
        "At technical camps and community events, I’ve mentored more than 30 student teams. I’ve also contributed Telugu localisation, graphic design, and talks at colleges across Andhra Pradesh.",
    },
    {
      name: "Global Shapers",
      role: "Design Lead",
      timeframe: "2025 to present",
      description:
        "I create communications for the organisation and work with developers on the community website.",
    },
    {
      name: "Design For Change",
      role: "",
      timeframe: "2025 to present",
      description:
        "Three design and innovation hackathons brought new challenges and collaborators. I received the Creative Finisher Award.",
    },
  ],
  education: [
    {
      degree: "B.Tech, Electronics & Communication Engineering",
      institution: "KL University",
      timeframe: "2017 to 2021",
      scoreLabel: "CGPA",
      score: "9.16",
    },
  ],
  skills: {
    eyebrow: "What I work with",
    title: "How I research, design, and build",
    educationLabel: "Education",
    understandLabel: "Listen and understand",
    shapeLabel: "Shape the experience",
    buildLabel: "Build the solution",
    deliverLabel: "Ship and maintain",
    toolsLabel: "Tools and collaboration",
    understand: [
      "User Interviews",
      "Research Synthesis",
      "Problem Framing",
      "Usability Testing",
      "Workflow Mapping",
      "Requirements Translation",
    ],
    shape: [
      "Interface Design",
      "Information Architecture",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Visual Design",
      "Figma",
      "Miro",
    ],
    build: [
      "Vue.js",
      "Nuxt.js",
      "React",
      "Quasar",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Node.js",
      "REST APIs",
      "MySQL",
      "Java / JDBC",
      "Pinia",
      "Reusable Components",
    ],
    deliver: [
      "AWS Lambda",
      "Docker",
      "Bitbucket Pipelines",
      "Git",
    ],
    tools: [
      "Jira",
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
    ],
  },
  facts: [
    {
      value: "30+",
      label: "student teams mentored in storytelling and wireframing",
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
      category: "Fintech, UX research and product design",
      statement: "Helping older adults feel more confident paying digitally.",
      intro:
        "Over two months, we explored how older adults could feel more at ease with digital payments through practice, clearer steps, and support that leaves them in control.",
      heroImage: "/images/paynora/paynora.webp",
      heroImageAlt:
        "PayNora app concept with a home screen and an option to practise payments",
      heroCaption:
        "Practice Mode lets people try a payment without using real money.",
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
          label: "Design anchors",
          text: "Senior Mode, Practice, and caregiver control",
        },
      ],
      sections: [
        {
          eyebrow: "Research",
          title: "The worry was not the tap. It was what might happen next.",
          paragraphs: [
            "We started with existing research, then spoke with six adults aged 55 to 72 and observed payments at home and in a shop. A mistake that felt hard to undo made people pause. They wanted reassurance, but they also wanted to stay in charge of their own payments.",
            "How might we help people feel more certain about a payment while keeping them in control?",
          ],
        },
        {
          eyebrow: "Synthesis and ideation",
          title: "People wanted guidance without giving up control.",
          paragraphs: [
            "People wanted to pay independently, but could be unsure about the next step. We made choices easier to scan and explored Senior Mode and Practice Mode. Fraud alerts and caregiver support remained ideas to research further.",
            "We pictured a shop owner paying a supplier. It was a familiar task, and she wanted to complete it herself rather than hand it over to someone else.",
            "That led to a concept with practice payments, clearer steps, and extra support for larger amounts.",
          ],
        },
        {
          eyebrow: "Visual direction",
          title: "A payment should be easy to read before it is easy to send.",
          paragraphs: [
            "Blue marks the main actions, familiar colours show status, and consistent spacing helps people scan the screen. Body text is at least 16 pixels, with labels sized for comfortable reading.",
          ],
        },
        {
          eyebrow: "The experience",
          title: "Before money moved, people had a moment to check.",
          paragraphs: [
            "Language support, voice guidance, trusted contacts, and fraud alerts also came up. Each needs more research before it can become a design decision.",
            "In moderated prototype sessions, most participants completed the Easy Mode task. Some left Practice Mode early, and controls placed too close together led to misclicks.",
            "These results came from prototype tests, not everyday use. We widened the spacing afterwards, and still need to test that change.",
          ],
        },
        {
          eyebrow: "What’s next",
          title: "The next question is whether this works in everyday life.",
          paragraphs: [
            "The prototype gave us an early indication, not a picture of everyday use. Next, I’d test whether the changes help people make payments confidently on their own.",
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
          description: "People paused when they weren’t sure a payment was correct.",
        },
        {
          title: "Too many choices got in the way",
          description: "Some people had trouble choosing where to start.",
        },
        {
          title: "Help, without taking over",
          description: "People wanted support while staying in control.",
        },
      ],
      decisions: [
        {
          title: "Senior Mode",
          description: "Fewer choices make the next step easier to spot.",
        },
        {
          title: "Practice Mode",
          description: "Try a payment before using real money.",
        },
        {
          title: "Caregiver control",
          description: "Extra support for larger payments, still to be tested.",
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
          description: "Familiar actions first, with Practice Mode easy to find.",
        },
        {
          title: "Practice",
          description: "A practice payment with no money involved.",
        },
        {
          title: "Payment",
          description: "Check the recipient and amount before paying.",
        },
        {
          title: "Safety check",
          description:
            "Ask for approval on larger payments. Everyday payments stay independent.",
        },
        {
          title: "Confirmation",
          description: "Show whether the payment went through and what to do next.",
        },
      ],
      testMetrics: [
        { value: "85.7%",         label: "completed the Easy Mode task" },
        {
          value: "66.7%",
          label: "of first-time users completed Practice Mode",
        },
        { value: "61.9%", label: "Misclicks on tightly spaced controls" },
        {
          value: "33.3%",
          label: "left when the flow felt unfamiliar or risky",
        },
      ],
      nextSteps: [
        "Test the wider spacing and check whether it reduces misclicks.",
        "Find out whether people can practise, then make a payment on their own.",
        "Learn whether caregiver alerts, voice, or language support help people stay in control.",
      ],
      gallery: [
        {
          src: "/images/paynora/paynora-prototype-senior.webp",
          alt:
            "PayNora Senior Mode home screen with large, clearly labelled payment actions and an entry to Practice Mode",
          caption: "Senior Mode home screen",
          presentation: "phone",
        },
        {
          src: "/images/paynora/paynora-prototype-practice-detail.png",
          alt:
            "PayNora Practice and Learning screen with a no-real-money notice, practice session, and safety resources",
          caption: "Practice and learning screen",
          presentation: "phone",
        },
        {
          src: "/images/paynora/research-board.webp",
          alt:
            "PayNora FigJam research board with primary interviews, secondary research, and synthesis notes",
          caption: "Interview notes and background research",
          presentation: "wide",
        },
      ],
      galleryTitle: "Main screens from the high-fidelity prototype",
      galleryTone: "blue",
    },
    headroom: {
      title: "Headroom",
      category: "EdTech, UX research and product design",
      statement:
        "A study companion for students facing exam pressure.",
      intro:
        "Over eight weeks, I led UX with a 10-person team. We spoke with students and parents, shaped the main flows, and tested an interactive prototype together.",
      heroImage: "/images/headroom/headroom.webp",
      heroImageAlt:
        "Headroom study companion app shown on two smartphones",
      heroCaption: "Study planning and support in one place.",
      overview: [
        {
          label: "Audience",
          text: "Students preparing for competitive exams",
        },
        {
          label: "Challenge",
          text: "Exam pressure can make it hard to get back on track",
        },
        {
          label: "Design anchors",
          text: "Study planning, in-flow support, and Burnout Reset",
        },
      ],
      sections: [
        {
          eyebrow: "Research",
          title: "The pressure students described went beyond a full study schedule.",
          paragraphs: [
            "We listened to students and parents, reviewed existing research, and looked at study and wellbeing apps. Their stories showed how pressure can build when students feel alone or fall behind.",
          ],
        },
        {
          eyebrow: "Synthesis and ideation",
          title: "Support needed to sit alongside studying, not replace it.",
          paragraphs: [
            "Arjun brings together patterns from our research. He wants private, practical support that helps him return to studying.",
            "We wanted students to be able to pause and begin again without feeling guilty.",
            "How Might We questions helped us sort our ideas and bring everyday study tools together with emotional support.",
          ],
        },
        {
          eyebrow: "Visual direction",
          title: "A softer visual language for difficult study days.",
          paragraphs: [
            "Soft gradients, frosted cards, rounded shapes, and coral buttons helped the screens feel less formal.",
            "Nohemi gives the headings their character, while Satoshi keeps interface text clear.",
            "A floating dot became the defining detail of the logo.",
          ],
        },
        {
          eyebrow: "Prototype and test",
          title: "Five flows turned the idea into something people could try.",
          paragraphs: [
            "We connected five flows in Figma and built an HTML prototype for the Ask AI and Buddy conversations. The AI prompts went through seven rounds of revision.",
            "These results are from prototype tasks, not long-term use. Participants rated onboarding 3.5 out of 5 for ease.",
          ],
        },
        {
          eyebrow: "What we learned",
          title: "Testing showed us where a second attempt was needed.",
          paragraphs: [
            "Research helped us keep studying at the centre of the product. Testing the main flows showed us where the experience lost people.",
            "When participants got stuck, we revised the steps that caused confusion.",
            "Next, I’d learn how Buddy, Vent, and Tracker fit into students’ everyday routines.",
            "The process reinforced the value of testing ideas early, then making changes with the team based on what we observed.",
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
          description: "Students often dealt with pressure on their own.",
        },
        {
          title: "Scores were hard to sit with",
          description:
            "Comparisons could show up before students had time to process a result.",
        },
        {
          title: "One missed day could derail the plan",
          description: "A strict schedule made it difficult to get back on track.",
        },
        {
          title: "Study support felt easier to approach",
          description:
            "Students found study support easier to approach than a mental health label.",
        },
      ],
      decisions: [
        {
          title: "Study tools",
          description: "Planner, Study Mode, and Tracker",
        },
        {
          title: "Support in the flow",
          description: "Ask AI, Buddy, Vent, and Burnout Reset",
        },
        {
          title: "A clear safeguard",
          description: "Emergency support stays free.",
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
      galleryTitle: "Burnout Reset prototype screens",
      galleryTone: "lilac",
    },
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Have a role or project in mind?",
    subtitle: "I’m open to remote or onsite roles and to working on useful products with good people.",
    question: "Choose how you’d like to connect.",
    productTitle: "Send me an email",
    productDescription: "Tell me a little about what you have in mind.",
    collaborationTitle: "Connect on LinkedIn",
    collaborationDescription: "Find me on LinkedIn",
    resumeLabel: "Download Resume",
    copyright: "© 2026 Naga Malleswari Chennamsetti",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/nagamalleswarichennamsetti/",
    github: undefined,
    email: "ch.nagamalli148@gmail.com",
    resume: "/nagamalli_resume.pdf",
    portfolio: "https://nagamalli.crevado.com/for-clients",
  },
};
