"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { notify } from "./Feedback";
import { opportunities, profile } from "@/data";
import Modal from "./Modal";

export const emailHref =
  "mailto:" +
  profile.email +
  "?subject=" +
  encodeURIComponent(opportunities[0]);

const OpenEmail = createContext<(() => void) | null>(null);

export function EmailLink({ onClick, ...props }: ComponentProps<"a">) {
  const open = useContext(OpenEmail);
  return (
    <a
      {...props}
      href={emailHref}
      aria-haspopup="dialog"
      onClick={(event) => {
        onClick?.(event);
        if (
          !open ||
          event.defaultPrevented ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        open();
      }}
    />
  );
}

function EmailOptions() {
  const address = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [opportunity, select] = useState(opportunities[0]);
  const subject = encodeURIComponent(opportunity);
  const compose = "to=" + encodeURIComponent(profile.email);
  const providers = [
    ["Gmail", "https://mail.google.com/mail/?view=cm&fs=1&" + compose],
    ["Outlook", "https://outlook.live.com/mail/0/deeplink/compose?" + compose],
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
      notify("Email copied to clipboard");
    } catch {
      if (address.current)
        window.getSelection()?.selectAllChildren(address.current);
      setStatus("manual");
    }
  }

  return (
    <div className="email-options">
      <span ref={address} className="email-address">
        {profile.email}
      </span>
      <button className="primary" onClick={copy} aria-live="polite">
        {status === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
        {status === "copied" ? "Address copied" : "Copy email address"}
      </button>
      {status === "manual" && (
        <p role="status">Select the address above and copy it manually.</p>
      )}
      <label>
        What would you like to discuss?
        <select value={opportunity} onChange={(e) => select(e.target.value)}>
          {opportunities.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      {providers.map(([label, url]) => (
        <a
          key={label}
          className="secondary"
          href={url + "&subject=" + subject}
          target="_blank"
          rel="noopener noreferrer"
        >
          Compose in {label} <ArrowUpRight aria-hidden />
        </a>
      ))}
      <a
        className="secondary"
        href={"mailto:" + profile.email + "?subject=" + subject}
      >
        Open email app <Mail aria-hidden />
      </a>
    </div>
  );
}

export function EmailProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <OpenEmail.Provider value={() => setOpen(true)}>
      {children}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Email Natasha"
        maxWidth="max-w-md"
      >
        <EmailOptions />
      </Modal>
    </OpenEmail.Provider>
  );
}
