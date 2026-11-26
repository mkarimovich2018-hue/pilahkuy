import { Suspense } from 'react';
import { connection } from 'next/server';
import { PilahYukApp } from '@/components/PilahYukApp';
import { loadWasteDataset } from '@/lib/waste-service';

async function PilahYukServerContent() {
  await connection();
  const dataset = await loadWasteDataset();
  return <PilahYukApp initialDataset={dataset} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 text-sm font-medium text-slate-600">
          Memuat data PilahYuk...
        </div>
      }
    >
      <PilahYukServerContent />
    </Suspense>
  );
}
