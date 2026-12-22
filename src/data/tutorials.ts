export interface TutorialStep {
  title: string;
  description: string;
  code?: {
    language: string;
    content: string;
  };
}

export interface Tutorial {
  slug: string;
  title: string;
  category: "Beginner" | "Workflow" | "Android";
  duration: string;
  summary: string;
  steps: TutorialStep[];
}

export const tutorialsData: Tutorial[] = [
  {
    slug: "first-project-on-android",
    title: "Create Your First Project on Android",
    category: "Beginner",
    duration: "5 min",
    summary:
      "Walk through initializing a fresh workspace, creating your first source file, and previewing changes inside Freefall IDE.",
    steps: [
      {
        title: "Open the Workspace Picker",
        description:
          "Launch Freefall IDE and tap New Workspace on the home screen. Give your project a short, lowercase folder name.",
      },
      {
        title: "Add an Entry File",
        description:
          "Open the Files panel, create a new file named index.js (or main.py), and add a simple hello world snippet.",
        code: {
          language: "javascript",
          content: 'console.log("Hello from Freefall IDE on Android!");',
        },
      },
      {
        title: "Stage and Review",
        description:
          "Open the Staging view to review your diff before committing the file to your local workspace.",
      },
    ],
  },
  {
    slug: "organize-multi-file-repos",
    title: "Organizing Multi-File Repositories",
    category: "Workflow",
    duration: "8 min",
    summary:
      "Best practices for structuring src/, components/, and data/ folders cleanly while coding on a mobile screen.",
    steps: [
      {
        title: "Keep Modules Small",
        description:
          "Smaller, focused files are much faster to scroll and edit on a phone screen than monolithic files.",
      },
      {
        title: "Use Consistent Naming",
        description:
          "Group shared UI pieces in components/ and static data in data/ so quick search always finds the right file immediately.",
      },
    ],
  },
  {
    slug: "customizing-your-setup",
    title: "Customizing Theme, Fonts & Layout",
    category: "Android",
    duration: "4 min",
    summary:
      "Tune font size, line height, and symbol bar layout so Freefall IDE feels effortless on your screen size.",
    steps: [
      {
        title: "Adjust Editor Readability",
        description:
          "Open Settings → Editor and set your preferred monospace font size and tab width (2 spaces recommended for mobile).",
      },
      {
        title: "Enable Word Wrap",
        description:
          "Turning on soft word wrap prevents horizontal scrolling on narrow portrait displays.",
      },
    ],
  },
];

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return tutorialsData.find((t) => t.slug === slug);
}
