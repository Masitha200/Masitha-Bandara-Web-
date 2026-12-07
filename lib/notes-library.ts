import type { Accent, Level } from "@/lib/content";

export type NoteChapter = {
  number: number;
  title: string;
  summary: string;
  sections: string[];
};

export type NoteSubject = {
  slug: string;
  title: string;
  sinhala: string;
  description: string;
  accent: Accent;
  level: Level;
  pdf?: string;
  chapters: NoteChapter[];
};

export const noteSubjects: NoteSubject[] = [
  {
    slug: "python",
    title: "Python",
    sinhala: "Python සම්පූර්ණ සටහන්",
    description:
      "Programming basics to advanced Python, with examples, exercises and explanations in Sinhala and English.",
    accent: "gold",
    level: "Beginner",
    chapters: [
      {
        number: 1,
        title: "Python foundations",
        summary: "Variables, expressions, input/output and core data types.",
        sections: ["Getting started", "Variables", "Numbers and strings", "Basic operations"],
      },
      {
        number: 2,
        title: "Control flow",
        summary: "Make Python programs decide, repeat and handle conditions.",
        sections: ["If statements", "Loops", "Logic operators", "Nested control flow"],
      },
      {
        number: 3,
        title: "Data structures",
        summary: "Store and process collections of real-world information.",
        sections: ["Lists", "Tuples", "Dictionaries", "Sets"],
      },
      {
        number: 4,
        title: "Functions and modules",
        summary: "Write reusable, organised and testable Python code.",
        sections: ["Functions", "Parameters", "Return values", "Modules and packages"],
      },
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    sinhala: "Machine Learning සම්පූර්ණ සටහන්",
    description:
      "The complete concepts, mathematics, workflows and practical ML examples for serious study.",
    accent: "sage",
    level: "Beginner",
    chapters: [
      {
        number: 1,
        title: "AI, ML and data",
        summary: "Understand the learning types, terminology and end-to-end ML workflow.",
        sections: ["AI and ML", "Learning types", "Data and features", "Models"],
      },
      {
        number: 2,
        title: "Data preparation",
        summary: "Clean, transform and split data correctly before modelling.",
        sections: ["Missing values", "Encoding", "Scaling", "Train-test split"],
      },
      {
        number: 3,
        title: "Regression",
        summary: "Predict continuous values with linear and practical regression models.",
        sections: ["Linear regression", "Loss", "Gradient descent", "Evaluation"],
      },
      {
        number: 4,
        title: "Classification",
        summary: "Build and evaluate models that assign labels to observations.",
        sections: ["Logistic regression", "Confusion matrix", "Precision", "Recall"],
      },
    ],
  },
  {
    slug: "ict",
    title: "ICT",
    sinhala: "ICT සම්පූර්ණ සටහන්",
    description:
      "Structured ICT notes covering core theory, systems, networking, databases and digital security.",
    accent: "ocean",
    level: "Beginner",
    chapters: [
      {
        number: 1,
        title: "Information systems",
        summary: "Understand data, information, hardware, software and system components.",
        sections: ["Data and information", "Hardware", "Software", "Information systems"],
      },
      {
        number: 2,
        title: "Computer networks",
        summary: "Learn how devices communicate across local and global networks.",
        sections: ["Network types", "Protocols", "Internet", "Network devices"],
      },
      {
        number: 3,
        title: "Databases",
        summary: "Design, query and protect structured information.",
        sections: ["Tables", "Keys", "Relationships", "SQL basics"],
      },
      {
        number: 4,
        title: "Digital security",
        summary: "Identify threats and apply safe, practical protection methods.",
        sections: ["Threats", "Passwords", "Encryption", "Online safety"],
      },
    ],
  },
];

export function getNoteSubject(slug: string): NoteSubject | undefined {
  return noteSubjects.find((subject) => subject.slug === slug);
}
