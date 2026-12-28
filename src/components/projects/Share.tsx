"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { profile } from "@/data";
import { notify } from "@/components/ui/Feedback";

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
