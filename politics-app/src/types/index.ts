export type TimelineEventItem = {
  id: string;
  date: string;
  title: string;
  description: string;
  category: string;
};

export type SourceReference = {
  id: string;
  title: string;
  origin: string;
  type: string;
  summary: string;
  link: string;
};

export type EvidenceItem = {
  id: string;
  title: string;
  summary: string;
  detail: string;
};

export type MetricBreakdown = {
  id: string;
  label: string;
  score: number;
  details: string;
};

export type PoliticianProfile = {
  id: string;
  name: string;
  role: string;
  jurisdiction: string;
  affiliation: string;
  score: number;
  summary: string;
  contextFlags: string[];
  topMetrics: MetricBreakdown[];
  timeline: TimelineEventItem[];
  sources: SourceReference[];
  evidence: EvidenceItem[];
  methodology: string[];
  watchlist: boolean;
  lastUpdate: string;
};

export type WatchlistEntry = {
  id: string;
  name: string;
  role: string;
  jurisdiction: string;
  score: number;
  affiliation: string;
};
