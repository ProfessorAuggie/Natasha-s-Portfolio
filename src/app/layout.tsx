import type { Metadata } from 'next';
import '../styles.css';

export const metadata: Metadata = {
  title: 'Natasha Pandey | Brand, Content & Digital Marketer',
  description: 'Selected marketing projects, creative work and brand strategy by Natasha Pandey.',
  openGraph: { title: 'Natasha Pandey | Marketing Portfolio', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head><body>{children}</body></html>;
}
