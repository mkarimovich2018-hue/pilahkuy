import { connection } from 'next/server';
import { NextResponse } from 'next/server';
import { loadWasteDataset } from '@/lib/waste-service';

export async function GET() {
  await connection();
  const dataset = await loadWasteDataset();
  return NextResponse.json({
    source: dataset.source,
    notice: dataset.notice ?? null,
    totalBins: dataset.bins.length,
    totalItems: dataset.items.length,
    bins: dataset.bins,
    items: dataset.items,
  });
}
