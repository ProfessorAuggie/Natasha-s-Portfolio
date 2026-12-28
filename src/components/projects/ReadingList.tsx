"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bookmark, Link2, ArrowUpRight } from "lucide-react";
import { findProject } from "@/lib/projects";
import { dossiers, profile } from "@/data";
import { notify } from "@/components/ui/Feedback";
import Modal from "@/components/ui/Modal";

const key = "portfolio-saved";
let temporary: string | undefined;
function snapshot() {
  try {
    return temporary ?? localStorage.getItem(key) ?? "";
  } catch {
    return temporary ?? "";
  }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}
function useSaved() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "");
  return dossiers.filter(({ slug }) => value.split(",").includes(slug));
}

export function Save({ slug }: { slug: string }) {
  const saved = useSaved().map((item) => item.slug);
  const selected = saved.some((id) => id === slug);
  function toggle() {
    const next = selected
      ? saved.filter((id) => id !== slug)
      : [...saved, slug];
    const value = next.join(",");
    try {
      localStorage.setItem(key, value);
      temporary = undefined;
    } catch {
      temporary = value;
    }
    window.dispatchEvent(new Event(key));
    notify(
      selected
        ? "Removed from saved projects"
        : temporary
          ? "Saved for this visit"
          : "Saved on this device",
    );
  }
  return (
    <button
      className="save-project"
      aria-label={"Save " + findProject(slug)?.brand}
      aria-pressed={selected}
      onClick={toggle}
    >
      <Bookmark
        size={18}
        fill={selected ? "currentColor" : "none"}
        aria-hidden
      />
      <span>{selected ? "Saved" : "Save"}</span>
    </button>
  );
}

export function SavedProjects() {
  const saved = useSaved();
  const [open, show] = useState(false);
  return (
    <>
      <button
        className="saved-list"
        aria-haspopup="dialog"
        onClick={() => show(true)}
      >
        <Bookmark size={16} aria-hidden /> Saved ({saved.length})
      </button>
      <Modal
        title="Saved projects"
        open={open}
        onClose={() => show(false)}
        maxWidth="max-w-xl"
      >
        {!saved.length && (
          <p>Use the bookmark on a project to save it on this device.</p>
        )}
        {saved.map(({ slug, brand }) => (
          <div className="saved-row" key={slug}>
            <Link href={"/work/" + slug}>
              {brand} <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Save slug={slug} />
          </div>
        ))}
      </Modal>
    </>
  );
}

export function Share({ slug }: { slug: string }) {
  const [manual, show] = useState(false);
  const url = profile.site + "/work/" + slug;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      show(false);
      notify("Project link copied");
    } catch {
      show(true);
    }
  }
  return (
    <>
      <button onClick={copy}>
        <Link2 size={18} aria-hidden /> Copy link
      </button>
      {manual && (
        <label>
          Copy this link
          <input
            readOnly
            value={url}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
}
