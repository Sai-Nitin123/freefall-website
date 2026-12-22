import { faqData } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Freefall IDE for Android.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="space-y-3 border-b border-surface-border pb-6 mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
          Help Center
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-slate-400 leading-relaxed">
          Quick answers to common questions about Freefall IDE and this
          documentation site.
        </p>
      </header>

      <FaqAccordion items={faqData} />
    </div>
  );
}
