import { notFound } from "next/navigation";
import { docsData, getDocBySlug } from "@/data/docs";
import { CodeBlock } from "@/components/CodeBlock";

export function generateStaticParams() {
  return docsData.map((doc) => ({ slug: doc.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const doc = getDocBySlug(params.slug);
  return {
    title: doc ? doc.title : "Not Found",
    description: doc?.description,
  };
}

export default function DocDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const doc = getDocBySlug(params.slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-surface-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
          {doc.category}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {doc.title}
        </h1>
        <p className="text-slate-400 leading-relaxed">{doc.description}</p>
      </header>

      <div className="space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-semibold text-white">
              {section.heading}
            </h2>
            {section.body.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-slate-300">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.code && (
              <CodeBlock
                title={section.code.title}
                language={section.code.language}
                content={section.code.content}
              />
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
