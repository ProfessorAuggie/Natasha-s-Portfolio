"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Command,
  Menu,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Download,
} from "lucide-react";
import {
  presentation,
  answers,
  bootLines,
  modules,
  profile,
  dossiers,
} from "@/data";
import { EmailLink, emailHref } from "./Email";
import ThemeToggle from "./ThemeToggle";
import Modal from "./Modal";
import { motion, useScroll, useSpring } from "framer-motion";

export function Boot() {
  const [line, set] = useState(-1);
  useEffect(() => {
    try {
      if (
        location.hash ||
        sessionStorage.getItem("boot") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const started = window.setTimeout(() => {
        try {
          sessionStorage.setItem("boot", "1");
        } catch {
          /* Storage can be disabled. */
        }
      }, 0);
      return start(started);
    } catch {
      return;
    }
    function start(started: number) {
      set(0);
      const timer = window.setInterval(
        () => set((i) => Math.min(i + 1, bootLines.length)),
        470,
      );
      const end = window.setTimeout(() => {
        clearInterval(timer);
        skip();
      }, bootLines.length * 470);
      function skip() {
        set(bootLines.length);
      }
      window.addEventListener("keydown", skip, { once: true });
      return () => {
        clearTimeout(started);
        clearTimeout(end);
        clearInterval(timer);
        window.removeEventListener("keydown", skip);
      };
    }
  }, []);
  if (line < 0 || line >= bootLines.length) return null;
  return (
    <div className="boot" onClick={() => set(bootLines.length)}>
      <div>
        <div className="brand">{profile.name}</div>
        <p>{bootLines[line]}</p>
        <motion.div
          className="load"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: bootLines.length * 0.47 }}
        />
        <button onClick={() => set(bootLines.length)}>Skip intro →</button>
      </div>
    </div>
  );
}

export function Time() {
  const [time, set] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.zone,
      timeStyle: "medium",
    });
    const tick = () => set(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return <time>{time} IST</time>;
}

const commands = [
  ...modules.map(([id, label, short]) => ({
    label: id === "contact" ? short : label,
    href: "/#" + id,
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
export default function Console({
  open,
  onOpen,
  paused,
  pause,
}: {
  open: boolean;
  onOpen: (value: boolean) => void;
  paused: boolean;
  pause: (paused: boolean) => void;
}) {
  const [query, search] = useState(""),
    [active, select] = useState(0),
    [sound, mute] = useState(false),
    [currentSection, setCurrentSection] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  const audio = useRef<AudioContext | null>(null);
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
  useEffect(() => {
    const sections = modules
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    // Short sections near the footer may never reach the top of the viewport.
    let frame = 0;
    function update() {
      frame = 0;
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const mark = Math.max(90, innerHeight * 0.27);
      const active = bottom
        ? sections.at(-1)
        : sections.findLast(
            (section) => section.getBoundingClientRect().top <= mark,
          );
      setCurrentSection(active?.id ?? "");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  useEffect(() => {
    if (!sound) return;
    function ping(e: MouseEvent) {
      if (!(
        e.target instanceof Element && e.target.closest("button,a,summary")
      ))
        return;
      const ctx = audio.current;
      if (!ctx) return;
      const o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime;
      o.frequency.value = 660;
      o.frequency.exponentialRampToValueAtTime(990, t + 0.07);
      g.gain.value = 0.025;
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(t + 0.13);
    }
    document.addEventListener("click", ping);
    return () => document.removeEventListener("click", ping);
  }, [sound]);
  useEffect(
    () => () => {
      audio.current?.close();
    },
    [],
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <motion.div
          className="scroll-progress"
          aria-hidden="true"
          style={{ scaleX: progress }}
        />
        <div className="frame">
          <a className="brand" href="#main">
            <span className="sigil" aria-hidden="true" />
            {profile.name}
          </a>
          <nav aria-label="Primary" id="navbar">
            {modules.map(([id, , label]) => (
              <a
                key={id}
                href={"/#" + id}
                aria-current={currentSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="utilities">
            <ThemeToggle />
            <button
              className="motion-toggle"
              aria-label={paused ? "Resume motion" : "Pause motion"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <button
              aria-label={sound ? "Mute sound" : "Enable sound"}
              aria-pressed={sound}
              onClick={() => {
                if (!sound && window.AudioContext) {
                  audio.current ??= new AudioContext();
                  void audio.current.resume();
                }
                mute(!sound);
              }}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
            <button
              className="key"
              aria-keyshortcuts="Control+v Meta+v"
              title="Open navigation assistant (Ctrl or Command + V)"
              onClick={() => onOpen(true)}
            >
              Assistant{" "}
              <span aria-hidden="true">
                <Command /> V
              </span>
            </button>
            <button
              className="mobile-menu"
              aria-label="Toggle navigation"
              onClick={() => onOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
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
    </>
  );
}
