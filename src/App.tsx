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

const resumePreviewUrl =
  "https://drive.google.com/file/d/1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9/preview";
const resumeDownloadUrl =
  "https://drive.google.com/uc?export=download&id=1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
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
    const preferred =
      stored ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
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
    { label: "Impact", href: "#impact", hoverColor: "hover:text-toon-pink" },
    {
      label: "Creative",
      href: "#creative",
      hoverColor: "hover:text-toon-pink",
    },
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
            <span className="flower" aria-hidden="true" />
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
              <p className="byline">Brand, content &amp; digital marketing</p>
              <h1 className="editorial-headline">
                Not your
                <br />
                average
                <br />
                <em>
                  marketer.
                  <svg viewBox="0 0 440 24" aria-hidden="true">
                    <path
                      d="M5 19Q165 -5 434 11Q225 7 62 23"
                      fill="currentColor"
                    />
                  </svg>
                </em>
              </h1>
              <p className="intro">
                Hi, I’m Natasha. I turn complex ideas into stories people
                connect with, from AI and tech to slow fashion.
              </p>
              <div className="hero-actions">
                <a
                  href="#projects"
                  className="editorial-cta bg-toon-dark text-white"
                >
                  Explore my work <ArrowUpRight aria-hidden="true" size={20} />
                </a>
                <button
                  type="button"
                  onClick={() => openResumeModal("resume")}
                  className="editorial-cta border border-current"
                >
                  View resume <Eye size={18} />
                </button>
              </div>
            </div>
            <figure className="print-card">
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
              <svg
                className="glints"
                viewBox="0 0 96 120"
                aria-hidden="true"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                fill="#fff"
              >
                <path d="M34 2Q35 43 66 46Q39 50 36 91Q32 52 3 48Q31 42 34 2Z" />
                <path d="M75 63Q75 87 94 90Q77 93 76 115Q73 94 57 91Q73 88 75 63Z" />
              </svg>
              <svg
                className="smile"
                viewBox="0 0 100 100"
                aria-hidden="true"
                fill="currentColor"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="#ceff54"
                />
                <ellipse cx="36" cy="38" rx="4" ry="11" />
                <ellipse cx="64" cy="38" rx="4" ry="11" />
                <path
                  d="M23 56C32 83 68 83 77 56M19 58L26 54M74 54L81 58"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <figcaption>
                <span>Natasha Pandey</span>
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
          <ul className="disciplines">
            {[
              "Brand strategy",
              "Content",
              "Community",
              "Digital campaigns",
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section
          id="impact"
          className="max-w-7xl mx-auto px-6 py-16"
          aria-labelledby="impact-heading"
        >
          <p className="uppercase tracking-widest text-sm font-bold text-toon-pink">
            01 / Reported results
          </p>
          <h2
            id="impact-heading"
            className="font-heading text-5xl md:text-7xl mb-8"
          >
            The Receipts.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                value: "216K",
                label: "Reddit discussion views",
                brand: "Grafiti",
              },
              {
                value: "415+",
                label: "Comments on a discussion",
                brand: "Grafiti",
              },
              {
                value: "200 → 1,000+",
                label: "LinkedIn followers, approximately",
                brand: "Ziply AI",
              },
            ].map(({ value, label, brand }) => (
              <a
                href={brand === "Grafiti" ? "/work/grafiti" : "/work/ziply"}
                key={label}
                className="border-2 border-toon-dark dark:border-white rounded-xl p-6 bg-white dark:bg-toon-dark"
              >
                <p className="text-sm font-bold uppercase tracking-wider">
                  {brand}
                  <ArrowUpRight className="float-right" size={20} />
                </p>
                <p className="font-heading text-4xl md:text-5xl text-toon-pink my-3">
                  {value}
                </p>
                <p>{label}</p>
              </a>
            ))}
          </div>
          <p className="text-sm mt-4">
            Grafiti views and comments came from the same Reddit discussion.
          </p>
        </section>

        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <p className="editorial-kicker">02 / Selected projects</p>
            <h2 className="editorial-section-title mb-8">The Work Drop.</h2>
            <ProjectShowcase
              projects={projects}
              onOpen={() => {
                setProjectSlide(0);
                setProjectModal(true);
              }}
            />
          </div>
        </section>

        <CaseStudies />
        <CreativeGallery samples={creativeSamples} />

        <section
          id="about"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <p className="editorial-kicker">04 / Behind the Madness</p>
              <h2 className="editorial-section-title">
                Good stories.
                <br />
                Better{" "}
                <span className="text-toon-pink dark:text-toon-yellow">
                  strategy.
                </span>
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed">
              <p>
                I've worked across B2B technology, AI and fashion, turning
                complex ideas into stories people want to read.
              </p>
              <p>
                My work spans social media, founder-led LinkedIn content,
                newsletters, blogs, Reddit communities, pitch decks and visual
                storytelling.
              </p>
              <p>
                I'm also exploring AI search visibility and automated demand
                generation, including Smartlead campaigns and n8n workflows.
              </p>
              <p className="font-bold border-l-4 border-toon-pink pl-5">
                I like good ideas, creative experiments and making technology
                easier to understand.
              </p>
            </div>
          </div>
        </section>
        <section
          id="strengths"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <p className="editorial-kicker">05 / Capabilities</p>
          <h2 className="editorial-section-title mb-10">
            My Arsenal<span className="text-toon-pink">.</span>
          </h2>
          <StrengthGrid />
        </section>
        <section
          id="experience"
          className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
        >
          <p className="editorial-kicker">06 / Experience</p>
          <h2 className="editorial-section-title mb-10">
            The Origin Story<span className="text-toon-pink">.</span>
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
              <p className="editorial-kicker text-toon-yellow">
                07 / Get in touch
              </p>
              <h2 className="editorial-section-title uppercase">
                Let's cook
                <br />
                <span className="text-toon-yellow">something.</span>
              </h2>
              <p className="mt-6 max-w-lg text-lg">
                Have a brand, campaign or marketing opportunity in mind? I'd
                love to hear about it.
              </p>
            </div>
            <div className="grid gap-3">
              <a
                href="mailto:natashapandey2611@gmail.com"
                className="editorial-cta bg-toon-yellow text-toon-dark justify-between"
              >
                Email Natasha <Mail size={20} />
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
                href={resumeDownloadUrl}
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
            My Arsenal ⚡
          </button>
          <button
            onClick={() => setResumeTab("resume")}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${
              resumeTab === "resume"
                ? "bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5"
                : "bg-white dark:bg-toon-dark text-toon-dark dark:text-white"
            }`}
          >
            Resume PDF 📄
          </button>
        </div>

        {resumeTab === "superpowers" ? (
          <div className="space-y-6">
            <p className="text-xl text-toon-dark dark:text-white font-extrabold text-center mb-6">
              Here is a snapshot of my marketing arsenal! Feel free to switch to
              the Resume tab to download my full PDF.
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
                Click the download button to grab the offline PDF version!
              </p>
              <a
                href={resumeDownloadUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center bg-toon-pink text-white px-6 py-3 rounded-2xl border-comic shadow-comic btn-comic font-heading text-lg flex items-center justify-center gap-2"
              >
                DOWNLOAD PDF <Download className="w-5 h-5 text-toon-yellow" />
              </a>
            </div>
            <iframe
              src={resumePreviewUrl}
              className="w-full h-[60vh] border-comic rounded-2xl bg-paper dark:bg-slate-950"
              title="Resume preview"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
