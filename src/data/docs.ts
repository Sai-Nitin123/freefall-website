export interface DocSection {
  heading: string;
  body: string[];
  code?: {
    title?: string;
    language: string;
    content: string;
  };
  bullets?: string[];
}

export interface DocPage {
  slug: string;
  category: string;
  title: string;
  description: string;
  sections: DocSection[];
}

export const docCategories = [
  "Start Here",
  "Core Features",
  "Workflow & Tips",
] as const;

export const docsData: DocPage[] = [
  {
    slug: "getting-started",
    category: "Start Here",
    title: "Getting Started",
    description:
      "Learn how Freefall IDE works on Android and create your first project in minutes.",
    sections: [
      {
        heading: "What is Freefall IDE?",
        body: [
          "Freefall IDE is a native Android development environment designed for writing, organizing, and reviewing code comfortably on a phone or tablet.",
          "It combines a fast file explorer, syntax-aware editor, staged changes buffer, and built-in workflows tailored for touch screens.",
        ],
      },
      {
        heading: "Your First Steps",
        body: [
          "Once Freefall IDE is installed on your Android device, follow this quick checklist to set up your first workspace:",
        ],
        bullets: [
          "Open Freefall IDE and grant storage access when prompted.",
          "Create a new local workspace or open an existing project folder.",
          "Explore your file tree and tap any file to open it in the editor.",
          "Use the integrated staging view to review changes before saving or syncing.",
        ],
      },
    ],
  },
  {
    slug: "installation",
    category: "Start Here",
    title: "Installation & Requirements",
    description:
      "Supported Android versions, recommended hardware, and installation instructions.",
    sections: [
      {
        heading: "System Requirements",
        body: [
          "Freefall IDE is built to stay lightweight while handling real multi-file repositories smoothly.",
        ],
        bullets: [
          "Android 10 (API 29) or newer",
          "Minimum 4 GB RAM (6 GB+ recommended for large repos)",
          "At least 250 MB free storage for the app and local cache",
        ],
      },
      {
        heading: "Installing the App",
        body: [
          "Replace this section with your official Play Store or APK download link once your release is published.",
        ],
        code: {
          title: "Example ADB install (for beta APK testers)",
          language: "bash",
          content: "adb install -r freefall-ide-release.apk",
        },
      },
    ],
  },
  {
    slug: "workspace-management",
    category: "Core Features",
    title: "Workspace & Files",
    description:
      "Organize projects, manage folders, and navigate multi-file repositories on mobile.",
    sections: [
      {
        heading: "Project Structure",
        body: [
          "Every project inside Freefall IDE mirrors a standard folder hierarchy so your code stays compatible with desktop editors and Git.",
          "You can create folders, rename files, and inspect pending edits without leaving the mobile file drawer.",
        ],
      },
      {
        heading: "Safe Staging Workflow",
        body: [
          "Review diffs before committing edits to disk. Staging keeps experimental changes isolated so you can always inspect or revert individual files.",
        ],
      },
    ],
  },
  {
    slug: "editor-shortcuts",
    category: "Workflow & Tips",
    title: "Editor & Touch Shortcuts",
    description:
      "Speed up mobile coding with quick actions, gestures, and hardware keyboard bindings.",
    sections: [
      {
        heading: "Touch-First Controls",
        body: [
          "Use the quick symbol bar above the soft keyboard for brackets, arrows, quotes, and indentation without switching layouts.",
        ],
      },
      {
        heading: "External Keyboard Support",
        body: [
          "If you pair a Bluetooth keyboard with your Android phone or tablet, standard shortcuts work right out of the box.",
        ],
        bullets: [
          "Ctrl + P: Quick open file",
          "Ctrl + Shift + F: Search across workspace",
          "Ctrl + S: Save / stage active file",
        ],
      },
    ],
  },
];

export function getDocBySlug(slug: string): DocPage | undefined {
  return docsData.find((doc) => doc.slug === slug);
}
