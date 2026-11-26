import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PilahYuk — Panduan Pilah Sampah per Benda',
  description:
    'Web app sederhana untuk membantu mahasiswa dan rumah tangga menentukan wadah sampah yang tepat per benda berdasarkan PP 81/2012 & Permen PU 03/2013.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden bg-[#F5F9F6] font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
