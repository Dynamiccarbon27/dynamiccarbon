import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DYNAMIC CARBONS | Premium AI-Powered B2B Activated Carbon & Water Solutions',
  description: 'Dynamic Carbons Private Limited is a global B2B manufacturer and exporter of ASTM-tested Coconut Shell Activated Carbon (600-1100 Iodine), Bituminous Coal Carbon, Silica Sand, Anthracite, and Water Treatment Media.',
  keywords: ['Activated Carbon', 'Coconut Shell GAC', 'Filter Sand', 'Water Treatment Media', 'B2B Filtration', 'ETP Carbon'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body class="bg-brand-lightBg text-brand-navy antialiased">
        {children}
      </body>
    </html>
  );
}
