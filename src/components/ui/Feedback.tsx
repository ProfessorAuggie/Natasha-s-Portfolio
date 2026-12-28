"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { dossiers, profile } from "@/data";

export function notify(message: string) {
  window.dispatchEvent(
    new CustomEvent("portfolio:notice", { detail: message }),
  );
}

export function Toast({ modal = false }: { modal?: boolean }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer: number;
    function display(event: Event) {
      if (!!document.querySelector("dialog[open]") !== modal) return;
      clearTimeout(timer);
      setMessage((event as CustomEvent<string>).detail);
      timer = window.setTimeout(() => setMessage(""), 2400);
    }
    window.addEventListener("portfolio:notice", display);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("portfolio:notice", display);
    };
  }, [modal]);
  return (
    <div role="status" className="notice">
      {message}
    </div>
  );
}

function record(name: string) {
  if (
    process.env.NODE_ENV !== "production" ||
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return;
  void fetch("/api/metrics", {
    method: "POST",
    headers: { "X-Portfolio-Event": name },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

export default function Feedback() {
  const path = usePathname();
  useEffect(() => {
    const study = dossiers.find((item) => path === "/work/" + item.slug);
    if (path === "/" || path === "/portfolio" || study)
      record(study?.slug ?? "home");
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      if (link.hasAttribute("download")) {
        if (link.pathname === profile.resume) record("resume-download");
        window.setTimeout(() => notify("Download requested"), 0);
      }
      if (link.matches('a[href^="mailto:"][aria-haspopup]')) {
        record(link.closest(".hero") ? "hire" : "contact");
      }
    }
    const progress = document.querySelector<HTMLElement>(".reading-progress");
    function update() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      const ratio =
        distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      progress?.style.setProperty("--read", String(ratio));
    }
    const resize = new ResizeObserver(update);
    if (progress) {
      resize.observe(document.body);
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    }
    document.addEventListener("click", click, true);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("click", click, true);
    };
  }, [path]);
  return <Toast />;
}
