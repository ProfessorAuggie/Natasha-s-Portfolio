"use client";
import type { ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data";
import Modal from "@/components/ui/Modal";

export default function ResumeDialog({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <Modal
      title={profile.name + " / Résumé"}
      open={open}
      onClose={onClose}
      maxWidth="max-w-3xl"
      toolbar={
        <div className="resume-tools">
          <a href={profile.resume} download>
            <Download size={17} aria-hidden /> Download PDF
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            aria-label="Open PDF in a new tab"
          >
            Open PDF <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      }
    >
      {children}
    </Modal>
  );
}
