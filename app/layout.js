import './globals.css';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import { site } from '../data/site';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' });
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: `${site.name} | ${site.title}`,
  description: site.description,
  openGraph: { title: `${site.name} | ${site.title}`, description: site.description, type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="bg-bg font-body text-ink antialiased">{children}</body>
    </html>
  );
}