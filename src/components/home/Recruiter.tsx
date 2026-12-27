"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Timer } from "lucide-react";
import { dossiers, experience, profile, projectOrder } from "@/data";
import Modal from "../ui/Modal";
import { EmailLink } from "../ui/Email";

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
          {projectOrder.slice(0, 4).map((id) => {
            const item = dossiers.find(({ slug }) => slug === id)!;
            return (
              <Link key={id} href={"/work/" + id}>
                <strong>
                  {item.brand} <ArrowUpRight size={15} aria-hidden />
                </strong>
                <span>{item.highlight}</span>
              </Link>
            );
          })}
        </div>
      </Modal>
    </>
  );
}
