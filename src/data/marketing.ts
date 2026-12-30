export const IELTS_DROPDOWN_ITEMS = [
  { label: "IELTS Academic", href: "#ielts", desc: "University admission & professional registration" },
  { label: "IELTS General Training", href: "#ielts", desc: "Migration, work & secondary education" },
  { label: "Listening", href: "#ielts-modules", desc: "Practice sets, sectional & full tests" },
  { label: "Reading", href: "#ielts-modules", desc: "Timed passages & question types" },
  { label: "Writing", href: "#ielts-modules", desc: "Task 1, Task 2 & structured feedback" },
  { label: "Speaking", href: "#ielts-modules", desc: "Parts 1, 2 Cue Card & Part 3 practice" },
  { label: "Mock Tests", href: "#mock-platform", desc: "Full-length IELTS exam simulation" },
];

export const PTE_DROPDOWN_ITEMS = [
  { label: "PTE Academic", href: "#pte", desc: "Complete computer-based exam preparation" },
  { label: "Speaking", href: "#pte-modules", desc: "Read Aloud, Repeat Sentence, Describe Image" },
  { label: "Writing", href: "#pte-modules", desc: "Summarize Written Text & Write Essay" },
  { label: "Reading", href: "#pte-modules", desc: "Fill in the Blanks, MCQ & Re-order" },
  { label: "Listening", href: "#pte-modules", desc: "SST, HIW & Write From Dictation" },
  { label: "Mock Tests", href: "#mock-platform", desc: "Timed PTE Academic mock tests" },
];

export const HERO_HIGHLIGHTS = [
  "IELTS Practice",
  "PTE Practice",
  "Mock Examinations",
  "Performance Tracking",
];

export const IELTS_TRACKS = [
  {
    id: "ielts-academic",
    badge: "Academic Track",
    title: "IELTS Academic",
    description:
      "Designed for students planning higher education or professional registration in English-speaking countries.",
    highlights: [
      "Academic Reading passages & analytical charts",
      "Writing Task 1 report & Task 2 essay practice",
      "Listening, Reading, Writing & Speaking mock series",
    ],
  },
  {
    id: "ielts-general",
    badge: "General Track",
    title: "IELTS General Training",
    description:
      "Structured for candidates preparing for work experience, training programmes, or migration pathways.",
    highlights: [
      "Everyday workplace & social Reading texts",
      "Writing Task 1 letter writing & Task 2 essay",
      "Sectional drills & full-length timed mocks",
    ],
  },
];

export const IELTS_MODULES = [
  {
    key: "listening",
    title: "Listening",
    items: [
      "Listening practice questions",
      "Sectional tests",
      "Full-length mock tests",
    ],
  },
  {
    key: "reading",
    title: "Reading",
    items: [
      "Reading passages",
      "Different question types",
      "Timed practice",
    ],
  },
  {
    key: "writing",
    title: "Writing",
    items: [
      "Writing Task 1",
      "Writing Task 2",
      "Writing evaluation and feedback",
    ],
  },
  {
    key: "speaking",
    title: "Speaking",
    items: [
      "Part 1",
      "Part 2 Cue Card",
      "Part 3",
      "Speaking practice and feedback",
    ],
  },
] as const;

export const PTE_MODULES = [
  {
    key: "speaking",
    title: "Speaking",
    items: [
      "Read Aloud",
      "Repeat Sentence",
      "Describe Image",
      "Retell Lecture",
      "Answer Short Question",
    ],
  },
  {
    key: "writing",
    title: "Writing",
    items: [
      "Summarize Written Text",
      "Write Essay",
    ],
  },
  {
    key: "reading",
    title: "Reading",
    items: [
      "Reading and Writing Fill in the Blanks",
      "Multiple Choice",
      "Re-order Paragraphs",
    ],
  },
  {
    key: "listening",
    title: "Listening",
    items: [
      "Summarize Spoken Text",
      "Fill in the Blanks",
      "Highlight Incorrect Words",
      "Write From Dictation",
    ],
  },
] as const;

export const MOCK_PLATFORM_POINTS = [
  "Full-length IELTS mock tests",
  "IELTS sectional practice",
  "Full-length PTE mock tests",
  "PTE question-wise practice",
  "Timed examinations",
  "Test result reports",
  "Performance tracking",
];

export const STUDENT_BENEFITS = [
  "Structured practice",
  "Realistic mock examinations",
  "Individual skill practice",
  "Performance reports",
  "Progress tracking",
  "Video lessons where available",
];

export const INSTITUTE_FEATURES = [
  "Student management",
  "Batch management",
  "IELTS question bank",
  "PTE question bank",
  "IELTS and PTE test builder",
  "Test assignments",
  "Result management",
  "Performance analytics",
  "Institute branding",
  "Custom institute logo",
  "Dedicated institute subdomain",
];

export const BRANDED_COACHING_PORTALS = [
  {
    id: "portal-abc",
    name: "ABC IELTS & PTE Centre",
    initials: "AB",
    subdomain: "abc.quizora.com",
    primaryColor: "#3157C8",
    softBg: "#EFF3FC",
    tagline: "IELTS Academic, General & PTE Portal",
    students: "480",
    tests: "36 Mock Tests",
    sampleTracks: ["IELTS Listening Mock #05", "PTE Read Aloud Drill"],
  },
  {
    id: "portal-xyz",
    name: "XYZ Global English Academy",
    initials: "XY",
    subdomain: "xyz.quizora.com",
    primaryColor: "#16A36A",
    softBg: "#ECFDF5",
    tagline: "Branded Band-Score Preparation Hub",
    students: "920",
    tests: "54 Mock Tests",
    sampleTracks: ["IELTS Writing Task 2", "PTE Write From Dictation"],
  },
];

export const PRICING_CATEGORIES = {
  ielts: [
    {
      name: "IELTS Starter",
      price: "$19",
      period: "/ month",
      desc: "Self-paced sectional practice for foundational readiness.",
      featured: false,
      cta: "Start Practice",
      href: "/login?role=student",
      features: [
        "IELTS Academic & General modules",
        "Listening & Reading sectional sets",
        "5 full-length IELTS mock tests",
        "Basic performance tracking",
      ],
    },
    {
      name: "IELTS Complete",
      price: "$39",
      period: "/ month",
      desc: "Structured practice across all four IELTS skills.",
      featured: true,
      cta: "Explore IELTS",
      href: "/login?role=student",
      features: [
        "All 4 modules (L, R, W, S)",
        "20 full-length IELTS mock tests",
        "Writing Task 1 & 2 practice library",
        "Speaking Cue Card sets & history",
      ],
    },
    {
      name: "IELTS Guided",
      price: "$69",
      period: "/ month",
      desc: "For learners seeking intensive mock practice & feedback.",
      featured: false,
      cta: "Get Started",
      href: "/login?role=student",
      features: [
        "Unlimited sectional practice",
        "40 full-length timed mock exams",
        "Demo feedback rubric checklists",
        "Detailed weak-area reports",
      ],
    },
  ],
  pte: [
    {
      name: "PTE Starter",
      price: "$19",
      period: "/ month",
      desc: "Question-wise practice across key PTE Academic tasks.",
      featured: false,
      cta: "Start Practice",
      href: "/login?role=student",
      features: [
        "Read Aloud & Repeat Sentence sets",
        "Fill in the Blanks & Re-order drills",
        "5 full-length PTE mock tests",
        "Test history & timing log",
      ],
    },
    {
      name: "PTE Complete",
      price: "$39",
      period: "/ month",
      desc: "Comprehensive PTE Academic exam preparation.",
      featured: true,
      cta: "Explore PTE",
      href: "/login?role=student",
      features: [
        "All Speaking, Writing, Reading & Listening tasks",
        "20 full-length PTE mock tests",
        "Summarize Spoken/Written Text sets",
        "Skill-wise progress reports",
      ],
    },
    {
      name: "PTE Intensive",
      price: "$69",
      period: "/ month",
      desc: "High-volume mock testing before exam day.",
      featured: false,
      cta: "Get Started",
      href: "/login?role=student",
      features: [
        "Unlimited question-wise practice",
        "40 timed PTE Academic mock tests",
        "Write From Dictation speed packs",
        "Score trend tracking dashboard",
      ],
    },
  ],
  institute: [
    {
      name: "Institute Starter",
      price: "$49",
      period: "/ month",
      desc: "For boutique IELTS & PTE coaching centres.",
      featured: false,
      cta: "Register Institute",
      href: "/login?role=institute",
      features: [
        "Up to 100 active students",
        "IELTS & PTE question banks",
        "Batch & test assignments",
        "Custom institute logo & colour",
      ],
    },
    {
      name: "Institute Growth",
      price: "$119",
      period: "/ month",
      desc: "For growing academies managing multiple batches.",
      featured: true,
      cta: "Register Institute",
      href: "/login?role=institute",
      features: [
        "Up to 1,000 active students",
        "Full IELTS & PTE test builder",
        "Dedicated institute subdomain",
        "Analytics & result management",
      ],
    },
    {
      name: "Enterprise Academy",
      price: "Custom",
      period: "",
      desc: "For multi-branch IELTS/PTE coaching networks.",
      featured: false,
      cta: "Book a Demo",
      href: "#contact",
      features: [
        "Unlimited students & branches",
        "Custom white-label branding",
        "Faculty & role management",
        "Dedicated onboarding support",
      ],
    },
  ],
} as const;

export const DEMO_TESTIMONIALS = [
  {
    id: "rev-1",
    exam: "IELTS Academic",
    quote:
      "Practising Reading passages under the timer and reviewing each Listening section separately made my preparation much more disciplined.",
    author: "Demo Student Entry — IELTS",
    meta: "Illustrative Example · Band Practice",
    initials: "IA",
  },
  {
    id: "rev-2",
    exam: "PTE Academic",
    quote:
      "Having Read Aloud, Re-order Paragraphs, and Write From Dictation organised in one portal helped me focus directly on weaker question types.",
    author: "Demo Student Entry — PTE",
    meta: "Illustrative Example · PTE Mock Series",
    initials: "PA",
  },
  {
    id: "rev-3",
    exam: "Institute Portal",
    quote:
      "Assigning weekly IELTS and PTE mock tests batch-wise under our own coaching logo and subdomain keeps all student progress organised.",
    author: "Demo Institute Entry",
    meta: "Illustrative Example · Coaching Centre",
    initials: "IC",
  },
];

export const IELTS_PTE_FAQS = [
  {
    q: "What is included in IELTS preparation?",
    a: "Quizora covers both IELTS Academic and IELTS General Training tracks with structured practice for Listening, Reading, Writing (Task 1 & Task 2), and Speaking (Part 1, Part 2 Cue Card, and Part 3), alongside sectional and full-length mock tests.",
  },
  {
    q: "What is included in PTE preparation?",
    a: "Quizora includes PTE Academic preparation across Speaking (Read Aloud, Repeat Sentence, Describe Image, Retell Lecture, Answer Short Question), Writing (Summarize Written Text, Write Essay), Reading (Fill in the Blanks, MCQ, Re-order Paragraphs), and Listening (Summarize Spoken Text, Fill in the Blanks, Highlight Incorrect Words, Write From Dictation).",
  },
  {
    q: "Can I practise individual modules?",
    a: "Yes. Students can target individual IELTS or PTE skills with sectional practice sets whenever they want to strengthen a specific module.",
  },
  {
    q: "Are full-length mock tests available?",
    a: "Yes. Both IELTS and PTE include full-length timed mock examinations designed to mirror real exam pacing and structure.",
  },
  {
    q: "Can I track my test performance?",
    a: "Yes. The Student Dashboard provides test history, skill-wise performance charts, score trends, and weak-area highlights based on your completed attempts.",
  },
  {
    q: "How can an institute register?",
    a: "Click Register Institute to access the institute setup flow, configure your name, logo, and institute code, and start organising IELTS and PTE batches.",
  },
  {
    q: "Can institutes customise their branding?",
    a: "Yes. Coaching institutes can configure their own logo, institute name, brand colours, and a dedicated subdomain (such as abc.quizora.com) for their students.",
  },
  {
    q: "Can students access tests through their institute?",
    a: "Yes. Students sign in via Student Login and access all IELTS and PTE mock tests, assignments, and reports published by their institute.",
  },
];
