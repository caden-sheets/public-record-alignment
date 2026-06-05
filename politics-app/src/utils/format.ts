import { MetricBreakdown } from '../types';

export function formatScore(score: number) {
  return `${score}%`;
}

export function formatDate(value: string) {
  const date = new Date(value);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getAlignmentLabel(score: number) {
  if (score >= 85) return 'Strong alignment';
  if (score >= 70) return 'Positive alignment';
  if (score >= 55) return 'Moderate alignment';
  return 'Emerging alignment';
}

export function getTruncatedMetricText(metric: MetricBreakdown) {
  return `${metric.label}: ${metric.score}%`;
}
