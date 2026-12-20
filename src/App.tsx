"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
  ArrowUpRight,
  RefreshCw,
  Zap,
} from "lucide-react";
import WritingSample from "./components/WritingSample";
import Clock from "./components/Clock";
import TimelineItem from "./components/TimelineItem";
import ProjectShowcase from "./components/ProjectShowcase";
import CreativeGallery from "./components/CreativeGallery";
import CaseStudies from "./components/CaseStudies";
import Modal from "./components/Modal";
import StrengthGrid from "./components/StrengthGrid";
import {
  profileImage,
  doodleImage,
  nykaaPitchDeckUrl,
  experience,
  projects,
  creativeSamples,
} from "./data";

const projectSlides = [
  {
    title: "The Core Thesis",
    body: "An inclusive strategy that positions beauty as a choice, supported by Gen Z research and a flexible content roadmap.",
    metric: "Targeting 18-24 Demographics",
  },
  {
    title: "The mirror scene",
    body: "The hero film opens with a woman looking in the mirror. She gets to decide how much makeup feels right today.",
    metric: "Hero film concept",
  },
  {
    title: "Two looks, one idea",
    body: "The campaign visual pairs a minimal look with bold colour. The social challenge invites people to share their own interpretation.",
    metric: "#HowIDefineDivine",
  },
];

const resumeUrl = "/natasha-pandey-resume.pdf";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [projectModal, setProjectModal] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState("superpowers");
  const [showDoodle, setShowDoodle] = useState(false);
  const openResumeModal = (tabName = "superpowers") => {
    setResumeTab(tabName);
    setResumeOpen(true);
  };

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const preferred = stored === "light" ? "light" : "dark";
    setTheme(preferred);
    document.documentElement.classList.toggle("dark", preferred === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  };

  const sections = [
    { label: "Work", href: "#projects", hoverColor: "hover:text-toon-pink" },
    { label: "Writing", href: "#writing", hoverColor: "hover:text-toon-pink" },
    { label: "Visuals", href: "#creative", hoverColor: "hover:text-toon-pink" },
    { label: "About", href: "#about", hoverColor: "hover:text-toon-pink" },
    { label: "Skills", href: "#strengths", hoverColor: "hover:text-toon-pink" },
    {
      label: "Experience",
      href: "#experience",
      hoverColor: "hover:text-toon-pink",
    },
    { label: "Contact", href: "#contact", hoverColor: "hover:text-toon-pink" },
  ];

  return (
    <div className="min-h-screen text-toon-dark dark:text-white font-body relative overflow-x-hidden transition-colors duration-500">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[60] bg-toon-yellow text-toon-dark"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenuOpen(false);
            document.getElementById("menu-toggle")?.focus();
          }
        }}
        className={`fixed w-full z-50 bg-toon-light dark:bg-toon-dark border-b-4 border-toon-dark dark:border-white py-3 transition-all duration-300 ${menuOpen ? "shadow-comic" : ""}`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="text-2xl md:text-3xl font-heading text-toon-dark dark:text-white tracking-wider flex items-center group"
          >
            <span className="insignia" aria-hidden="true">
              N
            </span>
            Natasha Pandey
          </a>

          <div className="hidden lg:flex space-x-4 lg:space-x-4 xl:space-x-8 text-sm xl:text-base font-extrabold items-center">
            {sections.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-toon-dark dark:text-white ${item.hoverColor} hover:-translate-y-1 transition-transform whitespace-nowrap`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={toggleTheme}
              className="text-toon-dark dark:text-white hover:text-toon-pink dark:hover:text-toon-yellow hover:scale-110 transition-all duration-300 flex items-center justify-center p-2 rounded-full border-comic-2 bg-white dark:bg-toon-dark shadow-comic-hover shrink-0"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              onClick={() => openResumeModal("resume")}
              className="px-3 py-1.5 md:px-4 md:py-2 lg:px-6 rounded-xl border-comic bg-toon-pink text-white font-heading text-base md:text-lg lg:text-xl shadow-comic btn-comic whitespace-nowrap inline-flex items-center gap-1.5"
            >
              Résumé{" "}
              <Zap className="w-4 h-4 text-toon-yellow fill-toon-yellow" />
            </button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover"
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              id="menu-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="lg:hidden overflow-auto max-h-[75dvh] mx-4 mt-3 bg-white dark:bg-toon-dark border-comic shadow-comic rounded-2xl">
            <div className="p-4 flex flex-col gap-2 font-heading text-xl">
              {sections.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 border-b-2 border-toon-dark dark:border-white text-toon-dark dark:text-white ${item.hoverColor} last:border-b-0`}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openResumeModal("resume");
                }}
                className="w-full text-center mt-2 px-4 py-3 rounded-xl border-comic bg-toon-pink text-white font-heading text-lg shadow-comic btn-comic flex items-center justify-center gap-2"
              >
                Résumé{" "}
                <Zap className="w-4 h-4 text-toon-yellow fill-toon-yellow" />
              </button>
            </div>
          </div>
        ) : null}
      </nav>

      <main id="top" tabIndex={-1} className="pt-16">
        <section className="cover">
          <div className="editorial-hero max-w-7xl mx-auto">
            <div>
              <p className="byline">Open to work · New Delhi, India</p>
              <h1 className="editorial-headline">
                Natasha
                <br />
                <span>Pandey</span>
              </h1>
              <p className="specialty">Content &amp; Brand Marketer</p>
              <p className="intro">
                I write for founders, build communities and plan social
                campaigns. My work spans AI products on LinkedIn, tech
                conversations on Reddit and slow fashion on Instagram.
              </p>
              <div className="hero-actions">
                <a
                  href="mailto:natashapandey2611@gmail.com?subject=Marketing%20opportunity"
                  className="editorial-cta bg-toon-dark text-white"
                >
                  Email me <Mail aria-hidden="true" size={20} />
                </a>
                <button
                  type="button"
                  onClick={() => openResumeModal("resume")}
                  className="editorial-cta border border-current"
                >
                  View resume <Eye size={18} />
                </button>
                <a className="work-link" href="#impact">
                  See work <ArrowRight size={16} />
                </a>
              </div>
            </div>
            <figure className="dossier">
              <div className="dial">
                <Clock />
                <img
                  key={String(showDoodle)}
                  src={showDoodle ? doodleImage : profileImage}
                  alt={
                    showDoodle
                      ? "Illustrated portrait of Natasha Pandey"
                      : "Natasha Pandey"
                  }
                  className="w-full aspect-[4/5] object-cover"
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                <span>MBA · Marketing</span>
                <button
                  type="button"
                  onClick={() => setShowDoodle(!showDoodle)}
                  aria-pressed={showDoodle}
                >
                  <RefreshCw size={14} />
                  {showDoodle ? "View portrait" : "View doodle"}
                </button>
              </figcaption>
            </figure>
          </div>
        </section>
        <section id="impact" aria-label="Selected work and reported results">
          <div className="proof-grid max-w-7xl mx-auto">
            {[
              {
                slug: "grafiti",
                label: "Grafiti / Reddit",
                metric: "216K views",
                detail: "415+ comments · Reported for one thread",
              },
              {
                slug: "ziply",
                label: "Ziply AI / LinkedIn",
                metric: "~200 to 1,000+",
                detail: "Reported LinkedIn follower count",
              },
              {
                slug: "orvana#reel",
                label: "Orvana / Freelance",
                metric: "Watch the reel",
                detail: "From Shopify to Instagram · 14 sec",
              },
            ].map(({ slug, label, metric, detail }) => (
              <a key={slug} href={"/work/" + slug}>
                <span>
                  {label}
                  <ArrowUpRight size={18} />
                </span>
                <strong>{metric}</strong>
                {detail}
              </a>
            ))}
          </div>
        </section>
        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <p className="editorial-kicker">Selected projects</p>
            <h2 className="editorial-section-title mb-8">Campaign work.</h2>
            <ProjectShowcase
              projects={projects}
              onOpen={() => {
                setProjectSlide(0);
                setProjectModal(true);
              }}
            />
          </div>
        </section>

        <WritingSample />
        <CaseStudies />
        <CreativeGallery samples={creativeSamples} />

        <section
          id="about"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <p className="editorial-kicker">04 / About me</p>
              <h2 className="editorial-section-title">
                From AI to
                <br />
                <span className="text-toon-pink dark:text-toon-yellow">
                  slow fashion.
                </span>
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed">
              <p>
                At Ziply AI, I wrote for people trying to understand what an AI
                product could do for their business. I planned LinkedIn posts,
                worked on founder content and wrote newsletters and blogs.
              </p>
              <p>
                At Orvana, the story lived in the clothes. I worked with the
                founder on product shoots, captions and short videos, then
                carried the same voice through to the Shopify store.
              </p>
              <p className="font-bold border-l-4 border-toon-pink pl-5">
                I’m looking for a team where I can take a campaign from audience
                research through writing, launch and measurement.
              </p>
            </div>
          </div>
        </section>
        <section
          id="strengths"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <p className="editorial-kicker">Capabilities</p>
          <h2 className="editorial-section-title mb-10">
            Skills &amp; tools<span className="text-toon-pink">.</span>
          </h2>
          <StrengthGrid />
        </section>
        <section
          id="experience"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <p className="editorial-kicker">Career timeline</p>
          <h2 className="editorial-section-title mb-10">
            Work experience<span className="text-toon-pink">.</span>
          </h2>
          <div>
            {experience.map((item, index) => (
              <TimelineItem
                key={`${item.company}-${item.role}`}
                item={item}
                index={index}
              />
            ))}
          </div>
          <div className="border-t pt-8 grid md:grid-cols-2 gap-5">
            <h3 className="font-heading text-4xl">Education</h3>
            <div>
              <p>
                <strong>MBA in Marketing</strong> · Chandigarh University, 2025
              </p>
              <p className="mt-3">
                <strong>BBA</strong> · New Delhi Institute of Management, 2023
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="bg-toon-dark text-white py-20 lg:py-28 px-6"
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
            <div>
              <p className="editorial-kicker text-toon-yellow">Get in touch</p>
              <h2 className="editorial-section-title uppercase">
                Hiring a<br />
                <span className="text-toon-yellow">marketer?</span>
              </h2>
              <p className="mt-6 max-w-lg text-lg">
                I’m looking for roles in content, brand and digital marketing.
                Email me about your team and what you’d like me to work on.
              </p>
            </div>
            <div className="grid gap-3">
              <a
                href="mailto:natashapandey2611@gmail.com"
                className="editorial-cta bg-toon-yellow text-toon-dark justify-between"
              >
                <span className="break-all">natashapandey2611@gmail.com</span>{" "}
                <Mail size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/natasha-pandey"
                target="_blank"
                rel="noreferrer"
                className="editorial-cta border border-white justify-between"
              >
                Connect on LinkedIn <Linkedin size={20} />
              </a>
              <a
                href={resumeUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="editorial-cta border border-white justify-between"
              >
                Download resume <Download size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-toon-dark text-white border-t border-white/30 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-5">
          <div>
            <p className="font-heading text-3xl">NATASHA.</p>
            <p className="text-xs">
              © 2026 Natasha Pandey · Marketing portfolio
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-5 text-sm"
          >
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </footer>

      {/* Modals & Popups */}
      <Modal
        open={projectModal}
        title="Concept Campaign Presentation"
        onClose={() => setProjectModal(false)}
        maxWidth="max-w-3xl"
      >
        <div className="flex items-start justify-between gap-4 mb-8 border-b-2 border-dashed border-toon-dark dark:border-white pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-heading text-toon-pink dark:text-toon-yellow mb-2">
              Nykaa Pitch Deck
            </p>
            <h3 className="font-heading text-2xl md:text-3xl text-toon-dark dark:text-white">
              {projectSlides[projectSlide].title}
            </h3>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-right text-sm font-extrabold text-slate-700 dark:text-slate-200 whitespace-nowrap">
              Slide {projectSlide + 1} of {projectSlides.length}
            </div>
            <a
              href={nykaaPitchDeckUrl}
              download="nykaa-pitch-deck.pptx"
              className="text-xs font-heading text-toon-pink dark:text-toon-yellow hover:underline flex items-center gap-1 mt-1"
            >
              <Download className="w-3.5 h-3.5" /> Download PPTX
            </a>
          </div>
        </div>

        <p className="text-toon-dark dark:text-slate-200 font-bold text-lg mb-6 leading-relaxed">
          {projectSlides[projectSlide].body}
        </p>

        <div className="p-4 bg-toon-yellow/20 dark:bg-toon-purple/20 border-l-4 border-toon-yellow dark:border-toon-purple rounded-r-xl">
          <p className="text-sm font-extrabold text-toon-dark dark:text-white">
            {projectSlides[projectSlide].metric}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t-2 border-dashed border-toon-dark dark:border-white flex items-center justify-between">
          <div className="flex gap-2">
            {projectSlides.map((_, idx) => (
              <button
                aria-label={`Slide ${idx + 1}`}
                key={idx}
                onClick={() => setProjectSlide(idx)}
                className={`h-3 rounded-full border border-toon-dark dark:border-white transition-all ${projectSlide === idx ? "w-8 bg-toon-pink" : "w-6 bg-white dark:bg-slate-700"}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              aria-label="Previous slide"
              disabled={projectSlide === 0}
              onClick={() => setProjectSlide((prev) => prev - 1)}
              className="p-2 border-2 border-toon-dark dark:border-white rounded-xl bg-white dark:bg-slate-800 disabled:opacity-30 text-toon-dark dark:text-white shadow-comic-hover"
            >
              <ChevronLeft className="w-5 h-5 stroke-[3]" />
            </button>
            <button
              aria-label="Next slide"
              disabled={projectSlide === projectSlides.length - 1}
              onClick={() => setProjectSlide((prev) => prev + 1)}
              className="p-2 border-2 border-toon-dark dark:border-white rounded-xl bg-white dark:bg-slate-800 disabled:opacity-30 text-toon-dark dark:text-white shadow-comic-hover"
            >
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        open={resumeOpen}
        title="Work with Natasha Pandey"
        onClose={() => setResumeOpen(false)}
        maxWidth="max-w-5xl"
      >
        {/* Tab Switcher */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 border-b-4 border-toon-dark dark:border-white pb-4 mb-6">
          <button
            onClick={() => setResumeTab("superpowers")}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${
              resumeTab === "superpowers"
                ? "bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5"
                : "bg-white dark:bg-toon-dark text-toon-dark dark:text-white"
            }`}
          >
            Skills
          </button>
          <button
            onClick={() => setResumeTab("resume")}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${
              resumeTab === "resume"
                ? "bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5"
                : "bg-white dark:bg-toon-dark text-toon-dark dark:text-white"
            }`}
          >
            Résumé PDF
          </button>
        </div>

        {resumeTab === "superpowers" ? (
          <div className="space-y-6">
            <p className="text-xl text-toon-dark dark:text-white font-extrabold text-center mb-6">
              My marketing skills and tools.
            </p>
            <StrengthGrid />
            <div className="text-center pt-6">
              <button
                onClick={() => setResumeTab("resume")}
                className="bg-toon-pink text-white px-8 py-3.5 rounded-2xl border-comic shadow-comic btn-comic font-heading text-lg inline-flex items-center gap-2"
              >
                VIEW &amp; DOWNLOAD RESUME <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
              <p className="text-toon-dark dark:text-slate-200 font-extrabold text-sm sm:text-base">
                Natasha Pandey · Marketing résumé
              </p>
              <a
                href={resumeUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center bg-toon-pink text-white px-6 py-3 rounded-2xl border-comic shadow-comic btn-comic font-heading text-lg flex items-center justify-center gap-2"
              >
                DOWNLOAD PDF <Download className="w-5 h-5 text-toon-yellow" />
              </a>
            </div>
            <iframe
              src={resumeUrl}
              className="w-full h-[60vh] border-comic rounded-2xl bg-paper dark:bg-slate-950"
              title="Resume preview"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
