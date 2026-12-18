// Helpers for the merged GitHub contribution graph (personal + work accounts).
// The data comes from the contribution-merge GitHub Action, which publishes daily counts only.

import { z } from 'zod';

export const contributionDataSchema = z.object({
  generatedAt: z.string(),
  accounts: z.array(z.object({ label: z.string(), total: z.number() })).min(1),
  days: z
    .array(z.object({ date: z.string(), counts: z.array(z.number()) }))
    .min(1),
});

export type ContributionData = z.infer<typeof contributionDataSchema>;

export interface Day {
  date: string;
  weekday: number; // 0 = Sunday
  counts: number[];
  total: number;
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function toDays(data: ContributionData): Day[] {
  return data.days.map((d) => ({
    date: d.date,
    weekday: new Date(`${d.date}T00:00:00Z`).getUTCDay(),
    counts: d.counts,
    total: d.counts.reduce((a, b) => a + b, 0),
  }));
}

/** Each day's column (week) and row (weekday). A partial first week keeps real weekdays. */
export function placeDays(days: Day[]) {
  const offset = days[0]?.weekday ?? 0;
  return days.map((day, i) => ({
    day,
    column: Math.floor((i + offset) / 7),
    row: day.weekday,
  }));
}

/** GitHub-style shading: cut-offs come from your own active days, not fixed numbers. */
export function levelScale(totals: number[]) {
  const active = totals.filter((n) => n > 0).sort((a, b) => a - b);
  if (active.length === 0) return () => 0;
  const q = (p: number) =>
    active[Math.min(active.length - 1, Math.floor(p * active.length))];
  const [a, b, c] = [q(0.25), q(0.5), q(0.75)];
  return (n: number) => (n <= 0 ? 0 : n <= a ? 1 : n <= b ? 2 : n <= c ? 3 : 4);
}

/** Month labels at the column where each month starts; a crowded leading label gives way. */
export function monthLabels(placed: ReturnType<typeof placeDays>) {
  const labels: { column: number; name: string }[] = [];
  for (const { day, column } of placed) {
    const startsMonth =
      day.date.endsWith('-01') || (column === 0 && day === placed[0].day);
    if (!startsMonth) continue;
    const label = { column, name: MONTHS[Number(day.date.slice(5, 7)) - 1] };
    if (labels.length && column - labels[labels.length - 1].column < 3)
      labels.pop();
    labels.push(label);
  }
  return labels;
}

function ordinal(n: number) {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th'}`;
}

/** "12 contributions on August 28th (3 Personal, 9 Work (DFW))" */
export function describeDay(day: Day, labels: string[]) {
  const d = new Date(`${day.date}T00:00:00Z`);
  const when = `${MONTHS_LONG[d.getUTCMonth()]} ${ordinal(d.getUTCDate())}`;
  if (day.total === 0) return `No contributions on ${when}`;
  const parts = day.counts
    .map((n, i) => ({ n, label: labels[i] }))
    .filter((p) => p.n > 0);
  const split =
    labels.length < 2
      ? ''
      : parts.length === 1
        ? ` (all ${parts[0].label})`
        : ` (${parts.map((p) => `${p.n} ${p.label}`).join(', ')})`;
  return `${day.total.toLocaleString()} contribution${day.total === 1 ? '' : 's'} on ${when}${split}`;
}
