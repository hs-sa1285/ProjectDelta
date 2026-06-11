export type CoverGroup = {
  heading: string | null;
  items: string[];
};

export type Session = {
  id: number;
  week: number;
  code: string; // system-style index, e.g. "W1·S01"
  title: string;
  focus: string;
  covers: CoverGroup[];
  outcome: string;
  insight: string;
};

export type WeekMeta = {
  week: number;
  theme: string;
};

export const PROGRAM = {
  name: "Project Delta",
  duration: "1 month",
  format: "7 sessions · 90–120 minutes each",
};

export const WEEKS: WeekMeta[] = [
  { week: 1, theme: "Foundation" },
  { week: 2, theme: "Execution" },
  { week: 3, theme: "Positioning" },
  { week: 4, theme: "Guidance" },
];

export const SESSIONS: Session[] = [
  {
    id: 1,
    week: 1,
    code: "W1·S01",
    title: "Understanding the Admissions System + Application Theme",
    focus: "How the system evaluates you — and the theme that ties everything together",
    covers: [
      {
        heading: null,
        items: [
          "Admissions system overview: what gets evaluated, and in what order",
          "How the admissions process actually works — step-by-step breakdown",
          "What the \u201ccheckpoints\u201d are in a strong application",
        ],
      },
      {
        heading: "Core focus: Application Theme",
        items: [
          "How to create a strong \u201ctheme\u201d for your application",
          "Multiple real examples of different themes",
          "How even average or mid profiles can stand out with the right positioning",
          "Building themes in real time — interactive breakdowns",
          "How your theme directly connects to extracurriculars, your main essay, and supplements",
        ],
      },
      {
        heading: "Execution layer",
        items: [
          "Managing ECs, projects, and competitions alongside academics",
          "Identifying the right university targets early — including Early Decision strategy",
        ],
      },
    ],
    outcome: "Clarity of the system — and a working application theme of your own.",
    insight:
      "Most students optimise effort. The system rewards students who optimise direction first.",
  },
  {
    id: 2,
    week: 1,
    code: "W1·S02",
    title: "Extracurricular Strategy: Types + Impact",
    focus: "Types of extracurriculars, their value, and how to raise impact",
    covers: [
      {
        heading: null,
        items: [
          "Full breakdown of extracurricular types",
          "Ranking EC categories by impact — what matters most vs least",
          "How to make any activity more meaningful and competitive",
          "Expansive list of EC opportunities across tiers",
          "Practical strategies and \u201chow-to\u201d approaches for execution",
        ],
      },
    ],
    outcome: "You can rank any activity by the impact it actually signals.",
    insight:
      "Ten activities at surface depth read as one activity. One activity at real depth reads as ten.",
  },
  {
    id: 3,
    week: 2,
    code: "W2·S03",
    title: "Framing & Execution of Activities",
    focus: "Describing, executing, and aligning activities with your theme",
    covers: [
      {
        heading: null,
        items: [
          "Writing strong activity descriptions — impact framing",
          "Performing activities efficiently without wasting time",
          "What separates a normal activity from a strategically framed one",
          "Aligning activities with your application theme",
          "Turning effort into visible impact — how admissions reads ECs",
        ],
      },
    ],
    outcome: "Every activity framed, described, and aligned with your theme.",
    insight:
      "Admissions never see what you did. They see how you describe it.",
  },
  {
    id: 4,
    week: 2,
    code: "W2·S04",
    title: "SAT Mastery",
    focus: "A focused session: question types, techniques, and high-yield patterns",
    covers: [
      {
        heading: null,
        items: [
          "Full SAT breakdown: question types + strategy revision",
          "Math + English techniques and shortcuts",
          "Time management strategies under pressure",
          "High-yield concepts and patterns",
        ],
      },
      {
        heading: "Resources included",
        items: [
          "300-word vocabulary list — memorisation focus",
          "Hard question bank practice strategies",
        ],
      },
      {
        heading: "Note",
        items: [
          "O-Level students may skip this session — a separate general Q&A will be arranged for them",
        ],
      },
    ],
    outcome: "A complete SAT attack plan — patterns, shortcuts, and resources.",
    insight:
      "The SAT is not a knowledge test. It's a pattern-recognition test with a time limit.",
  },
  {
    id: 5,
    week: 3,
    code: "W3·S05",
    title: "Essays & Supplements",
    focus: "Core storytelling — personal statements, supplements, and voice",
    covers: [
      {
        heading: null,
        items: [
          "Framing a strong opening — hook strategies",
          "What makes a compelling personal essay or supplement",
          "Common structures that can make you stand out",
          "Tone, voice, and writing style for top-tier essays",
          "How supplements differ from main essays",
        ],
      },
    ],
    outcome: "Essay clarity — structure, hooks, and tone before you write a word.",
    insight:
      "Admissions officers don't remember impressive essays. They remember specific ones.",
  },
  {
    id: 6,
    week: 3,
    code: "W3·S06",
    title: "Building a Complete Application Profile",
    focus: "How holistic evaluation works — and how to critique your own profile",
    covers: [
      {
        heading: null,
        items: [
          "How a full application is evaluated holistically",
          "Why some similar students succeed while others don't",
          "Critiquing real application examples",
          "Identifying weaknesses in profiles",
          "What makes applications stand out at a structural level",
        ],
      },
    ],
    outcome: "You can evaluate a full profile the way an admissions officer does.",
    insight:
      "Similar students get different results. The difference is rarely the credentials.",
  },
  {
    id: 7,
    week: 4,
    code: "W4·S07",
    title: "Personal Review + Application Direction",
    focus: "Individual direction, theme refinement, and final alignment",
    covers: [
      {
        heading: null,
        items: [
          "Individual guidance — one-by-one discussion format",
          "Refining and streamlining each student's application direction",
          "Brainstorming personal projects and EC ideas",
          "Defining or refining each student's application \u201ctheme\u201d",
          "Final strategy alignment for long-term execution",
        ],
      },
    ],
    outcome: "Full direction — a refined theme and a personal strategy you can execute.",
    insight: "The program ends here. The system you leave with doesn't.",
  },
];

export const WHATSAPP_URL = "https://chat.whatsapp.com/L5eiGywyG1DHdwS6xIDoXT";
