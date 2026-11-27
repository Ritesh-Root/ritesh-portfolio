import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH } from '@/lib/constants/research';

export const sections = [{ index: 0, title: 'Papers', id: 'papers' }];

export const metadata: Metadata = {
  title: 'Research | Ritesh Kumar Mahato',
  description:
    'Papers and technical reports by Ritesh Kumar Mahato on verifying what AI agents say they did.',
  alternates: { canonical: '/research' },
};

export default function ResearchIndex() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-5 py-8 text-[#e5e7eb] md:px-8">
        <h1 className="mb-2 text-2xl font-bold text-white">Research</h1>
        <p className="mb-8 text-sm text-[#9ca3af]">
          Ritesh Kumar Mahato · papers and technical reports, newest first. Each
          page has the abstract, the PDF and the data and checks behind it.
        </p>
        <ul id="papers" className="space-y-6">
          {RESEARCH.map(paper => (
            <li key={paper.slug} className="border-l-2 border-sky-600 pl-4">
              <Link
                href={`/research/${paper.slug}`}
                className="text-lg font-semibold text-sky-300 hover:underline"
              >
                {paper.title}
              </Link>
              <p className="mt-1 text-sm text-[#d1d5db]">
                {paper.authors.join(', ')} · {paper.dateLabel} · {paper.kind}
              </p>
              <p className="mt-1 text-sm">
                <a
                  href={`/research/${paper.slug}.pdf`}
                  className="text-sky-400 hover:underline"
                >
                  PDF
                </a>
                {' · '}
                <a href={paper.repo} className="text-sky-400 hover:underline">
                  GitHub
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
