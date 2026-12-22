export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: "Is Freefall IDE only for Android?",
    answer:
      "Yes. Freefall IDE is built from the ground up exclusively for Android phones and tablets, focusing on touch-first ergonomics and mobile performance.",
  },
  {
    question: "Can I work offline with Freefall IDE?",
    answer:
      "Yes. Your workspace files and staged edits live locally on your device, so you can read, write, and organize code without an active internet connection.",
  },
  {
    question: "Where do I add my own logo and fonts to this docs site?",
    answer:
      "Drop your logo file into public/images/ and update src/components/BrandLogo.tsx. For custom fonts, place font files in public/fonts/ and configure them inside src/app/layout.tsx using next/font/local.",
  },
  {
    question: "How do I add a new documentation page or tutorial?",
    answer:
      "Add a new object to docsData in src/data/docs.ts or tutorialsData in src/data/tutorials.ts. The sidebar, cards, and dynamic routes update automatically.",
  },
];
