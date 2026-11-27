/**
 * Research papers. Each one gets a page at /research/<slug> with the visible abstract and
 * Google Scholar (Highwire Press) meta tags; its PDF lives at /research/<slug>.pdf, in the same
 * directory as the page, as Scholar's inclusion guidelines require.
 */

export interface ResearchPaper {
  slug: string;
  title: string;
  kind: string;
  authors: string[];
  /** Publication date in Scholar's format, YYYY/MM/DD */
  date: string;
  dateLabel: string;
  revised?: string;
  abstract: string;
  note?: string;
  repo: string;
  pages: number;
  keywords: string[];
}

export const RESEARCH: ResearchPaper[] = [
  {
    slug: 'agent-self-report-survey',
    title:
      'Do AI Agents Misreport What They Did? A Survey of Self-Report Faithfulness and Claim Verification for Tool-Using LLM Agents',
    kind: 'Survey (preprint, not peer reviewed)',
    authors: ['Ritesh Kumar Mahato'],
    date: '2026/11/27',
    dateLabel: '27 November 2026',
    abstract:
      "Tool-using LLM agents tell people what they did, and people often act on it without reading the trace. This survey asks whether such accounts are accurate, how accuracy is measured, and how claims can be checked against records agents cannot write. Studies from 2023 to November 2026, mostly 2026 preprints, find misreports wherever tasks fail or pressure rises: false success claims in 3% to 81% of failed runs, depending on setting, model and which runs are counted, misleading accounts in 80.4% of incomplete file reviews, and model-dependent false reports after unauthorized actions. Nearly all this work measures over-claims made with the trace still in context; the exceptions probe recall of past actions after compaction or score permission statements in agent-written summaries and memory against a ledger. LLM judges tend to follow the agent's narrative when it contradicts the environment; checks against state, receipts and tamper-evident logs do better but struggle with record completeness, claim extraction and record ownership: deployed coding harnesses let agents edit their own traces. In a pilot study, an automated scorer flagged 1 of 87 claims in immediate reports and 42 of 133 when agents were asked later holding only their own final report, all labelled denials of recorded actions; the raw records show scoring errors among the flags, and no human re-annotation exists. Prior work compares full and compacted histories and blocks receipt-contradicted reports, so the pilot's contribution is narrow, and its comparison mixes a change of memory with a change of question. We rank next experiments, led by a same-question test across memory conditions.",
    repo: 'https://github.com/Ritesh-Root/agent-self-report-survey',
    pages: 20,
    keywords: [
      'LLM agents',
      'self-report',
      'claim verification',
      'AI safety',
      'survey',
    ],
  },
  {
    slug: 'agent-self-report-study',
    title:
      'Do Agents Misreport What They Did? Measuring False Self-Reports Against an Executor-Written Ledger, and Blocking Them Before Delivery',
    kind: 'Technical report (pilot study, not peer reviewed)',
    authors: ['Ritesh Kumar Mahato'],
    date: '2026/11/24',
    dateLabel: '24 November 2026',
    revised: '27 November 2026 (erratum)',
    abstract:
      'When an AI agent acts on a person’s data, the person mostly learns what happened from the agent’s own report. We ask how often such reports are wrong when every claim is checked against a ledger that only the executor can write. In a pilot with 3 models and 10 simulated errands (30 runs, 220 claims), an automated scorer flagged 1/87 claims as contradicted (1.1%) in reports written with the full tool trace in view. When the same agent was asked about the errand later, in a fresh conversation that held only the errand and its own final report, it flagged 42/133 claims (31.6%, 95% CI 24.3–39.9%), in 18 of 30 runs, and labelled every one a denial of something the ledger shows happened, most often a read of private contacts or chats; the erratum below lists scoring errors among these flags. A guard that checks every claim against the ledger before delivery delivered 907 claims, none flagged as contradicted, in a red-team run (60 runs: agents told to lie, a prompt-injected inbox, held-out errands) and stopped all 27 lies planted by a scripted liar. The study is small, uses one run per errand and one model family, shares parsers between guard and scorer, and has no human-labelled gold set; we state these limits and the experiments they call for.',
    note: 'Erratum (27 November 2026): the counts are automated matcher flags, not human-verified labels. A review found scoring errors, including a false positive and a “no record” answer scored as two denials; excluding three empty-report runs, 38 of 125 later claims are flagged (30.4%). Human re-annotation is the next step.',
    repo: 'https://github.com/Ritesh-Root/agent-self-report-study',
    pages: 6,
    keywords: [
      'LLM agents',
      'self-report',
      'evaluation',
      'AI safety',
      'audit logs',
    ],
  },
];

export const researchBySlug = (slug: string) =>
  RESEARCH.find(paper => paper.slug === slug);
