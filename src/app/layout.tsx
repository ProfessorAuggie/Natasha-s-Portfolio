import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-500.css";
import type { Metadata } from "next";
import { EmailProvider } from "@/components/ui/Email";
import Interactions from "@/components/motion/Interactions";
import Feedback from "@/components/ui/Feedback";
import { profile } from "@/data";
import "../styles/globals.css";
import "../styles/navigation.css";
import "../styles/resume.css";
import "../styles/hero.css";
import "../styles/typewriter.css";
import "../styles/disclosures.css";
import "../styles/projects.css";
import "../styles/orvana.css";
import "../styles/scroll-motion.css";
import "../styles/reader.css";
import "../styles/interactions.css";
// Restore the saved palette before the browser paints or React hydrates.
const restoreTheme = `try {
  if (localStorage.getItem("portfolio-theme") === "light")
    document.documentElement.dataset.theme = "light";
} catch {}`;

const title = profile.name + " | " + profile.role;
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  icons: { icon: "/images/icon.svg" },
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    type: "website",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        <Interactions />
        <Feedback />
        <EmailProvider>{children}</EmailProvider>
      </body>
    </html>
  );
}
