import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  RESEARCH,
  researchBySlug,
  type ResearchPaper,
} from '@/lib/constants/research';
import { SITE_CONFIG } from '@/lib/constants/siteConfig';

export const sections = [
  { index: 0, title: 'Abstract', id: 'abstract' },
  { index: 1, title: 'Data', id: 'data' },
];

/** schema.org Dataset markup for Google Dataset Search, built from the visible Data section. */
function datasetJsonLd(paper: ResearchPaper) {
  const data = paper.dataset;
  if (!data) return null;
  const pageUrl = `${SITE_CONFIG.url}/research/${paper.slug}`;
  const year = paper.date.slice(0, 4);
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: data.name,
    description: data.description,
    url: pageUrl,
    sameAs: paper.repo,
    creator: paper.authors.map(name => ({
      '@type': 'Person',
      name,
      url: SITE_CONFIG.url,
    })),
    citation: `${paper.authors.join(', ')} (${year}). ${paper.title}. ${paper.kind}. ${pageUrl}`,
    license: data.license.url,
    isAccessibleForFree: true,
    keywords: paper.keywords,
    datePublished: paper.date.replace(/\//g, '-'),
    dateModified: data.modified,
    variableMeasured: data.measured,
    measurementTechnique: data.technique,
    ...(data.basedOn ? { isBasedOn: data.basedOn } : {}),
    distribution: data.files.map(file => ({
      '@type': 'DataDownload',
      name: file.label,
      contentUrl: file.url,
      encodingFormat: file.format,
    })),
  };
}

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
  const jsonLd = datasetJsonLd(paper);

  return (
    <div className="h-full overflow-y-auto">
      {jsonLd ? (
        <script
          type="application/ld+json"
          // Escape "<" so the JSON cannot close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      ) : null}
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

        {paper.dataset ? (
          <section id="data" className="mb-6">
            <h2 className="mb-2 text-lg font-semibold text-white">Data</h2>
            <p className="mb-2 font-semibold text-[#f3f4f6]">
              {paper.dataset.name}
            </p>
            <p className="mb-3 leading-relaxed">{paper.dataset.description}</p>
            <p className="mb-3 text-sm text-[#d1d5db]">
              Licence:{' '}
              <a
                href={paper.dataset.license.url}
                className="text-sky-400 hover:underline"
              >
                {paper.dataset.license.name}
              </a>
              {paper.dataset.basedOn ? (
                <>
                  {' · copied from '}
                  <a
                    href={paper.dataset.basedOn}
                    className="text-sky-400 hover:underline"
                  >
                    {paper.dataset.basedOn.replace('https://github.com/', '')}
                  </a>
                </>
              ) : null}
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {paper.dataset.files.map(file => (
                <li key={file.url}>
                  <a href={file.url} className="text-sky-400 hover:underline">
                    {file.label}
                  </a>{' '}
                  <span className="text-[#9ca3af]">
                    ({file.url.split('/').pop()})
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <h2 className="mb-2 text-lg font-semibold text-white">Cite</h2>
        <pre className="overflow-x-auto rounded bg-black/40 p-3 text-xs leading-relaxed text-[#d1d5db]">
          {bibtex}
        </pre>
      </article>
    </div>
  );
}
