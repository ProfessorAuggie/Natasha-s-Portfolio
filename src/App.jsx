import React, { useEffect, useMemo, useState } from 'react';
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
  Printer,
} from 'lucide-react';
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

function useReveal() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    nodes.forEach((node) => observer.observe(node));
    setActive(true);
    return () => observer.disconnect();
  }, []);
  return active;
}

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
  useReveal();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [match, setMatch] = useState({ social: 85, analytics: 60, creative: 90 });
  const [activeExperience, setActiveExperience] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [beforeAfter, setBeforeAfter] = useState(55);
  const [lightbox, setLightbox] = useState(null);
  const [projectModal, setProjectModal] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const score = useMemo(() => Math.round((match.social + match.analytics + match.creative) / 3), [match]);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
    document.documentElement.classList.toggle('dark', preferred === 'dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMove = (event) => setMouse({ x: event.clientX, y: event.clientY });
    window.addEventListener('scroll', onScroll);
    window.addEventListener('mousemove', onMove);
    const taglineTimer = setInterval(() => setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length), 3000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      clearInterval(taglineTimer);
    };
  }, []);

  useEffect(() => {
    let frame;
    const tick = () => {
      setFollower((prev) => ({
        x: prev.x + (mouse.x - prev.x) * 0.12,
        y: prev.y + (mouse.y - prev.y) * 0.12,
      }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mouse]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('theme', next);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'Website visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name || 'Not provided'}\nEmail: ${email || 'Not provided'}\n\nMessage:\n${message || 'Not provided'}`,
    );

    window.location.href = `mailto:natashapandey2611@gmail.com?subject=${subject}&body=${body}`;
  };

  const sections = [
    { label: 'About', href: '#about' },
    { label: 'Strengths', href: '#strengths' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const galleryData = [
    { src: gallery[0], alt: 'Editorial portrait' },
    { src: gallery[1], alt: 'Campaign moodboard' },
    { src: gallery[2], alt: 'Creative styling' },
    { src: gallery[3], alt: 'Luxury campaign frame' },
    { src: gallery[4], alt: 'Shopify detail shot' },
    { src: gallery[5], alt: 'Curation board' },
  ];

  return (
    <div className="min-h-screen bg-paper text-slate-900 font-sans relative overflow-x-hidden">
      <div className="custom-cursor hidden md:block" style={{ left: mouse.x, top: mouse.y }} />
      <div className="custom-cursor-follower hidden md:block" style={{ left: follower.x, top: follower.y }} />

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[22rem] h-[22rem] md:w-[42rem] md:h-[42rem] bg-cobalt/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute top-[15%] right-[-10%] w-[18rem] h-[18rem] md:w-[34rem] md:h-[34rem] bg-slate-900/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-[-18%] left-[18%] w-[26rem] h-[26rem] md:w-[46rem] md:h-[46rem] bg-cobalt/10 rounded-full blur-[120px] animate-float" />
      </div>

      <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${scrolled ? 'bg-paper/85 backdrop-blur-2xl border-b border-black/5 shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-cobalt text-white flex items-center justify-center font-display font-black rounded-none shadow-lg shadow-cobalt/20">N</div>
            <div className="leading-tight hidden sm:block">
              <div className="font-display font-black tracking-tight text-lg uppercase">Natasha <span className="text-cobalt">Pandey</span></div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-slate-500 font-black">Marketing Executive</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {sections.map((item) => (
              <a key={item.label} href={item.href} className="text-[10px] font-black uppercase tracking-[0.35em] text-slate-600 hover:text-cobalt transition-colors">
                {item.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="text-slate-600 hover:text-cobalt transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <Sparkles className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            </button>
            <a href="mailto:natashapandey2611@gmail.com" className="px-6 py-3 bg-cobalt text-white font-black uppercase tracking-[0.25em] text-[10px] hover:bg-slate-900 transition-colors">
              Say Hi
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button onClick={toggleTheme} className="w-10 h-10 bg-white/70 border border-black/5 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cobalt" />
            </button>
            <button onClick={() => setMenuOpen((prev) => !prev)} className="w-10 h-10 bg-white/70 border border-black/5 flex items-center justify-center">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="lg:hidden mx-4 mt-3 bg-white/95 backdrop-blur-2xl border border-black/5 shadow-2xl">
            <div className="p-4 flex flex-col gap-2">
              {sections.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="px-4 py-3 border-b border-black/5 text-sm font-black uppercase tracking-[0.28em] text-slate-700 last:border-b-0">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </nav>

      <main id="top" className="pt-24">
        <section className="min-h-screen flex items-center px-5 sm:px-8 max-w-[1400px] mx-auto py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-6 reveal">
                <span className="w-14 h-px bg-cobalt" />
                <span className="text-[10px] font-black uppercase tracking-[0.45em] text-cobalt">Marketing Executive / Brand Strategy</span>
              </div>
              <div className="relative mb-6 reveal">
                <span className="font-script text-6xl md:text-8xl text-black/75 dark:text-white/50 absolute top-[-2.2rem] left-0 select-none">Creative</span>
                <h1 className="font-display text-[16vw] sm:text-[12vw] lg:text-[9.8vw] font-black uppercase leading-[0.82] tracking-tighter text-cobalt">
                  PORTFOLIO
                </h1>
              </div>
              <div className="h-px w-full bg-black/10 my-8 relative reveal">
                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-2xl font-black text-cobalt">✦</span>
                <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-black uppercase tracking-[0.35em] text-black/35">Natasha Pandey</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-700 leading-tight max-w-3xl mb-8 reveal">
                I build campaigns that <span className="text-cobalt italic inline-block min-w-[210px]">{rotatingTaglines[taglineIndex].toLowerCase()}</span>
              </h2>
              <p className="max-w-2xl text-slate-600 text-base sm:text-lg leading-relaxed mb-10 reveal">
                I’m a marketing professional focused on content strategy, social media, brand positioning, and growth execution. My work blends creative direction with data-led decision making.
              </p>
              <div className="flex flex-wrap gap-4 reveal">
                <a href="#projects" className="inline-flex items-center px-7 py-4 bg-cobalt text-white font-black uppercase tracking-[0.25em] text-[10px] shadow-xl shadow-cobalt/20 hover:bg-slate-900 hover:-translate-y-1 transition-all duration-300">
                  Explore Work <MoveRight className="ml-2 w-4 h-4" />
                </a>
                <a href="#contact" className="inline-flex items-center px-7 py-4 bg-white/75 border border-black/5 font-black uppercase tracking-[0.25em] text-[10px] hover:-translate-y-1 transition-all duration-300">
                  Contact
                </a>
                <button onClick={() => setResumeOpen(true)} className="inline-flex items-center px-7 py-4 bg-transparent border-2 border-cobalt text-cobalt font-black uppercase tracking-[0.25em] text-[10px] hover:bg-cobalt hover:text-white hover:-translate-y-1 transition-all duration-300">
                  <FileText className="mr-2 w-4 h-4" /> Resume
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end reveal">
              <div className="relative w-full max-w-sm group">
                <span className="absolute top-3 right-3 text-4xl text-black/20 select-none font-display">✦</span>
                <div className="absolute -inset-4 border border-cobalt/10 group-hover:inset-0 transition-all duration-700" />
                <div className="aspect-[3/4] overflow-hidden relative shadow-2xl rounded-none border border-white/40 bg-slate-200">
                  <img src={profileImage} alt="Natasha Pandey portrait" className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                </div>
                <div className="absolute -top-6 -left-6 bg-black text-white px-5 py-4 shadow-xl border border-white/10 animate-float z-20">
                  <p className="text-2xl font-display font-black text-cobalt">140%</p>
                  <p className="text-[8px] font-black uppercase tracking-widest text-white/50">Avg Campaign Growth</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Introduction" title="About Me" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white/75 backdrop-blur-xl border border-black/5 p-8 lg:p-10 shadow-2xl relative overflow-hidden reveal">
              <span className="font-script text-5xl text-cobalt absolute top-[-26px] left-8 select-none">About</span>
              <div className="w-12 h-12 bg-cobalt text-white flex items-center justify-center mb-6 shadow-lg shadow-cobalt/20">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-black text-slate-900 mb-4 tracking-tight">The Marketer Behind the Strategies</h3>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-3xl">I’m a marketing professional with an MBA who leads bold, data-driven campaigns. I craft strategies that connect audiences and drive growth across digital channels.</p>
              <p className="text-slate-600 leading-relaxed mb-6 max-w-3xl">Outside of core marketing, I’ve built leadership and organizational experience through roles in finance coordination, outreach, and event execution across student communities.</p>
              <p className="text-slate-900 leading-relaxed font-bold text-lg max-w-2xl">Think big. Think creative. Think impact — that’s my approach.</p>
            </div>
            <div className="lg:col-span-5 grid gap-6">
              {strengths.map((strength) => (
                <div key={strength.title} className={`backdrop-blur-xl border border-black/5 p-6 shadow-2xl reveal ${strength.accent ? 'bg-black text-white' : 'bg-white/75'}`}>
                  <p className={`text-[10px] uppercase tracking-[0.35em] font-black mb-3 ${strength.accent ? 'text-white/70' : 'text-cobalt'}`}>{strength.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {strength.items.map((item) => (
                      <span key={item} className={`px-3 py-1.5 rounded-none text-sm font-medium border ${strength.accent ? 'bg-white/10 border-white/20 text-white' : 'bg-paper border-black/5 text-slate-700'}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="strengths" className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Capability Matrix" title="Strengths" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white/75 backdrop-blur-xl border border-black/5 p-8 shadow-2xl reveal">
              <p className="text-cobalt text-[10px] font-black uppercase tracking-[0.35em] mb-4">Recruiter Match Engine</p>
              <h3 className="font-display text-3xl md:text-4xl font-black mb-4 tracking-tight">Match the dials to your role priorities.</h3>
              <p className="text-slate-600 leading-relaxed mb-8">Tune the sliders and compare alignment across social, analytics, and creative depth in real time.</p>
              {[
                ['Social Curation Focus', 'social'],
                ['Data Strategy & CRM Integration', 'analytics'],
                ['Creative Styling & Design Direction', 'creative'],
              ].map(([label, key]) => (
                <div key={key} className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</span>
                    <span className="text-xs font-bold text-cobalt">{match[key]}%</span>
                  </div>
                  <input type="range" min="10" max="100" value={match[key]} onChange={(e) => setMatch((prev) => ({ ...prev, [key]: Number(e.target.value) }))} className="w-full accent-cobalt" />
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 bg-paper border border-black/5 p-8 shadow-2xl flex flex-col md:flex-row gap-10 items-center justify-center reveal">
              <div className="text-center relative">
                <div className="w-48 h-48 rounded-full border-4 border-cobalt/10 flex flex-col justify-center items-center bg-white shadow-xl">
                  <span className="text-[9px] font-black uppercase tracking-widest text-black/40 mb-1">ALIGNMENT</span>
                  <span className="text-6xl font-display font-black text-cobalt leading-none">{score}%</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-black/40 mt-1">COMPUTED</span>
                </div>
                <div className="absolute inset-0 border-4 border-cobalt rounded-full scale-105 animate-pulse opacity-20" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[10px] font-black mb-4">
                  <Sparkles size={10} /> {score > 75 ? 'EXCELLENT MATCH CANDIDATE' : 'HIGH ALIGNMENT'}
                </div>
                <h4 className="font-display text-2xl font-black mb-4">{score > 75 ? 'Optimal fit for e-commerce and growth teams.' : 'Strong fit for omnichannel and content roles.'}</h4>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{score > 75 ? 'Natasha’s Shopify, brand storytelling, and lead gen foundations align with growth-minded teams.' : 'Natasha’s creative execution and structured marketing support align well with collaborative teams.'}</p>
                <a href="mailto:natashapandey2611@gmail.com" className="inline-flex items-center px-6 py-3 bg-cobalt text-white font-black uppercase tracking-[0.25em] text-[10px]">
                  Schedule Initial Callback
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Work" title="Where I've Worked" />
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {experience.map((item, index) => (
              <TimelineItem key={`${item.company}-${item.role}`} item={item} index={index} active={activeExperience === index} onClick={() => setActiveExperience(index)} />
            ))}
          </div>
        </section>

        <section id="projects" className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Portfolio" title="Creative Projects" />
          <div className="space-y-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                reverse={index % 2 === 1}
                onOpen={() => setProjectModal(true)}
              />
            ))}
          </div>
        </section>

        <section className="py-10 bg-black overflow-hidden border-y border-white/5">
          <div className="flex animate-marquee whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="flex items-center gap-10 px-10 text-white/70 font-display uppercase tracking-widest text-xl">
                <span>Shopify Conversions</span>
                <Star className="w-3 h-3 text-cobalt fill-cobalt" />
                <span>UGC Video Planning</span>
                <Star className="w-3 h-3 text-cobalt fill-cobalt" />
                <span>Sales Lead Generation</span>
              </div>
            ))}
          </div>
        </section>

        <section className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Gallery" title="Instagram Grid" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryData.map((image) => (
              <button key={image.src} onClick={() => setLightbox(image)} className="group relative aspect-square overflow-hidden border border-black/5 shadow-2xl bg-white">
                <img src={image.src} alt={image.alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Motion" title="Before / After" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-display text-4xl md:text-5xl font-black mb-6 tracking-tight">Campaign Curation Precision.</h3>
              <p className="text-slate-600 leading-relaxed mb-6">High-contrast imagery, careful cropping, and controlled color use create a scroll-stopping luxury feel.</p>
              <div className="space-y-4">
                {['Data-Led Styling', 'Conversion Aesthetics', 'Color Palette Discipline'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-cobalt/10 flex items-center justify-center text-cobalt">
                      <Sparkles className="w-3 h-3 fill-current" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden shadow-2xl border border-black/5 cursor-ew-resize select-none" onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              setBeforeAfter(Math.min(100, Math.max(0, x)));
            }}>
              <img src={projects[0].image} alt="After" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${beforeAfter}%` }}>
                <img src={projects[1].image} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale" />
              </div>
              <div className="absolute inset-y-0 w-1 bg-white" style={{ left: `${beforeAfter}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center">
                  <div className="w-4 h-0.5 bg-black rotate-90" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="py-24 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <SectionHeading eyebrow="Resume" title="Resume" />
          <div className="max-w-5xl mx-auto bg-white/75 backdrop-blur-xl border border-black/5 p-6 md:p-8 shadow-2xl reveal">
            <iframe src="https://drive.google.com/file/d/1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9/preview" className="w-full h-[460px] sm:h-[580px] md:h-[720px] border border-black/5 bg-paper" title="Resume preview" />
            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <p className="text-slate-600 text-sm max-w-2xl">A concise view of my background, campaign work, and cross-functional marketing experience.</p>
              <button onClick={() => window.print()} className="inline-flex items-center px-8 py-4 bg-cobalt text-white font-black uppercase tracking-[0.25em] text-[10px]">
                <Printer className="mr-2 w-4 h-4" /> Print / Download
              </button>
            </div>
          </div>
        </section>

        <section id="contact" className="py-32 px-5 sm:px-8 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start text-left">
            <div>
              <div className="w-20 h-20 bg-black flex items-center justify-center shadow-2xl shadow-cobalt/20 mb-8">
                <Mail className="w-10 h-10 text-cobalt" />
              </div>
              <p className="uppercase tracking-widest text-sm font-black text-cobalt mb-4">What's Next?</p>
              <h2 className="text-5xl md:text-7xl font-display font-black text-slate-900 mb-6 tracking-tight">Let's Connect.</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-xl">I’m open to marketing roles, freelance projects, and brand collaborations where strategy and creative execution need to work together.</p>
              <div className="space-y-4">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-black/30 mb-1">Email Inbox</p>
                  <p className="font-display text-2xl font-bold break-all text-slate-900">natashapandey2611@gmail.com</p>
                </div>
                <div className="flex gap-6 pt-2">
                  <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-widest text-black/40 hover:text-cobalt transition-colors inline-flex items-center gap-2">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a href="https://www.instagram.com/orvanacollection/" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-widest text-black/40 hover:text-cobalt transition-colors inline-flex items-center gap-2">
                    <Instagram className="w-4 h-4" /> Instagram
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-xl p-8 md:p-10 border border-black/5 shadow-2xl">
              <div className="relative inline-block mb-10">
                <span className="font-script text-6xl text-cobalt absolute top-[-34px] left-0 select-none">Let's work</span>
                <h3 className="font-display text-4xl md:text-5xl font-black uppercase text-slate-900 tracking-tight">TOGETHER</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">Send a brief about the role, campaign, or collaboration and I’ll reply with a clear next step.</p>
              <div className="space-y-4">
                <input name="name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="YOUR NAME" className="w-full bg-paper border border-black/10 px-4 py-3 text-xs tracking-widest font-bold outline-none focus:border-cobalt" required />
                <input name="email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} placeholder="YOUR EMAIL" className="w-full bg-paper border border-black/10 px-4 py-3 text-xs tracking-widest font-bold outline-none focus:border-cobalt" required />
                <textarea name="message" value={form.message} onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))} rows="5" placeholder="HOW CAN WE COLLABORATE?" className="w-full bg-paper border border-black/10 px-4 py-3 text-xs tracking-widest font-bold outline-none focus:border-cobalt" required />
                <button type="submit" className="w-full py-4 bg-cobalt hover:bg-cobaltDeep text-white text-xs font-black uppercase tracking-[0.3em] transition-all">
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center bg-white/50 backdrop-blur-md border-t border-slate-200/50">
        <div className="flex justify-center gap-6 mb-6 md:hidden">
          <a href="mailto:natashapandey2611@gmail.com" className="text-slate-500 hover:text-cobalt bg-white p-3 rounded-full shadow-sm">
            <Mail className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/natasha-pandey" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cobalt bg-white p-3 rounded-full shadow-sm">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        <p className="text-slate-500 font-medium text-sm flex items-center justify-center gap-1">
          Designed & Built with <span className="text-cobalt">♥</span> by Natasha Pandey
        </p>
      </footer>

      <Modal open={projectModal} title="Campaign Presentation" onClose={() => setProjectModal(false)} maxWidth="max-w-3xl">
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
      </Modal>

      <Modal open={Boolean(lightbox)} title={lightbox?.alt || ''} onClose={() => setLightbox(null)} maxWidth="max-w-4xl">
        {lightbox ? (
          <div>
            <img src={lightbox.src} alt={lightbox.alt} className="w-full max-h-[75vh] object-contain bg-ink" />
          </div>
        ) : null}
      </Modal>

      <Modal open={resumeOpen} title="Resume" onClose={() => setResumeOpen(false)} maxWidth="max-w-5xl">
        <iframe src="https://drive.google.com/file/d/1dCl9SPYe5xNA3dJsvLZiVwLAIPXQKOX9/preview" className="w-full h-[70vh] border-0" title="Resume preview" />
      </Modal>
    </div>
  );
}
