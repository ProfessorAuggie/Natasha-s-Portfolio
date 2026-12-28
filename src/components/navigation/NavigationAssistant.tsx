"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { presentation, answers, modules, profile, dossiers } from "@/data";
import { EmailLink, emailHref } from "@/components/ui/Email";
import Modal from "@/components/ui/Modal";

const commands = [
  ...modules.map(([id, label, short]) => ({
    label: id === "contact" ? short : label,
    href: "#" + id,
    terms: [
      short,
      id,
      label,
      id === "creative"
        ? "gallery visuals photography reels reddit concepts"
        : id === "experience"
          ? "career timeline"
          : "",
    ].join(" "),
  })),
  ...dossiers.map((d) => ({
    label: d.brand,
    href: "/work/" + d.slug,
    terms: d.category,
  })),
  {
    label: "Portfolio presentation",
    href: presentation.pdf,
    terms: "slides deck pdf projects",
  },
  { label: "Download résumé", href: profile.resume, terms: "pdf resume cv" },
  { label: "Email Natasha", href: emailHref, terms: "hire" },
  { label: "LinkedIn", href: profile.linkedin, terms: "network" },
];

export default function NavigationAssistant({
  open,
  onOpen,
}: {
  open: boolean;
  onOpen: (value: boolean) => void;
}) {
  const [query, search] = useState("");
  const [active, select] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [reply, answer] = useState<(typeof answers)[number] | null>(null);
  const filtered = commands.filter((c) =>
    (c.label + " " + c.terms)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    if (!open) {
      search("");
      answer(null);
      select(0);
    }
    function key(e: KeyboardEvent) {
      // Leave paste alone in editable fields and in every open dialog.
      if (
        e.defaultPrevented ||
        e.repeat ||
        e.isComposing ||
        e.altKey ||
        e.shiftKey ||
        !(e.ctrlKey || e.metaKey) ||
        e.key.toLowerCase() !== "v" ||
        document.querySelector("dialog[open]") ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest('input, textarea, select, [role="textbox"]')))
      )
        return;
      e.preventDefault();
      onOpen(true);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onOpen]);
  return (
    <Modal
      open={open}
      title="Navigation assistant"
      onClose={() => onOpen(false)}
      maxWidth="max-w-xl"
    >
      <label htmlFor="search" className="micro">
        Choose a command · ↑ ↓ Enter
      </label>
      <input
        id="search"
        aria-describedby="selected-command"
        autoComplete="off"
        value={query}
        placeholder="Find work, skills, résumé..."
        onChange={(e) => {
          answer(null);
          search(e.target.value);
          select(0);
        }}
        onKeyDown={(e) => {
          if (!filtered.length) return;
          if (e.key === "Home" || e.key === "End") {
            if (query) return;
            e.preventDefault();
            const index = e.key === "Home" ? 0 : filtered.length - 1;
            select(index);
            links.current[index]?.scrollIntoView({ block: "nearest" });
            return;
          }
          if (e.key === "Enter") {
            e.preventDefault();
            links.current[active]?.click();
          }
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            const i =
              (active + (e.key === "ArrowDown" ? 1 : -1) + filtered.length) %
              filtered.length;
            select(i);
            links.current[i]?.scrollIntoView({ block: "nearest" });
          }
        }}
      />
      {!query && (
        <div className="questions">
          {answers.map((a) => (
            <button
              key={a.label}
              aria-pressed={reply === a}
              onClick={() => answer(a)}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
      {reply && (
        <div className="reply" role="status">
          <p>{reply.text}</p>
          <a href={reply.href} onClick={() => onOpen(false)}>
            {reply.action}{" "}
            <ArrowUpRight size={16} className="inline-block" aria-hidden />
          </a>
        </div>
      )}
      <span className="sr-only" id="selected-command" aria-live="polite">
        {filtered[active]?.label}
      </span>
      <div className="commands">
        {filtered.map(({ href, label }, i) => {
          const Item = href === emailHref ? EmailLink : "a";
          return (
            <Item
              key={href}
              href={href}
              ref={(el) => {
                links.current[i] = el;
              }}
              className={active === i ? "chosen" : ""}
              download={href === profile.resume}
              onClick={() => onOpen(false)}
            >
              {label}
              {href === profile.resume ? <Download /> : <ArrowUpRight />}
            </Item>
          );
        })}
        {!filtered.length && (
          <p role="status">No matching command. Try “work” or “resume”.</p>
        )}
      </div>
    </Modal>
  );
}
