import { NextResponse } from 'next/server';
import { contributionDataSchema } from '@/lib/contributions';

// Daily counts for the personal (swz22) and work accounts, merged and published every day by
// the contribution-merge GitHub Action. It's public data, so no GitHub token is needed here.
const SOURCE =
  'https://raw.githubusercontent.com/swz22/swz22/output/contributions.json';

// Refresh at most hourly; the source itself only changes once a day.
export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch(SOURCE, { next: { revalidate } });
    if (!response.ok)
      throw new Error(`Source returned HTTP ${response.status}`);
    const data = contributionDataSchema.parse(await response.json());
    return NextResponse.json(data);
  } catch (error) {
    // Never fall back to made-up numbers: the graph shows an honest "unavailable" state instead.
    console.error('GitHub contributions unavailable:', error);
    return NextResponse.json(
      { error: 'Contributions are unavailable right now' },
      { status: 502 }
    );
  }
}
