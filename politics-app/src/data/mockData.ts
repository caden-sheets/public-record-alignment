import { PoliticianProfile, SourceReference, WatchlistEntry } from '../types';

export const politicians: PoliticianProfile[] = [
  {
    id: 'rivera',
    name: 'Avery Rivera',
    role: 'City Council Member',
    jurisdiction: 'Oak Valley',
    affiliation: 'Independent',
    score: 82,
    summary:
      'A civic profile with a focus on transparency, oversight, and public meeting conduct. The score reflects recent voting records, public disclosures, and documentation alignment.',
    contextFlags: ['Open meetings', 'Budget review', 'Forward-facing updates'],
    topMetrics: [
      {
        id: 'transparency',
        label: 'Transparency',
        score: 88,
        details: 'Publishes meeting summaries and supporting documents promptly.',
      },
      {
        id: 'response',
        label: 'Responsiveness',
        score: 80,
        details: 'Maintains regular constituent updates and dashboard summaries.',
      },
      {
        id: 'accountability',
        label: 'Accountability',
        score: 78,
        details: 'Aligns with local oversight and open records practices.',
      },
    ],
    timeline: [
      {
        id: 't1',
        date: '2026-05-28',
        title: 'Published community budget summary',
        description:
          'Shared an accessible review of the city budget, including spending categories and stakeholder feedback.',
        category: 'Transparency',
      },
      {
        id: 't2',
        date: '2026-05-15',
        title: 'Held a public forum on civic services',
        description:
          'Hosted an open session to discuss local infrastructure and constituent priorities.',
        category: 'Accessibility',
      },
    ],
    sources: [
      {
        id: 's1',
        title: 'City Council Minutes',
        origin: 'Oak Valley Official Records',
        type: 'Meeting record',
        summary: 'Detailed notes of recent votes and public comments from the council session.',
        link: 'https://example.com/council-minutes',
      },
      {
        id: 's2',
        title: 'Budget Transparency Report',
        origin: 'Municipal Finance Office',
        type: 'Public disclosure',
        summary: 'A summary of budget commitments with supporting data and project alignment.',
        link: 'https://example.com/budget-report',
      },
    ],
    evidence: [
      {
        id: 'e1',
        title: 'Budget review brief',
        summary: 'A concise assessment of municipal budget allocations and disclosure progress.',
        detail:
          'This brief connects the public record with score-driven evaluation criteria, highlighting documentation and stakeholder outreach.',
      },
      {
        id: 'e2',
        title: 'Community forum summary',
        summary: 'A digest of the open civic forum, including attendance, questions, and follow-up commitments.',
        detail:
          'Summaries of public sessions indicate responsiveness and clarity in communication with constituents.',
      },
    ],
    methodology: [
      'Information is sourced from public council minutes, budget disclosures, and community forums.',
      'Scores are derived from transparency, responsiveness, and accountability indicators.',
      'Ratings emphasize documentation and public record alignment, not personal assessments.',
    ],
    watchlist: false,
    lastUpdate: '2026-06-01',
  },
  {
    id: 'morgan',
    name: 'Jordan Morgan',
    role: 'State Representative',
    jurisdiction: 'River County',
    affiliation: 'Civic Coalition',
    score: 74,
    summary:
      'A profile oriented around legislative engagement, public reporting, and procedural alignment with open governance practices.',
    contextFlags: ['Legislative transparency', 'Committee updates'],
    topMetrics: [
      {
        id: 'integrity',
        label: 'Integrity',
        score: 76,
        details: 'Documents committee activity and procedural disclosures clearly.',
      },
      {
        id: 'accessibility',
        label: 'Accessibility',
        score: 72,
        details: 'Shares office hours and constituent resources through public channels.',
      },
      {
        id: 'alignment',
        label: 'Policy Alignment',
        score: 74,
        details: 'Matches public statements with recorded legislative action.',
      },
    ],
    timeline: [
      {
        id: 't3',
        date: '2026-05-22',
        title: 'Published committee synopsis',
        description:
          'Provided a clear overview of committee discussions and the next steps for the legislative calendar.',
        category: 'Transparency',
      },
      {
        id: 't4',
        date: '2026-05-09',
        title: 'Released constituent outreach tracker',
        description:
          'Shared a public summary of outreach events and materials for community participation.',
        category: 'Accessibility',
      },
    ],
    sources: [
      {
        id: 's3',
        title: 'Legislative Activity Report',
        origin: 'State Records Office',
        type: 'Public report',
        summary: 'Documents recent bills and representative participation in committee sessions.',
        link: 'https://example.com/legislative-report',
      },
    ],
    evidence: [
      {
        id: 'e3',
        title: 'Committee activity summary',
        summary: 'A review of recent committee participation and transparency signals.',
        detail:
          'Activity summaries help surface how public record outputs connect to overall alignment decisions.',
      },
    ],
    methodology: [
      'Data is gathered from open legislative records and constituency engagement disclosures.',
      'Evidence is selected based on relevance to public transparency and record access.',
      'The rating design is intended to clarify process-oriented alignment, not to evaluate individuals.',
    ],
    watchlist: true,
    lastUpdate: '2026-06-02',
  },
];

export const watchlist: WatchlistEntry[] = politicians
  .filter((item) => item.watchlist)
  .map((item) => ({
    id: item.id,
    name: item.name,
    role: item.role,
    jurisdiction: item.jurisdiction,
    affiliation: item.affiliation,
    score: item.score,
  }));

export const overviewSources: SourceReference[] = [
  {
    id: 'source-overview-1',
    title: 'Public Record Alignment Methodology',
    origin: 'Project documentation',
    type: 'Methodology guide',
    summary: 'Detailed explanation of how alignment scores are generated using public records.',
    link: 'https://example.com/methodology',
  },
];

export const appNotes = {
  lastUpdated: '2026-06-04',
  version: '0.1.0',
};
