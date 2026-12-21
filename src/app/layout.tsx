import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-500.css";
import type { Metadata } from "next";
import { profile } from "../data";
import "../styles.css";
const title = profile.name + " | " + profile.role + " · " + profile.system;
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    type: "website",
    siteName: profile.system,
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
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
