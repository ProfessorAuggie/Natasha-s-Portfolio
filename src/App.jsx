import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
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
  const [resumeOpen, setResumeOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState('superpowers');

  const heroVisualRef = React.useRef(null);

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
    window.addEventListener('scroll', onScroll);
    const taglineTimer = setInterval(() => setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length), 3200);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(taglineTimer);
    };
  }, []);

  useEffect(() => {
    // 3D Parallax effect for desktop
    const handleMouseMove = (e) => {
      if (heroVisualRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 25;
        const y = (e.clientY / window.innerHeight - 0.5) * 25;
        heroVisualRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    // Click emoji burst effect
    const handleClick = (e) => {
      // Don't trigger on interactive elements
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

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);

    return () => {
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
    { label: 'About', href: '#about', hoverColor: 'hover:text-toon-pink' },
    { label: 'Superpowers', href: '#strengths', hoverColor: 'hover:text-toon-blue' },
    { label: 'Experience', href: '#experience', hoverColor: 'hover:text-toon-purple' },
    { label: 'Wins', href: '#projects', hoverColor: 'hover:text-toon-green' },
    { label: 'Contact', href: '#contact', hoverColor: 'hover:text-toon-orange' },
  ];

  const galleryData = [
    { src: gallery[1], alt: 'Campaign moodboard' },
    { src: gallery[2], alt: 'Creative styling' },
    { src: gallery[3], alt: 'Luxury campaign frame' },
    { src: gallery[4], alt: 'Shopify detail shot' },
    { src: gallery[5], alt: 'Curation board' },
  ];

  return (
    <div className="min-h-screen text-toon-dark dark:text-white font-body relative overflow-x-hidden transition-colors duration-500">
      
      {/* Animated Background Decor from Template */}
      <div className="absolute top-32 left-10 text-5xl text-toon-pink float-1 animate-spin-slow pointer-events-none select-none">
        <i className="fas fa-asterisk"></i>
      </div>
      <div className="absolute bottom-32 right-20 text-6xl text-toon-blue float-2 opacity-80 pointer-events-none select-none">
        <i className="fas fa-cloud"></i>
      </div>
      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-toon-green border-comic rounded-full float-3 pointer-events-none select-none"></div>
      <div className="absolute bottom-1/4 left-1/4 text-5xl text-toon-orange float-1 pointer-events-none select-none">
        <i className="fas fa-bolt"></i>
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
            <button onClick={() => openResumeModal('superpowers')} className="px-3 py-1.5 md:px-4 md:py-2 lg:px-6 rounded-xl border-comic bg-toon-pink text-white font-heading text-base md:text-lg lg:text-xl shadow-comic btn-comic whitespace-nowrap">
              HIRE ME! <i className="fas fa-bolt ml-1 text-toon-yellow"></i>
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button onClick={toggleTheme} className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover">
              <Sparkles className={`w-5 h-5 ${theme === 'dark' ? 'text-toon-yellow fill-toon-yellow/20' : 'text-toon-dark'}`} />
            </button>
            <button onClick={() => setMenuOpen((prev) => !prev)} className="w-10 h-10 bg-white dark:bg-toon-dark border-comic rounded-xl flex items-center justify-center text-toon-dark dark:text-white shadow-comic-hover">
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
                HIRE ME! <i className="fas fa-bolt text-toon-yellow"></i>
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
                  MARKETING EXECUTIVE ON DUTY
                </div>
                <div className="text-4xl md:text-5xl font-heading text-toon-pink dark:text-toon-yellow tracking-wide uppercase drop-shadow-[2px_2px_0px_#1A1A1A]">
                  Natasha Pandey
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading text-toon-dark dark:text-white leading-tight relative">
                I Build Campaigns <br />
                That Go <span className="inline-block bg-toon-yellow px-3 sm:px-4 border-comic transform -rotate-3 hover:rotate-2 transition-transform shadow-comic text-toon-dark mt-2">BOOM! 💥</span>
              </h1>

              <p className="text-xl md:text-2xl text-toon-dark dark:text-white font-extrabold max-w-lg leading-relaxed bg-white/80 dark:bg-toon-dark/80 p-4 rounded-2xl border-comic shadow-comic">
                Hey, I’m Natasha, a creative marketing mind whose world revolves around ideas, scroll-stopping content, eye-catching creatives, and social planning. Constantly leveraging trends to boost brand visibility. 💸
              </p>

              {/* Tagline Rotation Display */}
              <div className="inline-block bg-toon-purple text-white px-5 py-2.5 rounded-2xl border-comic shadow-comic font-heading text-base md:text-lg transform rotate-1">
                {rotatingTaglines[taglineIndex]} ✨
              </div>

              <div className="flex flex-wrap gap-6 pt-4 font-heading text-xl">
                <button onClick={() => openResumeModal('resume')} className="bg-toon-blue text-white px-8 py-4 rounded-2xl border-comic shadow-comic btn-comic flex items-center">
                  VIEW RESUME <i className="fas fa-eye ml-2"></i>
                </button>
                <a href={resumeDownloadUrl} target="_blank" rel="noreferrer" className="bg-white dark:bg-toon-dark text-toon-dark dark:text-white px-8 py-4 rounded-2xl border-comic shadow-comic btn-comic flex items-center">
                  DOWNLOAD <i className="fas fa-download ml-2 text-toon-yellow"></i>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                {[
                  { value: '5+', label: 'MARKETING ROLES' },
                  { value: '2', label: 'CASE STUDIES' },
                  { value: '100%', label: 'STORY-FIRST FOCUS' },
                ].map((stat, idx) => {
                  const rotations = ['rotate-1', '-rotate-2', 'rotate-2'];
                  const bgColors = ['bg-toon-yellow', 'bg-toon-blue', 'bg-toon-green'];
                  return (
                    <div key={stat.label} className={`rounded-2xl border-comic ${bgColors[idx]} p-5 shadow-comic transform ${rotations[idx]} hover:rotate-0 transition-transform duration-300 text-toon-dark`}>
                      <div className="text-3xl font-heading">{stat.value}</div>
                      <div className="text-xs uppercase tracking-wider font-extrabold mt-2 leading-5">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Floating Hero Visual (Matches Magnet layout) */}
            <div className="hidden lg:flex items-center justify-center w-full overflow-visible">
              <div className="origin-center scale-[0.8] xl:scale-100 transition-transform duration-300">
                <div ref={heroVisualRef} className="relative w-[500px] h-[600px] flex justify-center items-center mx-auto transition-transform duration-300 ease-out">
                  
                  {/* Central Portrait Panel */}
                  <div className="relative z-20 w-48 h-48 bg-white dark:bg-toon-dark border-comic rounded-3xl shadow-comic-lg flex items-center justify-center overflow-hidden group transform rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img src={profileImage} alt="Natasha Pandey portrait" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                  </div>

                  {/* Floating Stats/Icons around Portrait */}
                  <div className="absolute top-20 left-10 bg-white border-comic rounded-xl p-4 shadow-comic float-1 flex flex-col items-center">
                    <i className="fas fa-arrow-trend-up text-3xl text-toon-green mb-2"></i>
                    <span className="font-heading text-2xl text-toon-dark">+300% ROI</span>
                  </div>

                  <div className="absolute bottom-32 left-0 bg-toon-yellow border-comic rounded-full w-24 h-24 shadow-comic float-2 flex items-center justify-center text-3xl text-toon-dark">
                    💰
                  </div>

                  <div className="absolute top-1/4 right-0 bg-white border-comic rounded-xl p-4 shadow-comic float-3 flex flex-col items-center transform rotate-6">
                    <i className="fas fa-users text-3xl text-toon-blue mb-2"></i>
                    <span className="font-heading text-xl text-toon-dark">1M+ Leads</span>
                  </div>
                  
                  <div className="absolute bottom-20 right-16 bg-toon-purple border-comic rounded-full w-20 h-20 shadow-comic float-1 flex items-center justify-center text-4xl text-white">
                    🚀
                  </div>
                  
                  {/* Connection lines (SVG) */}
                  <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" style={{ filter: 'drop-shadow(4px 4px 0px #1a1a1a)' }}>
                    <path d="M80,130 Q250,300 430,200" fill="none" stroke="#FFDE00" strokeWidth="8" strokeDasharray="10,10" className="animate-pulse" />
                    <path d="M396,480 Q300,300 48,424" fill="none" stroke="#00C3FF" strokeWidth="8" strokeDasharray="10,10" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Marquee Ticker */}
        <div className="w-full bg-toon-dark py-4 border-y-4 border-toon-dark dark:border-white overflow-hidden transform -rotate-1 relative z-20">
          <div className="flex animate-marquee whitespace-nowrap text-toon-yellow font-heading text-3xl tracking-widest">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center">
                <span className="mx-8 uppercase">DATA DRIVEN 📈</span>
                <span className="mx-8 text-white">•</span>
                <span className="mx-8 text-toon-pink uppercase">Shopify Conversions 🛍️</span>
                <span className="mx-8 text-white">•</span>
                <span className="mx-8 text-toon-green uppercase">UGC Content 🎬</span>
                <span className="mx-8 text-white">•</span>
                <span className="mx-8 text-toon-blue uppercase">Growth Hacking 🚀</span>
                <span className="mx-8 text-white">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* About Section */}
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform rotate-2 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">My Story</h2>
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
              <p className="text-toon-dark dark:text-slate-200 font-bold text-lg leading-relaxed mb-6">
                I’m a marketing professional with an MBA who leads bold, data-driven campaigns. I craft strategies that connect audiences and drive growth across digital channels.
              </p>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-lg leading-relaxed mb-6">
                Outside of core marketing, I’ve built leadership and organizational experience through roles in finance coordination, outreach, and event execution across student communities.
              </p>
              <p className="text-toon-pink dark:text-toon-yellow font-heading text-2xl">
                Think big. Think creative. Think impact — that’s my approach! 💥
              </p>
            </motion.div>

            {/* Philosophy & Toolkit Goals Panel Block */}
            <div className="lg:col-span-5 grid gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-toon-dark p-6 rounded-3xl border-comic shadow-comic transform rotate-1 flex flex-col justify-between"
              >
                <div>
                  <div className="font-heading text-2xl text-toon-pink dark:text-toon-yellow mb-3">My Philosophy 💡</div>
                  <p className="text-toon-dark dark:text-slate-200 font-bold text-base leading-relaxed">
                    "Marketing isn't about shouting louder. It's about telling a story so compelling that people can't look away."
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Power 1: Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-toon-yellow p-8 rounded-3xl border-comic card-comic relative shadow-comic transform rotate-1 text-toon-dark"
            >
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform rotate-12 text-toon-dark">
                <i className="fas fa-crosshairs text-2xl"></i>
              </div>
              <h4 className="text-3xl font-heading mb-4">{strengths[0].title}</h4>
              <div className="flex flex-wrap gap-2">
                {strengths[0].items.map((item) => (
                  <span key={item} className="bg-white px-3 py-1.5 border-2 border-toon-dark rounded-xl text-sm font-extrabold text-toon-dark shadow-comic-hover">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Power 2: Tools */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-toon-blue p-8 rounded-3xl border-comic card-comic relative shadow-comic transform -rotate-1 text-toon-dark"
            >
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform -rotate-12">
                <i className="fas fa-tools text-2xl"></i>
              </div>
              <h4 className="text-3xl font-heading mb-4">{strengths[1].title}</h4>
              <div className="flex flex-wrap gap-2">
                {strengths[1].items.map((item) => (
                  <span key={item} className="bg-white px-3 py-1.5 border-2 border-toon-dark rounded-xl text-sm font-extrabold text-toon-dark shadow-comic-hover">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Power 3: Creative Setup */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-toon-green p-8 rounded-3xl border-comic card-comic relative shadow-comic transform rotate-2 text-toon-dark"
            >
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform rotate-6">
                <i className="fas fa-magic text-2xl"></i>
              </div>
              <h4 className="text-3xl font-heading mb-4">{strengths[2].title}</h4>
              <div className="flex flex-wrap gap-2">
                {strengths[2].items.map((item) => (
                  <span key={item} className="bg-white px-3 py-1.5 border-2 border-toon-dark rounded-xl text-sm font-extrabold text-toon-dark shadow-comic-hover">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Timeline Section */}
        <section id="experience" className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform rotate-1 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">Career Timeline</h2>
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
        <section id="projects" className="py-24 bg-toon-purple/10 border-y-4 border-toon-dark dark:border-white relative my-16 shadow-[inset_0_4px_0_rgba(0,0,0,0.05)]">
          <div className="max-w-7xl mx-auto px-6">
            {/* Custom Header Layout */}
            <div className="mb-16">
              <h2 className="text-xl font-extrabold text-toon-purple uppercase tracking-widest mb-2 border-b-4 border-toon-purple inline-block pb-1">
                The Proof
              </h2>
              <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading text-toon-dark dark:text-white mt-4">
                Big <span className="bg-white border-comic px-4 shadow-comic transform rotate-2 inline-block text-toon-dark">Wins</span>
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

        {/* Before / After Slider Section */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform -rotate-2 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">Before / After</h2>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-toon-dark dark:text-white font-heading">
              Campaign Creative <span className="text-toon-orange inline-block animate-wobble">Polish</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white dark:bg-toon-dark border-comic p-6 sm:p-8 rounded-3xl shadow-comic transform rotate-1"
            >
              <h3 className="font-heading text-3xl md:text-4xl mb-6 text-toon-dark dark:text-white">Visual Refinements</h3>
              <p className="text-toon-dark dark:text-slate-200 font-bold text-lg mb-6 leading-relaxed">
                Careful visual curation, color balancing, and thumb-stopping edits make D2C creatives perform at their absolute peak.
              </p>
              <div className="space-y-4">
                {['Data-Led Styling 🎨', 'Conversion Aesthetics 📈', 'Brand Discipline 💎'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-toon-yellow border-2 border-toon-dark dark:border-white flex items-center justify-center text-toon-dark">
                      <Sparkles className="w-4 h-4 fill-current text-toon-dark" />
                    </div>
                    <span className="text-base font-extrabold text-toon-dark dark:text-white">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-video overflow-hidden border-comic shadow-comic cursor-ew-resize select-none group rounded-3xl touch-none"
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
              <img
                src={projects[1].image}
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover grayscale"
                style={{ clipPath: `polygon(0 0, ${beforeAfter}% 0, ${beforeAfter}% 100%, 0 100%)` }}
              />
              <div className="absolute inset-y-0 w-1.5 bg-toon-dark dark:bg-white" style={{ left: `${beforeAfter}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-toon-yellow border-comic flex items-center justify-center shadow-comic group-hover:scale-110 transition-all duration-300 cursor-pointer text-toon-dark">
                  <ChevronLeft className="w-5 h-5 absolute left-1 stroke-[3]" />
                  <ChevronRight className="w-5 h-5 absolute right-1 stroke-[3]" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gallery / Instagram Section */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          {/* Custom Header Layout */}
          <div className="text-center mb-20">
            <div className="inline-block bg-white dark:bg-toon-dark border-comic px-6 py-2 rounded-xl transform rotate-2 shadow-comic mb-6">
              <h2 className="text-xl font-extrabold text-toon-dark dark:text-toon-yellow uppercase tracking-widest">Gallery</h2>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-toon-dark dark:text-white font-heading">
              Visual <span className="text-toon-pink inline-block animate-bounce-slow">Curation</span> Grid
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {galleryData.map((image, idx) => {
              const rotations = ['rotate-1', '-rotate-2', 'rotate-2', '-rotate-1', 'rotate-3'];
              const rot = rotations[idx % rotations.length];
              return (
                <motion.button
                  key={image.src}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onClick={() => setLightbox(image)}
                  className={`group relative aspect-square overflow-hidden border-comic bg-white dark:bg-toon-dark shadow-comic card-comic rounded-3xl transform ${rot}`}
                >
                  <img src={image.src} alt={image.alt} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-toon-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-toon-yellow border-comic rounded-full p-4 text-toon-dark shadow-comic transform scale-75 group-hover:scale-100 transition-transform">
                      <Eye className="w-8 h-8 stroke-[3]" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 relative overflow-hidden bg-toon-orange border-y-4 border-toon-dark dark:border-white my-10 rounded-[2.5rem] shadow-comic">
          {/* Floating background elements */}
          <i className="fas fa-envelope text-6xl text-white/30 absolute top-20 left-20 float-1 transform -rotate-12 pointer-events-none"></i>
          <i className="fas fa-paper-plane text-7xl text-white/30 absolute bottom-20 right-20 float-2 transform rotate-12 pointer-events-none"></i>

          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading text-white mb-6 drop-shadow-[4px_4px_0px_#1A1A1A]">
              Let's Make <br /> <span className="text-toon-yellow">Waves!</span> 🌊
            </h2>
            <p className="text-xl md:text-2xl text-toon-dark font-extrabold mb-10 max-w-2xl mx-auto bg-white/70 dark:bg-toon-dark/70 p-4 rounded-2xl border-comic text-toon-dark dark:text-white">
              Ready to collaborate? Reach out directly via email or LinkedIn to coordinate campaigns, consult on UGC content, or chat brand growth!
            </p>
            
            <div className="max-w-md mx-auto text-left">
              {/* Inbox Card */}
              <div className="bg-white dark:bg-toon-dark p-8 rounded-3xl border-comic shadow-comic transform rotate-1 hover:rotate-0 transition-transform">
                <div className="w-16 h-16 bg-toon-yellow border-comic rounded-2xl flex items-center justify-center mb-6 shadow-comic">
                  <Mail className="w-8 h-8 text-toon-dark" />
                </div>
                <h3 className="text-2xl font-heading text-toon-dark dark:text-white mb-2">Direct Channel</h3>
                <p className="text-toon-dark dark:text-slate-200 font-bold mb-6">Drop a direct message to coordinate campaigns, consult on UGC content, or chat brand growth.</p>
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
          <p className="text-white font-bold text-lg">
            © 2026 Natasha Pandey. Built with <i className="fas fa-heart text-toon-pink animate-pulse"></i> and lots of caffeine.
          </p>
          <div className="flex space-x-6">
            <a href="mailto:natashapandey2611@gmail.com" className="w-12 h-12 bg-white rounded-full border-comic flex items-center justify-center text-toon-dark text-2xl hover:-translate-y-2 transition-transform shadow-comic">
              <i className="fas fa-envelope text-toon-pink"></i>
            </a>
            <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white rounded-full border-comic flex items-center justify-center text-toon-dark text-2xl hover:-translate-y-2 transition-transform shadow-comic">
              <i className="fab fa-linkedin-in text-toon-blue"></i>
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Popups */}
      <Modal open={projectModal} title="Campaign Presentation" onClose={() => setProjectModal(false)} maxWidth="max-w-3xl">
        <div className="flex items-start justify-between gap-4 mb-8 border-b-2 border-dashed border-toon-dark dark:border-white pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-heading text-toon-pink dark:text-toon-yellow mb-2">Nykaa Pitch Deck</p>
            <h3 className="font-heading text-2xl md:text-3xl text-toon-dark dark:text-white">{projectSlides[projectSlide].title}</h3>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-right text-sm font-extrabold text-slate-400 dark:text-slate-500 whitespace-nowrap">Slide {projectSlide + 1} of {projectSlides.length}</div>
            <a href="/assets/docs/nykaa-pitch-deck.pptx" download className="text-xs font-heading text-toon-pink dark:text-toon-yellow hover:underline flex items-center gap-1 mt-1">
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

      <Modal open={Boolean(lightbox)} title={lightbox?.alt || ''} onClose={() => setLightbox(null)} maxWidth="max-w-4xl">
        {lightbox ? (
          <div className="flex items-center justify-center bg-slate-950 p-2 border-comic rounded-2xl overflow-hidden">
            <img src={lightbox.src} alt={lightbox.alt} className="w-full max-h-[75vh] object-contain rounded-xl" />
          </div>
        ) : null}
      </Modal>

      <Modal open={resumeOpen} title="Work with Natasha Pandey" onClose={() => setResumeOpen(false)} maxWidth="max-w-5xl">
        {/* Tab Switcher */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 border-b-4 border-toon-dark dark:border-white pb-4 mb-6">
          <button
            onClick={() => setResumeTab('superpowers')}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${
              resumeTab === 'superpowers'
                ? 'bg-toon-yellow text-toon-dark shadow-comic translate-y-0.5'
                : 'bg-white dark:bg-toon-dark text-toon-dark dark:text-white'
            }`}
          >
            My Arsenal ⚡
          </button>
          <button
            onClick={() => setResumeTab('resume')}
            className={`flex-1 sm:flex-initial px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl border-comic font-heading text-sm sm:text-base md:text-lg transition-all shadow-comic-hover whitespace-nowrap ${
              resumeTab === 'resume'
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Power 1: Skills */}
              <div className="bg-toon-yellow p-6 rounded-3xl border-comic relative shadow-comic text-toon-dark transform rotate-1">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform rotate-12">
                  <i className="fas fa-crosshairs text-xl"></i>
                </div>
                <h4 className="text-2xl font-heading mb-3">{strengths[0].title}</h4>
                <div className="flex flex-wrap gap-2">
                  {strengths[0].items.map((item) => (
                    <span key={item} className="bg-white px-2.5 py-1 border-2 border-toon-dark rounded-xl text-xs font-black shadow-comic-hover">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Power 2: Tools */}
              <div className="bg-toon-blue p-6 rounded-3xl border-comic relative shadow-comic text-toon-dark transform -rotate-1">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform -rotate-12">
                  <i className="fas fa-tools text-xl"></i>
                </div>
                <h4 className="text-2xl font-heading mb-3">{strengths[1].title}</h4>
                <div className="flex flex-wrap gap-2">
                  {strengths[1].items.map((item) => (
                    <span key={item} className="bg-white px-2.5 py-1 border-2 border-toon-dark rounded-xl text-xs font-black shadow-comic-hover">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Power 3: Creative Setup */}
              <div className="bg-toon-green p-6 rounded-3xl border-comic relative shadow-comic text-toon-dark transform rotate-1">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform rotate-6">
                  <i className="fas fa-magic text-xl"></i>
                </div>
                <h4 className="text-2xl font-heading mb-3">{strengths[2].title}</h4>
                <div className="flex flex-wrap gap-2">
                  {strengths[2].items.map((item) => (
                    <span key={item} className="bg-white px-2.5 py-1 border-2 border-toon-dark rounded-xl text-xs font-black shadow-comic-hover">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-center pt-6">
              <button
                onClick={() => setResumeTab('resume')}
                className="bg-toon-pink text-white px-8 py-3.5 rounded-2xl border-comic shadow-comic btn-comic font-heading text-lg inline-flex items-center gap-2"
              >
                VIEW & DOWNLOAD RESUME <i className="fas fa-arrow-right"></i>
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
