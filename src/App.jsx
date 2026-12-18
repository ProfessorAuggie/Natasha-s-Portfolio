import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Asterisk,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  Eye,
  Heart,
  Linkedin,
  Mail,
  Menu,
  Send,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import TimelineItem from './components/TimelineItem';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import StrengthGrid from './components/StrengthGrid';
import { profileImage, doodleImage, nykaaPitchDeckUrl, experience, projects, rotatingTaglines, strengths } from './data';

const projectSlides = [
  {
    title: 'The Core Thesis',
    body: 'An inclusive strategy that positions beauty as a choice, supported by Gen Z research and a flexible content roadmap.',
    metric: 'Targeting 18-24 Demographics',
  },
  {
    title: 'Audience Deep Dive',
    body: 'A launch framework built around interactive polls and raw creator storytelling that feels native to the feed.',
    metric: 'Social sentiment research',
  },
  {
    title: 'Rollout & Metrics',
    body: 'A 90-day plan pairing Reels, TikTok, retail activations, and measurable content KPIs for momentum.',
    metric: 'Proposed reach target: 4.5M impressions',
  },
];

const resumePreviewUrl = 'https://drive.google.com/file/d/1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9/preview';
const resumeDownloadUrl = 'https://drive.google.com/uc?export=download&id=1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [activeExperience, setActiveExperience] = useState(0);
  const [projectModal, setProjectModal] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState('superpowers');
  const [profileLocked, setProfileLocked] = useState(false);
  const [profileHovered, setProfileHovered] = useState(false);
  const [hoverDisabled, setHoverDisabled] = useState(false);
  const showRealProfile = profileLocked || (profileHovered && !hoverDisabled);

  const handleProfileClick = () => {
    if (profileLocked) {
      setProfileLocked(false);
      setHoverDisabled(true);
    } else {
      setProfileLocked(true);
      setHoverDisabled(false);
    }
  };

  const handleProfileMouseEnter = () => {
    setProfileHovered(true);
  };

  const handleProfileMouseLeave = () => {
    setProfileHovered(false);
    setHoverDisabled(false);
  };

  const heroVisualRef = useRef(null);

  const openResumeModal = (tabName = 'superpowers') => {
    setResumeTab(tabName);
    setResumeOpen(true);
  };

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
    document.documentElement.classList.toggle('dark', preferred === 'dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const taglineTimer = setInterval(() => setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length), 3200);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(taglineTimer);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (prefersReducedMotion || !isFinePointer || !heroVisualRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 25;
      const y = (e.clientY / window.innerHeight - 0.5) * 25;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (heroVisualRef.current) {
          heroVisualRef.current.style.transform = `translate(${x}px, ${y}px)`;
        }
      });
    };

    const handleClick = (e) => {
      if (prefersReducedMotion) return;
      if (
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.closest('input') ||
        e.target.closest('textarea') ||
        e.target.closest('select') ||
        e.target.closest('[role="button"]') ||
        e.target.closest('.interactive-element')
      ) {
        return;
      }

      const x = e.clientX;
      const y = e.clientY + window.scrollY;

      const emojis = ['💥', 'POW!', 'ZAP!', '✨', '🎬', '🚀', '🎯', '💸', '📈', '🛍️', '👾', '🔥'];
      const text = emojis[Math.floor(Math.random() * emojis.length)];

      const elem = document.createElement('div');
      elem.innerText = text;
      elem.style.position = 'absolute';
      elem.style.left = `${x}px`;
      elem.style.top = `${y}px`;
      elem.style.transform = 'translate(-50%, -50%)';
      elem.style.fontFamily = '"Fredoka One", cursive';
      elem.style.fontSize = Math.random() > 0.5 ? '24px' : '36px';
      elem.style.color = ['#FF3864', '#FFDE00', '#00C3FF', '#00E676', '#B388FF'][Math.floor(Math.random() * 5)];
      elem.style.textShadow = '2px 2px 0px black';
      elem.style.pointerEvents = 'none';
      elem.style.zIndex = '9999';
      elem.style.transition = 'all 0.6s cubic-bezier(0.215, 0.610, 0.355, 1)';

      document.body.appendChild(elem);

      requestAnimationFrame(() => {
        elem.style.transform = `translate(-50%, -100px) rotate(${Math.random() * 40 - 20}deg) scale(1.4)`;
        elem.style.opacity = '0';
      });

      setTimeout(() => {
        elem.remove();
      }, 600);
    };

    if (!prefersReducedMotion && isFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    document.addEventListener('click', handleClick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('theme', next);
  };

  const sections = [
    { label: 'Work', href: '#projects', hoverColor: 'hover:text-toon-pink' },
    { label: 'Impact', href: '#impact', hoverColor: 'hover:text-toon-pink' },
    { label: 'About', href: '#about', hoverColor: 'hover:text-toon-pink' },
    { label: 'Skills', href: '#strengths', hoverColor: 'hover:text-toon-blue' },
    { label: 'Experience', href: '#experience', hoverColor: 'hover:text-toon-purple' },
    { label: 'Contact', href: '#contact', hoverColor: 'hover:text-toon-orange' },
  ];



  return (
    <div className="min-h-screen text-toon-dark dark:text-white font-body relative overflow-x-hidden transition-colors duration-500">

      {/* Animated Background Decor */}
      <div className="absolute top-32 left-10 text-toon-pink float-1 animate-spin-slow pointer-events-none select-none" aria-hidden="true">
        <Asterisk className="w-12 h-12 stroke-[3]" />
      </div>
      <div className="absolute bottom-32 right-20 text-toon-blue float-2 opacity-80 pointer-events-none select-none" aria-hidden="true">
        <Cloud className="w-14 h-14 fill-current" />
      </div>
      <div className="absolute bottom-1/4 left-1/4 text-toon-orange float-1 pointer-events-none select-none" aria-hidden="true">
        <Zap className="w-12 h-12 fill-current" />
      </div>

      <nav className={`fixed w-full z-50 bg-toon-light dark:bg-toon-dark border-b-4 border-toon-dark dark:border-white py-3 transition-all duration-300 ${scrolled ? 'shadow-comic' : ''}`} id="navbar">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl md:text-3xl font-heading text-toon-dark dark:text-white tracking-wider flex items-center group">
            <span className="bg-toon-yellow border-comic rounded-full w-10 h-10 flex items-center justify-center mr-2 group-hover:animate-wobble text-toon-dark">N</span>
            <span className="hidden sm:inline">NATASHA PANDEY</span>
            <span className="sm:hidden">N. PANDEY</span>
          </a>

          <div className="hidden md:flex space-x-4 lg:space-x-6 xl:space-x-8 text-sm lg:text-base xl:text-lg font-extrabold items-center">
            {sections.map((item) => (
              <a key={item.label} href={item.href} className={`text-toon-dark dark:text-white ${item.hoverColor} hover:-translate-y-1 transition-transform whitespace-nowrap`}>
                {item.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="text-toon-dark dark:text-white hover:text-toon-pink dark:hover:text-toon-yellow hover:scale-110 transition-all duration-300 flex items-center justify-center p-2 rounded-full border-comic-2 bg-white dark:bg-toon-dark shadow-comic-hover shrink-0" aria-label="Toggle theme">
              <Sparkles className={`w-4 h-4 lg:w-5 lg:h-5 transition-colors ${theme === 'dark' ? 'text-toon-yellow fill-toon-yellow/20' : 'text-toon-dark'}`} />
            </button>
            <button onClick={() => openResumeModal('superpowers')} className="px-3 py-1.5 md:px-4 md:py-2 lg:px-6 rounded-xl border-comic bg-toon-pink text-white font-heading text-base md:text-lg lg:text-xl shadow-comic btn-comic whitespace-nowrap inline-flex items-center gap-1.5">
              HIRE ME! <Zap className="w-4 h-4 text-toon-yellow fill-toon-yellow" />
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button onClick={toggleTheme} aria-label="Toggle theme" className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover">
              <Sparkles className={`w-5 h-5 ${theme === 'dark' ? 'text-toon-yellow fill-toon-yellow/20' : 'text-toon-dark'}`} />
            </button>
            <button onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle navigation" aria-expanded={menuOpen} className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="md:hidden mx-4 mt-3 bg-white dark:bg-toon-dark border-comic shadow-comic rounded-2xl">
            <div className="p-4 flex flex-col gap-2 font-heading text-xl">
              {sections.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className={`px-4 py-3 border-b-2 border-toon-dark dark:border-white text-toon-dark dark:text-white ${item.hoverColor} last:border-b-0`}>
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openResumeModal('superpowers');
                }}
                className="w-full text-center mt-2 px-4 py-3 rounded-xl border-comic bg-toon-pink text-white font-heading text-lg shadow-comic btn-comic flex items-center justify-center gap-2"
              >
                HIRE ME! <Zap className="w-4 h-4 text-toon-yellow fill-toon-yellow" />
              </button>
            </div>
          </div>
        ) : null}
      </nav>

      <main id="top" className="pt-28">
        <section className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full z-10">

            <div className="space-y-8 relative">
              {/* Decorative ZigZag from Template */}
              <svg className="absolute -top-10 -left-10 w-20 h-20 text-toon-yellow animate-pulse" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="10,50 30,20 50,80 70,20 90,50" />
              </svg>

              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full border-comic bg-white dark:bg-toon-dark text-toon-dark dark:text-white font-extrabold shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] dark:shadow-[4px_4px_0px_0px_rgba(244,244,240,1)] transform -rotate-2 hover:rotate-0 transition-transform">
                  <span className="w-3 h-3 bg-toon-green rounded-full mr-2 animate-ping" />
                  BRAND · CONTENT · DIGITAL
                </div>
                <div className="text-4xl md:text-5xl font-heading text-toon-pink dark:text-toon-yellow tracking-wide uppercase drop-shadow-[2px_2px_0px_#1A1A1A]">
                  Natasha Pandey
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading text-toon-dark dark:text-white leading-tight relative">
                Not Your Average <br />
                <span className="inline-block bg-toon-yellow px-3 sm:px-4 border-comic transform -rotate-3 hover:rotate-2 transition-transform shadow-comic text-toon-dark mt-2">Marketer.</span>
              </h1>

              <p className="text-lg md:text-xl text-toon-dark dark:text-white font-extrabold max-w-xl leading-relaxed bg-white/80 dark:bg-toon-dark/80 p-4 rounded-2xl border-comic shadow-comic">
                I bring brands to life through content strategy, market research, digital campaigns and creative direction — from B2B technology to fashion and consumer brands.
              </p>

              {/* Tagline Rotation Display */}
              <div className="inline-block bg-toon-purple text-white px-5 py-2.5 rounded-2xl border-comic shadow-comic font-heading text-base md:text-lg transform rotate-1">
                {rotatingTaglines[taglineIndex]} ✨
              </div>

              {/* Mobile Profile Image */}
              <div className="block lg:hidden my-6">
                <div
                  className="relative z-20 w-full max-w-[280px] sm:max-w-[320px] aspect-square bg-white dark:bg-toon-dark border-comic rounded-3xl shadow-comic-lg flex items-center justify-center overflow-hidden mx-auto cursor-pointer transform rotate-2 hover:rotate-0 transition-transform duration-500 select-none"
                  onMouseEnter={handleProfileMouseEnter}
                  onMouseLeave={handleProfileMouseLeave}
                  onClick={handleProfileClick}
                >
                  <img
                    src={doodleImage}
                    alt="Natasha Pandey doodle sketch"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${showRealProfile ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
                  />
                  <img
                    src={profileImage}
                    alt="Natasha Pandey portrait"
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${showRealProfile ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}`}
                  />
                </div>
                {/* Quirky line for mobile */}
                <div className="mt-4 text-center max-w-[280px] sm:max-w-[320px] mx-auto transition-all duration-300">
                  <p className="font-heading text-xs sm:text-sm text-toon-pink dark:text-toon-yellow bg-white dark:bg-toon-dark px-3 py-1.5 border-comic shadow-comic rounded-xl animate-wobble">
                    {showRealProfile
                      ? "Tada! The real me. Tap again to doodle sketch! 🤫"
                      : "Warning: Tap or hover to reveal the human behind the doodle! 🎨"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-4 font-heading text-xl">
                <button onClick={() => openResumeModal('resume')} className="bg-toon-blue text-white px-8 py-4 rounded-2xl border-comic shadow-comic btn-comic flex items-center gap-2">
                  VIEW RESUME <Eye className="w-5 h-5" />
                </button>
                <a href={resumeDownloadUrl} target="_blank" rel="noreferrer" className="bg-white dark:bg-toon-dark text-toon-dark dark:text-white px-8 py-4 rounded-2xl border-comic shadow-comic btn-comic flex items-center gap-2">
                  DOWNLOAD <Download className="w-5 h-5 text-toon-yellow" />
                </a>
              </div>

            </div>

            {/* Dynamic Floating Hero Visual (Matches Magnet layout) */}
            <div className="hidden lg:flex items-center justify-center w-full overflow-visible">
              <div className="origin-center scale-[0.8] xl:scale-100 transition-transform duration-300">
                <div ref={heroVisualRef} className="relative w-[500px] h-[600px] flex flex-col justify-center items-center mx-auto transition-transform duration-300 ease-out">

                  {/* Central Portrait Panel */}
                  <div
                    className="relative z-20 w-80 h-80 bg-white dark:bg-toon-dark border-comic rounded-3xl shadow-comic-lg flex items-center justify-center overflow-hidden cursor-pointer transform rotate-2 hover:rotate-0 transition-all duration-500 select-none"
                    onMouseEnter={handleProfileMouseEnter}
                    onMouseLeave={handleProfileMouseLeave}
                    onClick={handleProfileClick}
                  >
                    <img
                      src={doodleImage}
                      alt="Natasha Pandey doodle sketch"
                      fetchPriority="high"
                      decoding="async"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${showRealProfile ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
                    />
                    <img
                      src={profileImage}
                      alt="Natasha Pandey portrait"
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${showRealProfile ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}`}
                    />
                  </div>

                  {/* Quirky line for desktop */}
                  <div className="mt-6 text-center max-w-xs transition-all duration-300 transform -rotate-1 z-30">
                    <p className="font-heading text-sm sm:text-base text-toon-pink dark:text-toon-yellow bg-white dark:bg-toon-dark px-4 py-2 border-comic shadow-comic rounded-2xl animate-wobble">
                      {showRealProfile
                        ? "Tada! The actual human behind all these doodles. Click again to sketch! 🤫"
                        : "Wait, who let me doodle on my own portfolio? Hover or click to see the real me! 🎨"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="impact" className="max-w-7xl mx-auto px-6 py-16" aria-labelledby="impact-heading">
          <p className="uppercase tracking-widest text-sm font-bold text-toon-pink">Selected reported results</p>
          <h2 id="impact-heading" className="font-heading text-5xl md:text-7xl mb-8">The Receipts.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { value: '216K', label: 'Reddit discussion views', brand: 'Grafiti' },
              { value: '415+', label: 'Comments on a discussion', brand: 'Grafiti' },
              { value: '200 → 1,000+', label: 'LinkedIn followers, approximately', brand: 'Ziply AI' },
            ].map(({ value, label, brand }) => (
              <article key={label} className="border-2 border-toon-dark dark:border-white rounded-xl p-6 bg-white dark:bg-toon-dark">
                <p className="text-sm font-bold uppercase tracking-wider">{brand}</p>
                <p className="font-heading text-4xl md:text-5xl text-toon-pink my-3">{value}</p>
                <p>{label}</p>
              </article>
            ))}
          </div>
          <p className="text-sm mt-4">Figures reported in portfolio experience records.</p>
        </section>

        <section id="projects" className="py-24 bg-toon-purple/10 border-y-4 border-toon-dark dark:border-white relative my-16 shadow-[inset_0_4px_0_rgba(0,0,0,0.05)]">
          <div className="max-w-7xl mx-auto px-6">
            {/* Custom Header Layout */}
            <div className="mb-16">
              <h2 className="text-xl font-extrabold text-toon-purple uppercase tracking-widest mb-2 border-b-4 border-toon-purple inline-block pb-1">
                Selected Projects
              </h2>
              <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading text-toon-dark dark:text-white mt-4">
                The Work <span className="bg-white border-comic px-4 shadow-comic transform rotate-2 inline-block text-toon-dark">Drop</span>
              </h3>
            </div>

            <div className="space-y-16">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  reverse={index % 2 === 1}
                  onOpen={() => setProjectModal(true)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform rotate-2 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">Behind the Madness</h2>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-toon-dark dark:text-white font-heading">
              The Marketer Behind the <span className="text-toon-blue inline-block animate-wobble">Strategies</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 bg-white dark:bg-toon-dark p-6 sm:p-8 lg:p-10 border-comic shadow-comic rounded-3xl relative overflow-hidden transform -rotate-1"
            >
              <div className="w-16 h-16 bg-toon-pink border-comic rounded-2xl flex items-center justify-center mb-6 shadow-comic">
                <Users className="w-8 h-8 text-white" />
              </div>
              <p className="text-toon-pink dark:text-toon-yellow font-heading text-2xl mb-5">
                I make B2B brands sound less like B2B brands. That's kind of my thing.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-base sm:text-lg leading-relaxed mb-4">
                I've worked across B2B tech, AI, and fashion, turning complicated ideas, products, and business offerings into stories people actually want to stop and read.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-base sm:text-lg leading-relaxed mb-4">
                My world includes social media marketing, content that doesn't sound like a sales pitch, founder-led LinkedIn presence, newsletters, website blogs, Reddit community engagement, pitch decks, eBooks, infographics, and pretty much anything that needs a good story and a good visual.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-base sm:text-lg leading-relaxed mb-4">
                I'm also exploring the intersection of content and AI visibility, creating strategies that help brands show up where people are searching for answers, including ChatGPT and other AI-powered platforms.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-base sm:text-lg leading-relaxed mb-4">
                I've also worked on automated demand generation, Smartlead campaigns, and n8n workflows to make outreach and marketing processes smarter and more efficient.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-base sm:text-lg leading-relaxed">
                Basically, I like good ideas, clever storytelling, creative experiments, and making technology easier to understand. If it involves content, creativity, or figuring out how to make a brand more visible, I'm probably interested.
              </p>
            </motion.div>

            {/* Toolkit Goals Panel Block */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 grid gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-toon-pink p-6 rounded-3xl border-comic shadow-comic transform -rotate-1 text-white flex flex-col justify-between"
              >
                <div>
                  <div className="font-heading text-2xl mb-3 text-white">The Toolkit Goal 🎯</div>
                  <p className="font-bold text-base leading-relaxed">
                    From Canva aesthetics to CapCut cuts, I package complex ideas into punchy, scroll-stopping content that drives real brand growth.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Powers Section */}
        <section id="strengths" className="py-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
          {/* Background Decor from template */}
          <div className="absolute top-10 right-10 w-24 h-24 bg-toon-yellow/20 dark:bg-toon-yellow/5 rounded-full mix-blend-multiply opacity-50 animate-ping pointer-events-none select-none"></div>

          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform -rotate-1 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">My Arsenal</h2>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-toon-dark dark:text-white font-heading">
              Marketing <span className="text-toon-pink inline-block animate-bounce-slow">Superpowers</span>
            </h3>
          </div>

          <StrengthGrid items={strengths} />
        </section>

        {/* Experience Timeline Section */}
        <section id="experience" className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform rotate-1 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">The Origin Story</h2>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-toon-dark dark:text-white font-heading">
              Where I've <span className="text-toon-purple inline-block animate-bounce-slow">Worked</span>
            </h3>
          </div>

          <div className="relative space-y-12 before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-toon-dark dark:before:bg-white">
            {experience.map((item, index) => (
              <TimelineItem key={`${item.company}-${item.role}`} item={item} index={index} active={activeExperience === index} onClick={() => setActiveExperience(index)} />
            ))}
          </div>
        </section>

        {/* Wins / Projects Section */}






        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 relative overflow-hidden bg-toon-dark border-y-4 border-toon-dark dark:border-white my-10 rounded-[2.5rem] shadow-comic">
          {/* Floating background elements */}
          <Mail className="w-16 h-16 text-white/30 absolute top-20 left-20 float-1 transform -rotate-12 pointer-events-none" aria-hidden="true" />
          <Send className="w-16 h-16 text-white/30 absolute bottom-20 right-20 float-2 transform rotate-12 pointer-events-none" aria-hidden="true" />

          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading text-white mb-6 drop-shadow-[4px_4px_0px_#1A1A1A]">
              Let's Cook <span className="text-toon-yellow">Something.</span>
            </h2>
            <p className="text-xl md:text-2xl font-extrabold mb-10 max-w-2xl mx-auto bg-white/70 dark:bg-toon-dark/70 p-4 rounded-2xl border-comic text-toon-dark dark:text-white">
              Ready to collaborate? Reach out directly via email or LinkedIn to coordinate campaigns or chat brand growth!
            </p>

            <div className="max-w-md mx-auto text-left">
              {/* Inbox Card */}
              <div className="bg-white dark:bg-toon-dark p-8 rounded-3xl border-comic shadow-comic transform rotate-1 hover:rotate-0 transition-transform">
                <div className="w-16 h-16 bg-toon-yellow border-comic rounded-2xl flex items-center justify-center mb-6 shadow-comic">
                  <Mail className="w-8 h-8 text-toon-dark" />
                </div>
                <h3 className="text-2xl font-heading text-toon-dark dark:text-white mb-2">Direct Channel</h3>
                <p className="text-toon-dark dark:text-slate-200 font-bold mb-6">Drop a direct message to coordinate campaigns or chat brand growth.</p>
                <a
                  href="mailto:natashapandey2611@gmail.com"
                  className="inline-flex w-full items-center justify-center gap-2 bg-toon-pink text-white px-5 py-3 rounded-2xl border-comic shadow-comic btn-comic font-heading text-xl"
                >
                  EMAIL ME <Mail className="w-5 h-5" />
                </a>

                <div className="mt-8 pt-6 border-t-2 border-dashed border-toon-dark dark:border-white text-center">
                  <a
                    href="https://www.linkedin.com/in/natasha-pandey"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-toon-dark dark:text-white font-heading text-lg hover:text-toon-pink dark:hover:text-toon-yellow transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-toon-blue" /> LINKEDIN PROFILE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-toon-dark dark:bg-black border-t-4 border-toon-dark dark:border-white py-12 text-center relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white font-bold text-lg flex items-center gap-1.5">
            © 2026 Natasha Pandey. Built with <Heart className="w-5 h-5 text-toon-pink fill-toon-pink animate-pulse" aria-label="love" /> and lots of caffeine.
          </p>
          <div className="flex space-x-6">
            <a href="mailto:natashapandey2611@gmail.com" aria-label="Email Natasha" className="w-12 h-12 bg-white rounded-full border-comic flex items-center justify-center text-toon-dark hover:-translate-y-2 transition-transform shadow-comic">
              <Mail className="w-6 h-6 text-toon-pink" />
            </a>
            <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" aria-label="Natasha's LinkedIn" className="w-12 h-12 bg-white rounded-full border-comic flex items-center justify-center text-toon-dark hover:-translate-y-2 transition-transform shadow-comic">
              <Linkedin className="w-6 h-6 text-toon-blue" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Popups */}
      <Modal open={projectModal} title="Concept Campaign Presentation" onClose={() => setProjectModal(false)} maxWidth="max-w-3xl">
        <div className="flex items-start justify-between gap-4 mb-8 border-b-2 border-dashed border-toon-dark dark:border-white pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-heading text-toon-pink dark:text-toon-yellow mb-2">Nykaa Pitch Deck</p>
            <h3 className="font-heading text-2xl md:text-3xl text-toon-dark dark:text-white">{projectSlides[projectSlide].title}</h3>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-right text-sm font-extrabold text-slate-400 dark:text-slate-500 whitespace-nowrap">Slide {projectSlide + 1} of {projectSlides.length}</div>
            <a href={nykaaPitchDeckUrl} download="nykaa-pitch-deck.pptx" className="text-xs font-heading text-toon-pink dark:text-toon-yellow hover:underline flex items-center gap-1 mt-1">
              <Download className="w-3.5 h-3.5" /> Download PPTX
            </a>
          </div>
        </div>

        <p className="text-toon-dark dark:text-slate-200 font-bold text-lg mb-6 leading-relaxed">{projectSlides[projectSlide].body}</p>

        <div className="p-4 bg-toon-yellow/20 dark:bg-toon-purple/20 border-l-4 border-toon-yellow dark:border-toon-purple rounded-r-xl">
          <p className="text-sm font-extrabold text-toon-dark dark:text-white">Metric Accent: {projectSlides[projectSlide].metric}</p>
        </div>

        <div className="mt-8 pt-6 border-t-2 border-dashed border-toon-dark dark:border-white flex items-center justify-between">
          <div className="flex gap-2">
            {projectSlides.map((_, idx) => (
              <button key={idx} onClick={() => setProjectSlide(idx)} className={`h-3 rounded-full border border-toon-dark dark:border-white transition-all ${projectSlide === idx ? 'w-8 bg-toon-pink' : 'w-3 bg-white dark:bg-slate-700'}`} />
            ))}
          </div>
          <div className="flex gap-3">
            <button disabled={projectSlide === 0} onClick={() => setProjectSlide((prev) => prev - 1)} className="p-2 border-2 border-toon-dark dark:border-white rounded-xl bg-white dark:bg-slate-800 disabled:opacity-30 text-toon-dark dark:text-white shadow-comic-hover">
              <ChevronLeft className="w-5 h-5 stroke-[3]" />
            </button>
            <button disabled={projectSlide === projectSlides.length - 1} onClick={() => setProjectSlide((prev) => prev + 1)} className="p-2 border-2 border-toon-dark dark:border-white rounded-xl bg-white dark:bg-slate-800 disabled:opacity-30 text-toon-dark dark:text-white shadow-comic-hover">
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>
      </Modal>

      <Modal open={resumeOpen} title="Work with Natasha Pandey" onClose={() => setResumeOpen(false)} maxWidth="max-w-5xl">
        {/* Tab Switcher */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 border-b-4 border-toon-dark dark:border-white pb-4 mb-6">
          <button
            onClick={() => setResumeTab('superpowers')}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${resumeTab === 'superpowers'
                ? 'bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5'
                : 'bg-white dark:bg-toon-dark text-toon-dark dark:text-white'
              }`}
          >
            My Arsenal ⚡
          </button>
          <button
            onClick={() => setResumeTab('resume')}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${resumeTab === 'resume'
                ? 'bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5'
                : 'bg-white dark:bg-toon-dark text-toon-dark dark:text-white'
              }`}
          >
            Resume PDF 📄
          </button>
        </div>

        {resumeTab === 'superpowers' ? (
          <div className="space-y-6">
            <p className="text-xl text-toon-dark dark:text-white font-extrabold text-center mb-6">
              Here is a snapshot of my marketing arsenal! Feel free to switch to the Resume tab to download my full PDF.
            </p>
            <StrengthGrid items={strengths} compact />
            <div className="text-center pt-6">
              <button
                onClick={() => setResumeTab('resume')}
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
            <iframe src={resumePreviewUrl} className="w-full h-[60vh] border-comic rounded-2xl bg-paper dark:bg-slate-950" title="Resume preview" />
          </div>
        )}
      </Modal>

    </div>
  );
}
