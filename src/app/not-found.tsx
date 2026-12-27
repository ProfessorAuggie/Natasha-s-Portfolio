import Link from "next/link";
import { profile } from "@/data";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function NotFound() {
  return (
    <main className="file frame" id="main">
      <div className="file-toolbar">
        <Link href="/">{profile.name}</Link>
        <ThemeToggle />
      </div>
      <p className="micro">404 · Page not found</p>
      <h1>This link leads to a blank page.</h1>
      <p>Explore my campaigns or get in touch for a specific sample.</p>
      <div className="actions">
        <Link className="primary" href="/#projects">
          View projects
        </Link>
        <Link className="secondary" href="/#contact">
          Get in touch
        </Link>
      </div>
    </main>
  );
}
