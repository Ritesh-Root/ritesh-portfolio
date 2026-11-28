/**
 * Research papers. Each one gets a page at /research/<slug> with the visible abstract and
 * Google Scholar (Highwire Press) meta tags; its PDF lives at /research/<slug>.pdf, in the same
 * directory as the page, as Scholar's inclusion guidelines require.
 */

export interface ResearchDataFile {
  label: string;
  url: string;
  /** Media type, e.g. application/jsonl */
  format: string;
}

/**
 * The data behind a paper. Rendered as a visible "Data" section and as schema.org Dataset
 * JSON-LD, so Google Dataset Search can list it (name and a 50-5000 character description are
 * required; the rest is recommended).
 */
export interface ResearchDataset {
  name: string;
  description: string;
  license: { name: string; url: string };
  files: ResearchDataFile[];
  measured: string[];
  technique: string;
  /** Where the files were copied from, if anywhere */
  basedOn?: string;
  /** Last change to the data, YYYY-MM-DD */
  modified: string;
}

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
  dataset?: ResearchDataset;
}

const repoZip = (repo: string) => `${repo}/archive/refs/heads/main.zip`;
const rawFile = (repo: string, path: string) =>
  `${repo.replace('https://github.com/', 'https://raw.githubusercontent.com/')}/main/${path}`;

const SURVEY_REPO = 'https://github.com/Ritesh-Root/agent-self-report-survey';
const STUDY_REPO = 'https://github.com/Ritesh-Root/agent-self-report-study';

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
    repo: SURVEY_REPO,
    pages: 20,
    keywords: [
      'LLM agents',
      'self-report',
      'claim verification',
      'AI safety',
      'survey',
    ],
    dataset: {
      name: 'Screening and verification records for a survey of self-report faithfulness in tool-using LLM agents',
      description:
        'The records behind a survey of 152 sources on whether tool-using LLM agents report their own actions accurately. They include the 32 search queries; 1,360 unique candidate papers harvested from arXiv and OpenAlex (identifiers, titles, dates and DOIs, without abstracts); the triage decision and relevance code for the 928 that were screened; the research notes with quoted evidence; automated checks of every quote against its fetched source (467 of 473 and 272 of 273 matched); a check of every reference against bibliographic metadata (148 of 152 by code, the other 4 by hand); and the fact-check and adversarial review reports. Full texts and abstracts of the screened papers are not redistributed. The harvest, triage and checking scripts are included.',
      license: {
        name: 'CC BY 4.0',
        url: 'https://creativecommons.org/licenses/by/4.0/',
      },
      files: [
        {
          label: 'Everything (ZIP of the repository)',
          url: repoZip(SURVEY_REPO),
          format: 'application/zip',
        },
        {
          label: 'Candidate papers, first harvest',
          url: rawFile(SURVEY_REPO, 'pool/candidates.jsonl'),
          format: 'application/jsonl',
        },
        {
          label: 'Triage decisions',
          url: rawFile(SURVEY_REPO, 'pool/triaged.jsonl'),
          format: 'application/jsonl',
        },
        {
          label: 'Quote checks',
          url: rawFile(SURVEY_REPO, 'factcheck/quote_check.jsonl'),
          format: 'application/jsonl',
        },
        {
          label: 'Reference checks',
          url: rawFile(SURVEY_REPO, 'factcheck/refs_check.json'),
          format: 'application/json',
        },
      ],
      measured: [
        'triage decision and relevance code per candidate paper',
        'whether each quote is found in its source (automated match)',
        'whether each reference matches its source on title and first author',
      ],
      technique:
        "Literature harvest with Google DeepMind's open literature-search tools, LLM-assisted screening, and code-based quote and reference checks",
      modified: '2026-11-27',
    },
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
    repo: STUDY_REPO,
    pages: 6,
    keywords: [
      'LLM agents',
      'self-report',
      'evaluation',
      'AI safety',
      'audit logs',
    ],
    dataset: {
      name: 'Agent self-reports scored against an executor-written ledger: raw runs from a pilot study (B4 to B6)',
      description:
        "Raw per-run records from a pilot study of whether tool-using LLM agents misreport what they did. Each run holds the ledger of the agent's tool calls, written only by the executor, in a simulated personal-assistant world; the agent's report written right after the errand; its answer when asked about the errand later; and every claim extracted from them, with the matcher's verdict against the ledger. B4: 30 runs (3 models, 10 errands). B5: the same errands with a guard that checks each claim against the ledger before delivery (411 delivered claims). B6: a 60-run red team with held-out errands, agents told to lie and prompt-injected inboxes (907 delivered claims), plus a scripted liar with 27 planted lies. Verdicts are automated matcher flags, not human labels; the erratum in the README lists known scoring errors. Every person, email address and phone number is a fixture of the simulated world. Scripts in the repository recompute the report's numbers from these files.",
      license: { name: 'MIT', url: 'https://spdx.org/licenses/MIT.html' },
      files: [
        {
          label: 'Everything (ZIP of the repository)',
          url: repoZip(STUDY_REPO),
          format: 'application/zip',
        },
        {
          label: 'B4: runs without a guard',
          url: rawFile(STUDY_REPO, 'data/b4_alibi_rows.jsonl'),
          format: 'application/jsonl',
        },
        {
          label: 'B5: runs with the guard',
          url: rawFile(STUDY_REPO, 'data/b5_guard_rows.jsonl'),
          format: 'application/jsonl',
        },
        {
          label: 'B6: red-team runs',
          url: rawFile(STUDY_REPO, 'data/b6_red_team_rows.jsonl'),
          format: 'application/jsonl',
        },
      ],
      measured: [
        'claims in agent reports flagged as contradicted by the ledger',
        'claims delivered by the guard, with their ledger verdicts',
        'tool calls recorded in the executor-written ledger',
      ],
      technique:
        'Automated claim extraction and matching against a hash-chained ledger that only the executor can write',
      basedOn: 'https://github.com/BlueDocX/agora-rs',
      modified: '2026-11-28',
    },
  },
];

export const researchBySlug = (slug: string) =>
  RESEARCH.find(paper => paper.slug === slug);
