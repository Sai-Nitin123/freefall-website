import { faqData } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Freefall IDE for Android.",
};

export default function FaqPage() {
  return (
    <div className="container-page section">
      <header className="mb-12 max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Help Center
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
          Quick answers to common questions about Freefall IDE, installation, and usage.
        </p>
      </header>

      <div className="mx-auto max-w-3xl">
        <FaqAccordion items={faqData} />
      </div>
    </div>
  );
}