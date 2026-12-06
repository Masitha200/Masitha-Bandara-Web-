export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Category =
  | "Programming"
  | "Machine Learning"
  | "Web"
  | "Computer Science"
  | "Tools";

export type Accent = "rust" | "sage" | "gold" | "slate" | "plum" | "ocean";

export type Lesson = {
  slug: string;
  number: number;
  title: string;
  summary: string;
  duration: string;
  takeaways: string[];
  videoId?: string;
  published?: string;
  code?: { language: string; label: string; body: string };
};

export type Series = {
  slug: string;
  title: string;
  sinhala: string;
  tagline: string;
  description: string;
  category: Category;
  level: Level;
  status: "Completed" | "Ongoing" | "Upcoming";
  accent: Accent;
  featured?: boolean;
  playlistId?: string;
  totalPlanned?: number;
  lessons: Lesson[];
};

export const site = {
  name: "Masitha Bandara",
  role: "Advanced IT, taught properly",
  tagline: "Deep tech, simple widihata.",
  description:
    "Video series on machine learning, Python, modern web engineering and computer science — in Sinhala and English. Watch on YouTube, go deeper here.",
  email: "masitha084tha@gmail.com",
  youtubeHandle: "@MasithaBandara-m1d",
  youtubeUrl: "https://www.youtube.com/@MasithaBandara-m1d",
  education: {
    status: "Undergraduate",
    degree: "BSc (Hons) Computer Science",
    university: "London Metropolitan University",
  },
  socials: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/@MasithaBandara-m1d",
    },
    { label: "GitHub", href: "https://github.com/Masitha200" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/masitha-bandara-4ba615277/",
    },
    { label: "X", href: "https://x.com/masithabandara" },
  ],
};

export const series: Series[] = [
  {
    "slug": "machine-learning",
    "title": "Machine Learning",
    "sinhala": "මුල සිට සරලව",
    "tagline": "AI, ML and Python — mulinma, hariyata.",
    "description": "The playlist starts from the absolute basics: what AI, ML and deep learning really are, the five main learning types, setting up Google Colab, and the Python you need to handle data. New episodes are added to the YouTube playlist.",
    "category": "Machine Learning",
    "level": "Beginner",
    "status": "Ongoing",
    "accent": "sage",
    "featured": true,
    "playlistId": "PLDT40Uozr19I",
    "totalPlanned": 50,
    "lessons": [
      {
        "slug": "ai-ml-deep-learning",
        "number": 1,
        "title": "Machine Learning | මුල සිට සරලව | 01",
        "summary": "AI, machine learning and deep learning — what each term actually means, how they relate, and where ML fits in the real world.",
        "duration": "18:02",
        "published": "2026-11-21T10:37:25+00:00",
        "videoId": "2wubUvWhnlY",
        "takeaways": [
          "AI is the broad field; ML is one approach inside it.",
          "Deep learning is ML built with neural networks.",
          "ML learns patterns from examples, not hand-written rules."
        ]
      },
      {
        "slug": "five-types-of-machine-learning",
        "number": 2,
        "title": "Machine learning | ප්‍රධාන Machine Learning ආකාර 05 | 02",
        "summary": "The five main ways a computer learns from data: supervised, unsupervised, semi-supervised, self-supervised and reinforcement learning.",
        "duration": "17:47",
        "published": "2026-11-22T13:38:07+00:00",
        "videoId": "iN081tHTZVQ",
        "takeaways": [
          "Supervised learning learns from labelled examples.",
          "Unsupervised learning finds structure without labels.",
          "Reinforcement learning improves through rewards and feedback."
        ]
      },
      {
        "slug": "environment-setup-google-colab",
        "number": 3,
        "title": "Machine Learning | Environment Setup සිංහල | 03",
        "summary": "Set up a working ML environment with Google Colab — no installs, free GPU/TPU, and a notebook ready to run your first cell.",
        "duration": "18:41",
        "published": "2026-11-23T11:49:52+00:00",
        "videoId": "UBH2jyZqO-k",
        "takeaways": [
          "Google Colab runs notebooks in the browser with nothing to install.",
          "Free GPU and TPU runtimes are enough to start learning.",
          "A notebook is the fastest way to test ML code end to end."
        ]
      },
      {
        "slug": "python-basics-for-ml",
        "number": 4,
        "title": "Machine Learning | ML සඳහා මූලික Python මූලිකාංග | 04",
        "summary": "The Python essentials for ML: variables, data types, lists and dictionaries, practised in Google Colab with a small data task.",
        "duration": "37:58",
        "published": "2026-11-24T05:10:19+00:00",
        "videoId": "p4oNlt7WwcE",
        "takeaways": [
          "Variables hold the values your program works with.",
          "Lists and dictionaries organise real, messy data.",
          "Data types decide which operations are valid."
        ]
      }
    ]
  }
];

export const categories: Category[] = Array.from(
  new Set(series.map((item) => item.category)),
);

export const resources = [
  {
    slug: "python-starter-kit",
    title: "Python Starter Kit",
    description:
      "A clean starter script with a virtual environment guide, type hints and a tiny CLI skeleton.",
    file: "/resources/python-starter.py",
    type: "Python",
    size: "2 KB",
    accent: "rust" as Accent,
  },
  {
    slug: "html-css-template",
    title: "HTML / CSS Page Template",
    description:
      "A semantic, responsive page shell with fluid type, a grid layout and accessible defaults.",
    file: "/resources/page-template.html",
    type: "HTML",
    size: "7 KB",
    accent: "gold" as Accent,
  },
  {
    slug: "ml-project-checklist",
    title: "ML Project Checklist",
    description:
      "The pre-flight questions to answer before training, plus evaluation and deployment checks.",
    file: "/resources/ml-checklist.md",
    type: "Markdown",
    size: "3 KB",
    accent: "sage" as Accent,
  },
  {
    slug: "git-cheat-sheet",
    title: "Git Command Cheat Sheet",
    description:
      "The twenty commands that cover daily work, grouped by intent — with recovery notes.",
    file: "/resources/git-cheatsheet.md",
    type: "Markdown",
    size: "3 KB",
    accent: "slate" as Accent,
  },
  {
    slug: "vscode-setup",
    title: "VS Code Setup Guide",
    description:
      "Extensions, settings and keybindings for Python and web development without extension bloat.",
    file: "/resources/vscode-setup.md",
    type: "Markdown",
    size: "3 KB",
    accent: "ocean" as Accent,
  },
  {
    slug: "dsa-patterns",
    title: "DSA Pattern Sheet",
    description:
      "Twelve problem patterns, the signal that reveals each one, and the complexity to expect.",
    file: "/resources/dsa-patterns.md",
    type: "Markdown",
    size: "4 KB",
    accent: "plum" as Accent,
  },
];

export function getSeries(slug: string): Series | undefined {
  return series.find((item) => item.slug === slug);
}

export function getLesson(seriesSlug: string, lessonSlug: string) {
  const parent = getSeries(seriesSlug);
  if (!parent) return undefined;
  const index = parent.lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  if (index === -1) return undefined;
  return {
    series: parent,
    lesson: parent.lessons[index],
    prev: index > 0 ? parent.lessons[index - 1] : undefined,
    next: index < parent.lessons.length - 1 ? parent.lessons[index + 1] : undefined,
  };
}

export const totalLessons = series.reduce((sum, item) => sum + item.lessons.length, 0);
