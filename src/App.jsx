import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MoveRight,
  Pause,
  Play,
  Send,
  Sparkles,
  Star,
  X,
  ShoppingBag,
  Target,
  Briefcase,
  Users,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './components/SectionHeading';
import TimelineItem from './components/TimelineItem';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import { profileImage, experience, gallery, projects, rotatingTaglines, strengths } from './data';

const projectSlides = [
  {
    title: 'The Core Thesis',
    body: 'An inclusive strategy that positions beauty as a choice, supported by Gen Z research and a flexible content roadmap.',
    metric: 'Targeting 18-24 Demographics',
  },
  {
    title: 'Audience Deep Dive',
    body: 'A launch framework built around UGC, comparative polls, and raw creator storytelling that feels native to the feed.',
    metric: 'Social sentiment focus: 89%',
  },
  {
    title: 'Rollout & Metrics',
    body: 'A 90-day plan pairing Reels, TikTok, retail activations, and measurable content KPIs for momentum.',
    metric: 'Projected Impression Run: 4.5M',
  },
];

const resumePreviewUrl = 'https://drive.google.com/file/d/1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9/preview';
const resumeDownloadUrl = 'https://drive.google.com/uc?export=download&id=1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9';

function colorClass(color) {
  switch (color) {
    case 'rose':
      return 'from-rose-500 to-rose-600';
    case 'fuchsia':
      return 'from-fuchsia-500 to-fuchsia-700';
    case 'indigo':
      return 'from-indigo-500 to-indigo-700';
    case 'emerald':
      return 'from-emerald-500 to-emerald-700';
    case 'yellow':
      return 'from-yellow-400 to-yellow-600';
    case 'slate':
      return 'from-slate-600 to-slate-800';
    default:
      return 'from-cobalt to-slate-900';
  }
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [activeExperience, setActiveExperience] = useState(0);
  const [beforeAfter, setBeforeAfter] = useState(55);
  const [lightbox, setLightbox] = useState(null);
  const [projectModal, setProjectModal] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
    document.documentElement.classList.toggle('dark', preferred === 'dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    const taglineTimer = setInterval(() => setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length), 3200);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(taglineTimer);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('theme', next);
  };

  const sections = [
    { label: 'About', href: '#about' },
    { label: 'Strengths', href: '#strengths' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const galleryData = [
    { src: gallery[1], alt: 'Campaign moodboard' },
    { src: gallery[2], alt: 'Creative styling' },
    { src: gallery[3], alt: 'Luxury campaign frame' },
    { src: gallery[4], alt: 'Shopify detail shot' },
    { src: gallery[5], alt: 'Curation board' },
  ];

  return (
    <div className="min-h-screen bg-paper dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans relative overflow-x-hidden transition-colors-theme duration-500">
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] hidden sm:block w-[22rem] h-[22rem] md:w-[42rem] md:h-[42rem] bg-cobalt/15 dark:bg-indigo-600/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute top-[15%] right-[-10%] hidden sm:block w-[18rem] h-[18rem] md:w-[34rem] md:h-[34rem] bg-slate-900/5 dark:bg-purple-600/5 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-[-18%] left-[18%] hidden sm:block w-[26rem] h-[26rem] md:w-[46rem] md:h-[46rem] bg-cobalt/8 dark:bg-pink-600/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-4s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(19,56,190,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(19,56,190,0.03)_1px,transparent_1px)] bg-[size:96px_96px] opacity-25 hidden md:block" />
      </div>

      <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${scrolled ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-b border-black/5 dark:border-white/5 shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-cobalt dark:bg-indigo-650 text-white flex items-center justify-center font-display font-black rounded-none shadow-lg shadow-cobalt/20 dark:shadow-indigo-500/20">N</div>
            <div className="leading-tight hidden sm:block">
              <div className="font-display font-black tracking-tight text-lg uppercase text-slate-900 dark:text-white">Natasha <span className="text-cobalt dark:text-indigo-400">Pandey</span></div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 font-black">Marketing Executive</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {sections.map((item) => (
              <a key={item.label} href={item.href} className="text-[10px] font-black uppercase tracking-[0.35em] text-slate-600 dark:text-slate-300 hover:text-cobalt dark:hover:text-indigo-400 transition-colors">
                {item.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="text-slate-600 dark:text-slate-300 hover:text-cobalt dark:hover:text-indigo-400 transition-transform duration-350 hover:scale-110" aria-label="Toggle theme">
              <Sparkles className={`w-5 h-5 transition-colors ${theme === 'dark' ? 'text-indigo-400 fill-indigo-400/20' : 'text-slate-600'}`} />
            </button>
            <a href="mailto:natashapandey2611@gmail.com" className="px-6 py-3 bg-cobalt dark:bg-indigo-600 text-white font-black uppercase tracking-[0.25em] text-[10px] hover:bg-slate-900 dark:hover:bg-white dark:hover:text-slate-950 transition-colors">
              Say Hi
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button onClick={toggleTheme} className="w-10 h-10 bg-white/70 dark:bg-slate-900/75 border border-black/5 dark:border-white/5 flex items-center justify-center">
              <Sparkles className={`w-5 h-5 ${theme === 'dark' ? 'text-indigo-400 fill-indigo-400/20' : 'text-cobalt'}`} />
            </button>
            <button onClick={() => setMenuOpen((prev) => !prev)} className="w-10 h-10 bg-white/70 dark:bg-slate-900/75 border border-black/5 dark:border-white/5 flex items-center justify-center text-slate-900 dark:text-white">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="lg:hidden mx-4 mt-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-black/5 dark:border-white/5 shadow-2xl">
            <div className="p-4 flex flex-col gap-2">
              {sections.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="px-4 py-3 border-b border-black/5 dark:border-white/5 text-sm font-black uppercase tracking-[0.28em] text-slate-700 dark:text-slate-200 last:border-b-0">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </nav>

      <main id="top" className="pt-24">
        <section className="min-h-screen flex items-center px-4 sm:px-8 max-w-[1400px] mx-auto py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center w-full">
            <div className="lg:col-span-8 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3 mb-6 rounded-full border border-cobalt/15 dark:border-white/10 bg-white/75 dark:bg-slate-900/60 px-4 py-2 shadow-sm backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-cobalt dark:bg-indigo-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.45em] text-cobalt dark:text-indigo-400">Marketing Executive / Brand Strategy</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="h-px w-full bg-gradient-to-r from-cobalt/0 via-cobalt/25 to-cobalt/0 dark:via-indigo-500/25 my-6 sm:my-8 relative"
              >
                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-2xl font-black text-cobalt dark:text-indigo-400">✦</span>
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-black uppercase tracking-[0.35em] text-black/35 dark:text-white/35">Natasha Pandey</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-display font-black text-slate-900 dark:text-white leading-[0.95] max-w-4xl mb-6 sm:mb-8 tracking-tight"
              >
                I build campaigns that feel <span className="text-cobalt dark:text-indigo-400 italic inline-block">alive</span>, precise, and memorable.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="max-w-2xl text-slate-650 dark:text-slate-300 text-sm sm:text-lg leading-relaxed mb-4 sm:mb-6"
              >
                Hey, I’m Natasha, a creative marketing mind whose world revolves around ideas, scroll-stopping content, eye-catching creatives, and managing social platforms. Constantly experimenting with AI and trends to enhance brands' digital visibility.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10"
              >
                <span className="px-4 py-2 rounded-full bg-white/75 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 text-[10px] font-black uppercase tracking-[0.35em] text-slate-650 dark:text-slate-300">Brand Strategy</span>
                <span className="px-4 py-2 rounded-full bg-white/75 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 text-[10px] font-black uppercase tracking-[0.35em] text-slate-650 dark:text-slate-300">Creative Content</span>
                <span className="px-4 py-2 rounded-full bg-white/75 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 text-[10px] font-black uppercase tracking-[0.35em] text-slate-650 dark:text-slate-300">Social Growth</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
              >
                <button onClick={() => setResumeOpen(true)} className="inline-flex items-center justify-center px-6 sm:px-7 py-4 bg-cobalt dark:bg-indigo-650 text-white font-black uppercase tracking-[0.22em] text-[10px] shadow-xl shadow-cobalt/20 dark:shadow-indigo-500/20 hover:bg-slate-900 dark:hover:bg-white dark:hover:text-slate-950 hover:-translate-y-1 transition-all duration-300 rounded-[1.25rem] font-bold">
                  <Eye className="mr-2 w-4 h-4" /> View Resume
                </button>
                <a href={resumeDownloadUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-6 sm:px-7 py-4 bg-white/75 dark:bg-slate-900/60 border border-black/5 dark:border-white/10 font-black uppercase tracking-[0.22em] text-[10px] hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-950 hover:-translate-y-1 transition-all duration-300 rounded-[1.25rem] font-bold text-slate-905 dark:text-white">
                  <Download className="mr-2 w-4 h-4" /> Download Resume
                </a>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-3"
              >
                <a href="#projects" className="inline-flex items-center justify-center px-6 sm:px-7 py-4 bg-cobalt dark:bg-indigo-650 text-white font-black uppercase tracking-[0.22em] text-[10px] shadow-xl shadow-cobalt/20 dark:shadow-indigo-500/20 hover:bg-slate-900 dark:hover:bg-white dark:hover:text-slate-950 hover:-translate-y-1 transition-all duration-300 rounded-[1.25rem] font-bold">
                  Explore Work <MoveRight className="ml-2 w-4 h-4" />
                </a>
                <a href="#contact" className="inline-flex items-center justify-center px-6 sm:px-7 py-4 bg-white/75 dark:bg-slate-900/60 border border-black/5 dark:border-white/10 font-black uppercase tracking-[0.22em] text-[10px] hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-950 hover:-translate-y-1 transition-all duration-300 rounded-[1.25rem] font-bold text-slate-905 dark:text-white">
                  Contact
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10"
              >
                {[
                  { value: '5+', label: 'Marketing roles and internships' },
                  { value: '2', label: 'Featured case studies' },
                  { value: '100%', label: 'Story-first creative mindset' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-[1.5rem] border border-black/5 dark:border-white/5 bg-white/70 dark:bg-slate-900/50 backdrop-blur-md p-4 shadow-sm hover:scale-102 transition-transform duration-350">
                    <div className="text-2xl font-display font-black text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-[0.28em] font-black text-slate-500 dark:text-slate-400 mt-2 leading-5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-4 flex justify-center lg:justify-end order-1 lg:order-2"
            >
              <div className="relative w-full max-w-[18rem] sm:max-w-sm group">
                <span className="absolute top-3 right-3 text-4xl text-black/20 dark:text-white/20 select-none font-display">✦</span>
                <div className="absolute -inset-4 border border-cobalt/10 dark:border-indigo-500/10 group-hover:inset-0 transition-all duration-700 rounded-[2rem]" />
                <div className="aspect-[3/4] overflow-hidden relative shadow-2xl rounded-[2rem] border border-white/40 dark:border-white/10 bg-slate-200 dark:bg-slate-900">
                  <img src={profileImage} alt="Natasha Pandey portrait" className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-[1.25rem] bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 border border-white/40 dark:border-white/5 shadow-lg">
                    <p className="text-[10px] uppercase tracking-[0.35em] font-black text-cobalt dark:text-indigo-400">Available for</p>
                    <p className="mt-2 text-sm font-display font-black text-slate-900 dark:text-white">Brand strategy, content systems, and campaign storytelling.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-18 sm:py-24 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Introduction" title="About Me" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-black/5 dark:border-white/10 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden rounded-[2rem]"
            >
              <span className="font-script text-5xl text-cobalt dark:text-indigo-400 absolute top-[-26px] left-8 select-none">About</span>
              <div className="w-12 h-12 bg-cobalt dark:bg-indigo-650 text-white flex items-center justify-center mb-6 shadow-lg shadow-cobalt/20 dark:shadow-indigo-500/25 rounded-2xl">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-slate-900 dark:text-white mb-4 tracking-tight">The Marketer Behind the Strategies</h3>
              <p className="text-slate-650 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl">I’m a marketing professional with an MBA who leads bold, data-driven campaigns. I craft strategies that connect audiences and drive growth across digital channels.</p>
              <p className="text-slate-650 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">Outside of core marketing, I’ve built leadership and organizational experience through roles in finance coordination, outreach, and event execution across student communities.</p>
              <p className="text-slate-900 dark:text-white text-sm sm:text-lg leading-relaxed font-bold max-w-2xl">Think big. Think creative. Think impact — that’s my approach.</p>
            </motion.div>

            <div id="strengths" className="lg:col-span-5 grid gap-4 sm:gap-6">
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`backdrop-blur-md border p-6 shadow-2xl transition-all duration-300 rounded-[1.75rem] ${
                    strength.accent
                      ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                      : 'bg-white/70 dark:bg-slate-900/60 border-black/5 dark:border-white/10 text-slate-900 dark:text-white'
                  }`}
                >
                  <p className={`text-[10px] uppercase tracking-[0.35em] font-black mb-3 ${strength.accent ? 'text-white/70 dark:text-black/70' : 'text-cobalt dark:text-indigo-400'}`}>{strength.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {strength.items.map((item) => (
                      <span key={item} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors duration-350 ${strength.accent ? 'bg-white/10 dark:bg-black/10 border-white/20 dark:border-black/20 text-white dark:text-black hover:bg-white/25 dark:hover:bg-black/25' : 'bg-paper dark:bg-slate-800 border-black/5 dark:border-white/5 text-slate-750 dark:text-slate-300 hover:border-cobalt/20 dark:hover:border-indigo-400/20'}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-18 sm:py-24 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Work" title="Where I've Worked" />
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-800 before:to-transparent">
            {experience.map((item, index) => (
              <TimelineItem
                key={`${item.company}-${item.role}`}
                item={item}
                index={index}
                active={activeExperience === index}
                onClick={() => setActiveExperience(index)}
                onOpenProject={(project) => {
                  setSelectedProject(project);
                  setProjectSlide(0);
                  setProjectModal(true);
                }}
              />
            ))}
          </div>
        </section>

        <section id="projects" className="py-18 sm:py-24 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Portfolio" title="Creative Projects" />
          <div className="space-y-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                reverse={index % 2 === 1}
                onOpen={(p) => {
                  setSelectedProject(p || project);
                  setProjectSlide(0);
                  setProjectModal(true);
                }}
              />
            ))}
          </div>
        </section>

        <section className="py-10 bg-black dark:bg-slate-950 overflow-hidden border-y border-white/5 dark:border-white/10">
          <div className="flex animate-marquee whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="flex items-center gap-10 px-10 text-white/70 dark:text-white/80 font-display uppercase tracking-widest text-xl">
                <span>Shopify Conversions</span>
                <Star className="w-3 h-3 text-cobalt dark:text-indigo-400 fill-cobalt dark:fill-indigo-400" />
                <span>UGC Video Planning</span>
                <Star className="w-3 h-3 text-cobalt dark:text-indigo-400 fill-cobalt dark:fill-indigo-400" />
                <span>Sales Lead Generation</span>
              </div>
            ))}
          </div>
        </section>

        <section className="py-18 sm:py-24 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Gallery" title="Instagram Grid" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryData.map((image, idx) => (
              <motion.button
                key={image.src}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setLightbox(image)}
                className="group relative aspect-square overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl bg-white dark:bg-slate-900 rounded-[1.75rem]"
              >
                <img src={image.src} alt={image.alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="py-18 sm:py-24 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Motion" title="Before / After" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="font-display text-4xl md:text-5xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">Campaign Curation Precision.</h3>
              <p className="text-slate-600 dark:text-slate-350 leading-relaxed mb-6">High-contrast imagery, careful cropping, and controlled color use create a scroll-stopping luxury feel.</p>
              <div className="space-y-4">
                {['Data-Led Styling', 'Conversion Aesthetics', 'Color Palette Discipline'].map((item, idx) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-cobalt/10 dark:bg-indigo-400/10 flex items-center justify-center text-cobalt dark:text-indigo-400">
                      <Sparkles className="w-3 h-3 fill-current" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-video overflow-hidden shadow-2xl border border-black/5 dark:border-white/10 cursor-ew-resize select-none group rounded-[1.75rem]"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setBeforeAfter(Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100)));
              }}
              onTouchMove={(e) => {
                if (e.touches && e.touches[0]) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setBeforeAfter(Math.min(100, Math.max(0, ((e.touches[0].clientX - rect.left) / rect.width) * 100)));
                }
              }}
            >
              <img src={projects[0].image} alt="After" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${beforeAfter}%` }}>
                <img src={projects[1].image} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale" />
              </div>
              <div className="absolute inset-y-0 w-1 bg-white" style={{ left: `${beforeAfter}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-black/10 dark:border-white/20 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                  <ChevronLeft className="w-3.5 h-3.5 text-cobalt dark:text-indigo-400 absolute left-1" />
                  <ChevronRight className="w-3.5 h-3.5 text-cobalt dark:text-indigo-400 absolute right-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="py-20 sm:py-32 px-4 sm:px-8 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl rounded-[2rem] border border-black/5 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl shadow-2xl p-8 sm:p-10 md:p-12 text-slate-900 dark:text-white"
          >
            <div className="w-20 h-20 bg-black dark:bg-slate-900 border border-white/5 flex items-center justify-center shadow-2xl shadow-cobalt/20 dark:shadow-indigo-500/10 mb-8 rounded-2xl">
              <Mail className="w-10 h-10 text-cobalt dark:text-indigo-400" />
            </div>
            
            <p className="uppercase tracking-widest text-sm font-black text-cobalt dark:text-indigo-400 mb-4">What's Next?</p>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-slate-900 dark:text-white mb-6 tracking-tight">Let's Connect.</h2>
            
            <p className="text-slate-650 dark:text-slate-350 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">I’m open to marketing roles, freelance projects, and brand collaborations where strategy and creative execution need to work together.</p>
            
            <div className="space-y-4">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-black/30 dark:text-white/30 mb-1">Email Inbox</p>
                <a
                  href="mailto:natashapandey2611@gmail.com"
                  className="inline-flex items-center justify-center w-14 h-14 bg-white dark:bg-slate-900 text-cobalt dark:text-indigo-400 border border-black/5 dark:border-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all rounded-full"
                  aria-label="Email Natasha Pandey"
                  title="Email Natasha Pandey"
                >
                  <Mail className="w-7 h-7" />
                </a>
              </div>
              
              <div className="flex gap-6 pt-2">
                <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-widest text-black/45 hover:text-cobalt dark:text-white/45 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-8 px-4 text-center bg-white/50 dark:bg-slate-950/50 backdrop-blur-md border-t border-slate-200/50 dark:border-white/5">
        <div className="flex justify-center gap-6 mb-6 md:hidden">
          <a href="mailto:natashapandey2611@gmail.com" className="text-slate-500 dark:text-slate-400 hover:text-cobalt dark:hover:text-indigo-400 bg-white dark:bg-slate-900 p-3 border border-black/5 dark:border-white/5 rounded-full shadow-sm">
            <Mail className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-cobalt dark:hover:text-indigo-400 bg-white dark:bg-slate-900 p-3 border border-black/5 dark:border-white/5 rounded-full shadow-sm">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm flex items-center justify-center gap-1">
          Designed & Built with <span className="text-cobalt dark:text-indigo-450">♥</span> by Natasha Pandey
        </p>
      </footer>

<<<<<<< HEAD
      <Modal open={projectModal} title="Campaign Presentation" onClose={() => setProjectModal(false)} maxWidth="max-w-3xl">
        <div className="flex items-start justify-between gap-4 mb-8 border-b border-black/5 dark:border-white/5 pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] font-black text-cobalt dark:text-indigo-400 mb-2">Nykaa Pitch Deck</p>
            <h3 className="font-display text-3xl md:text-4xl font-black text-slate-900 dark:text-white">{projectSlides[projectSlide].title}</h3>
          </div>
          <div className="text-right text-xs font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Slide {projectSlide + 1} of {projectSlides.length}</div>
        </div>
        
        <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-base md:text-lg mb-6">{projectSlides[projectSlide].body}</p>
        
        <div className="p-4 bg-cobalt/5 dark:bg-indigo-500/5 border-l-4 border-cobalt dark:border-indigo-400">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-cobalt dark:text-indigo-400">Metric Accent: {projectSlides[projectSlide].metric}</p>
        </div>
        
        <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
          <div className="flex gap-2">
            {projectSlides.map((_, idx) => (
              <button key={idx} onClick={() => setProjectSlide(idx)} className={`h-2.5 rounded-full transition-all ${projectSlide === idx ? 'w-8 bg-cobalt dark:bg-indigo-400' : 'w-2.5 bg-black/10 dark:bg-white/10'}`} />
            ))}
          </div>
          <div className="flex gap-3">
            <button disabled={projectSlide === 0} onClick={() => setProjectSlide((prev) => prev - 1)} className="p-3 border border-black/10 dark:border-white/10 disabled:opacity-30 text-slate-700 dark:text-slate-350">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button disabled={projectSlide === projectSlides.length - 1} onClick={() => setProjectSlide((prev) => prev + 1)} className="p-3 border border-black/10 dark:border-white/10 disabled:opacity-30 text-slate-700 dark:text-slate-350">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
=======
      <Modal open={projectModal} title={selectedProject ? selectedProject.title : 'Campaign Presentation'} onClose={() => { setProjectModal(false); setSelectedProject(null); }} maxWidth="max-w-3xl">
        {selectedProject ? (
          <div>
            <div className="flex items-start justify-between gap-4 mb-6 border-b border-black/5 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] font-black text-cobalt mb-2">{selectedProject.category}</p>
                <h3 className="font-display text-3xl md:text-4xl font-black">{selectedProject.title}</h3>
                <p className="text-slate-600 mt-2">{selectedProject.description}</p>
              </div>
              <div className="text-right text-xs font-black uppercase tracking-[0.3em] text-slate-400">{selectedProject.images ? `Image ${projectSlide + 1} of ${selectedProject.images.length}` : ''}</div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-lg">
                <img src={(selectedProject.images && selectedProject.images[projectSlide]) || selectedProject.image} alt={selectedProject.title} className="w-full h-[50vh] object-cover" />
              </div>
              {selectedProject.images && selectedProject.images.length > 1 ? (
                <>
                  <button onClick={() => setProjectSlide((s) => Math.max(0, s - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => setProjectSlide((s) => Math.min(selectedProject.images.length - 1, s + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">{(selectedProject.tags || []).map((t) => (
                <span key={t} className="px-3 py-1 bg-paper text-slate-700 rounded-none text-xs font-black border border-black/5">{t}</span>
              ))}</div>
              <div className="flex gap-3">
                {selectedProject.href ? (
                  <a href={selectedProject.href} target="_blank" rel="noreferrer" className="px-4 py-2 bg-cobalt text-white font-bold rounded">{selectedProject.cta || 'View'}</a>
                ) : null}
                {selectedProject.secondaryHref ? (
                  <a href={selectedProject.secondaryHref} target="_blank" rel="noreferrer" className="px-4 py-2 border border-black/5 font-bold rounded">External</a>
                ) : null}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4 mb-8 border-b border-black/5 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] font-black text-cobalt mb-2">Nykaa Pitch Deck</p>
                <h3 className="font-display text-3xl md:text-4xl font-black">{projectSlides[projectSlide].title}</h3>
              </div>
              <div className="text-right text-xs font-black uppercase tracking-[0.3em] text-slate-400">Slide {projectSlide + 1} of {projectSlides.length}</div>
            </div>
            <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-6">{projectSlides[projectSlide].body}</p>
            <div className="p-4 bg-cobalt/5 border-l-4 border-cobalt">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-cobalt">Metric Accent: {projectSlides[projectSlide].metric}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between">
              <div className="flex gap-2">
                {projectSlides.map((_, idx) => (
                  <button key={idx} onClick={() => setProjectSlide(idx)} className={`h-2.5 rounded-full transition-all ${projectSlide === idx ? 'w-8 bg-cobalt' : 'w-2.5 bg-black/10'}`} />
                ))}
              </div>
              <div className="flex gap-3">
                <button disabled={projectSlide === 0} onClick={() => setProjectSlide((prev) => prev - 1)} className="p-3 border border-black/10 disabled:opacity-30">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button disabled={projectSlide === projectSlides.length - 1} onClick={() => setProjectSlide((prev) => prev + 1)} className="p-3 border border-black/10 disabled:opacity-30">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
>>>>>>> a86842c (feat: nest Orvana under Freelance; add nested projects, modal carousel, and UI polish)
      </Modal>

      <Modal open={Boolean(lightbox)} title={lightbox?.alt || ''} onClose={() => setLightbox(null)} maxWidth="max-w-4xl">
        {lightbox ? (
          <div className="flex items-center justify-center bg-slate-950 p-2">
            <img src={lightbox.src} alt={lightbox.alt} className="w-full max-h-[75vh] object-contain" />
          </div>
        ) : null}
      </Modal>

      <Modal open={resumeOpen} title="Resume" onClose={() => setResumeOpen(false)} maxWidth="max-w-5xl">
        <iframe src={resumePreviewUrl} className="w-full h-[70vh] border-0 bg-paper dark:bg-slate-950" title="Resume preview" />
      </Modal>
    </div>
  );
}
