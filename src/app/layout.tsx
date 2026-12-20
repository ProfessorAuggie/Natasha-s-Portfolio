import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource-variable/dm-sans";
import type { Metadata } from "next";
import "../styles.css";

export const metadata: Metadata = {
  title: "Natasha Pandey | Brand, Content & Digital Marketer",
  description:
    "New Delhi content and brand marketer with experience in B2B AI, Reddit community strategy and fashion campaigns. Explore case studies, writing samples and résumé.",
  openGraph: { title: "Natasha Pandey | Marketing Portfolio", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if(localStorage.getItem("theme")==="light") document.documentElement.classList.remove("dark") } catch {}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
