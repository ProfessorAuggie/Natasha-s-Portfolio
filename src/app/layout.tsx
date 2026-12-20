import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource-variable/dm-sans";
import type { Metadata } from "next";
import "../styles.css";

export const metadata: Metadata = {
  title: "Natasha Pandey | Brand, Content & Digital Marketer",
  description:
    "Selected marketing projects, creative work and brand strategy by Natasha Pandey.",
  openGraph: { title: "Natasha Pandey | Marketing Portfolio", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
