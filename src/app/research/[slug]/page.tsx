import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RESEARCH, researchBySlug } from '@/lib/constants/research';
import { SITE_CONFIG } from '@/lib/constants/siteConfig';

export const sections = [{ index: 0, title: 'Abstract', id: 'abstract' }];

export function generateStaticParams() {
  return RESEARCH.map(paper => ({ slug: paper.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = researchBySlug(slug);
  if (!paper) return {};
  const pageUrl = `${SITE_CONFIG.url}/research/${paper.slug}`;
  // Google Scholar (Highwire Press) tags: title, author(s) and date are required;
  // the PDF must sit in the same directory as this page.
  const scholar: Record<string, string | string[]> = {
    citation_title: paper.title,
    citation_author: paper.authors,
    citation_publication_date: paper.date,
    citation_pdf_url: `${SITE_CONFIG.url}/research/${paper.slug}.pdf`,
    citation_abstract_html_url: pageUrl,
    citation_language: 'en',
    citation_keywords: paper.keywords.join('; '),
  };
  return {
    title: `${paper.title} | Ritesh Kumar Mahato`,
    description: paper.abstract.slice(0, 300),
    alternates: { canonical: `/research/${paper.slug}` },
    authors: paper.authors.map(name => ({ name })),
    openGraph: {
      title: paper.title,
      description: paper.abstract.slice(0, 300),
      url: pageUrl,
      type: 'article',
    },
    other: scholar,
  };
}

export default async function PaperPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const paper = researchBySlug(slug);
  if (!paper) notFound();
  const year = paper.date.slice(0, 4);
  const bibtex = `@techreport{mahato${year}${paper.slug.replace(/-/g, '')},
  title  = {${paper.title}},
  author = {${paper.authors.join(' and ')}},
  year   = {${year}},
  url    = {${SITE_CONFIG.url}/research/${paper.slug}}
}`;

  return (
    <div className="h-full overflow-y-auto">
      <article className="mx-auto max-w-3xl px-5 py-8 text-[#e5e7eb] md:px-8">
        <p className="mb-2 text-xs uppercase tracking-wider text-[#9ca3af]">
          {paper.kind}
        </p>
        <h1 className="mb-3 text-2xl font-bold leading-tight text-white md:text-3xl">
          {paper.title}
        </h1>
        <h3 className="mb-1 text-base text-[#f3f4f6]">
          {paper.authors.join(', ')}
        </h3>
        <p className="mb-6 text-sm text-[#9ca3af]">
          {paper.dateLabel}
          {paper.revised ? ` · revised ${paper.revised}` : ''}
        </p>

        <div className="mb-6 flex flex-wrap gap-3 text-sm">
          <a
            href={`/research/${paper.slug}.pdf`}
            className="rounded border border-sky-500 px-3 py-1.5 text-sky-300 hover:bg-sky-950"
          >
            PDF ({paper.pages} pages)
          </a>
          <a
            href={paper.repo}
            className="rounded border border-[#4b5563] px-3 py-1.5 text-[#e5e7eb] hover:bg-[#1f2937]"
          >
            Data, code and checks (GitHub)
          </a>
          <Link
            href="/research"
            className="rounded border border-[#4b5563] px-3 py-1.5 text-[#e5e7eb] hover:bg-[#1f2937]"
          >
            All research
          </Link>
        </div>

        <section id="abstract">
          <h2 className="mb-2 text-lg font-semibold text-white">Abstract</h2>
          <p className="mb-6 leading-relaxed">{paper.abstract}</p>
        </section>

        {paper.note ? (
          <p className="mb-6 rounded border border-amber-600/60 bg-amber-950/30 p-3 text-sm leading-relaxed text-amber-100">
            {paper.note}
          </p>
        ) : null}

        <h2 className="mb-2 text-lg font-semibold text-white">Cite</h2>
        <pre className="overflow-x-auto rounded bg-black/40 p-3 text-xs leading-relaxed text-[#d1d5db]">
          {bibtex}
        </pre>
      </article>
    </div>
  );
}
