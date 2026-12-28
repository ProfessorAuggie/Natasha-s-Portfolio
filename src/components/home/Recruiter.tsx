"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Timer } from "lucide-react";
import { orderedProjects } from "@/lib/projects";
import { experience, profile } from "@/data";
import Modal from "@/components/ui/Modal";
import { EmailLink } from "@/components/ui/Email";

export default function Recruiter({ resume }: { resume: () => void }) {
  const [open, show] = useState(false);
  return (
    <>
      <button
        className="overview-link"
        onClick={() => show(true)}
        aria-haspopup="dialog"
      >
        <Timer size={17} aria-hidden /> Recruiter mode · 60 sec
      </button>
      <Modal
        title="Recruiter mode"
        open={open}
        onClose={() => show(false)}
        maxWidth="max-w-2xl"
      >
        <div className="overview">
          <small>
            {profile.role} · {profile.location}
          </small>
          <h3>{profile.name}</h3>
          <p>{profile.bio[0]}</p>
          <div className="overview-actions">
            <EmailLink className="primary" onClick={() => show(false)}>
              Contact Natasha
            </EmailLink>
            <button
              className="secondary"
              onClick={() => {
                show(false);
                resume();
              }}
            >
              View resume
            </button>
          </div>
          {experience.slice(0, 2).map(({ company, role, timeline }) => (
            <p key={company}>
              <strong>{company}</strong> · {role}
              <br />
              {timeline}
            </p>
          ))}
          <h4 className="micro">Selected work</h4>
          {orderedProjects.slice(0, 4).map((item) => (
            <Link key={item.slug} href={"/work/" + item.slug}>
              <strong>
                {item.brand} <ArrowUpRight size={15} aria-hidden />
              </strong>
              <span>{item.highlight}</span>
            </Link>
          ))}
        </div>
      </Modal>
    </>
  );
}
