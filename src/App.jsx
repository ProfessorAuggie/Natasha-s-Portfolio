import React, { useState, useEffect } from 'react';
import {
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Megaphone
} from 'lucide-react';

// --- MOCK DATA ---
const PORTFOLIO_DATA = {
  name: "Natasha Pandey",
  role: "Marketing Professional",
  tagline: "I craft strategies that connect, engage, and drive growth.",
  about: "A creative and curious marketing enthusiast who enjoys brainstorming bold concepts and transforming them into engaging campaigns backed by strong market research and consumer insights.",
  skills: [
    "Sales Strategy", "Market Research", "Campaign Conceptualization",
    "Brand Positioning", "Go-to-Market Strategy", "Marketing Analytics",
    "SEO/SEM", "Hubspot CRM", "Semrush", "Canva", "Mailchimp", "MS Excel"
  ],
  experience: [
    {
      role: "Freelance Marketer",
      company: "Orvana",
      date: "Jan 2026 - Present",
      description: "Executed Instagram content strategy by designing visuals, scheduling posts, and developing engaging captions consistent with the brand tone. Contributed to styling direction for shoots."
    },
    {
      role: "Growth Associate Trainee",
      company: "Movers Technologies LLP",
      date: "Jul 2025 - Oct 2025",
      description: "Refined go-to-market communication strategies, generated leads through various platforms, and executed personalized email campaigns. Tracked engagement metrics via CRM dashboards."
    },
    {
      role: "Management Trainee",
      company: "Interview Vector",
      date: "Mar 2025 - May 2025",
      description: "Conducted market research and competitor analysis to identify sales growth opportunities. Evaluated lead quality, crafted high-conversion email campaigns, and managed SEO for key stakeholders."
    }
  ],
  projects: [
    {
      title: "Make Your Own Divine",
      description: "Independently conceptualized an inclusive beauty campaign positioning makeup as a choice. Derived insights through Gen Z trend studies, social listening, and competitor analysis to build a strategic pitch deck.",
      tags: ["Campaign Strategy", "Market Research", "Canva", "Brand Positioning"],
      link: "#"
    },
    {
      title: "Fluffy Friends (Pet Saloon)",
      description: "Built and managed a business website using Wix to drive local traffic. Applied basic SEO techniques, published content, and monitored visitor data using Google Analytics.",
      tags: ["Wix", "SEO", "Google Analytics", "Web Design"],
      link: "#"
    }
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/natasha-pandey",
    email: "mailto:natashapandey2611@gmail.com"
  }
};

// --- COMPONENTS ---

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className={`text-xl font-bold tracking-tight ${scrolled ? 'text-rose-600' : 'text-white'}`}>
            NP
          </a>
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-rose-500 ${scrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>
          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-md ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col px-4 py-3 gap-3">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 text-sm font-medium hover:text-rose-500 py-2 border-b border-gray-100 last:border-0"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-rose-600 via-rose-500 to-pink-400 flex items-center justify-center text-white px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
          <Megaphone size={16} />
          <span>{PORTFOLIO_DATA.role}</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
          {PORTFOLIO_DATA.name}
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 mb-10 leading-relaxed">
          {PORTFOLIO_DATA.tagline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-white text-rose-600 px-6 py-3 rounded-full font-semibold hover:bg-rose-50 transition-colors"
          >
            View My Work <ChevronRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">About Me</h2>
        <div className="w-12 h-1 bg-rose-500 mb-10 rounded-full"></div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {PORTFOLIO_DATA.about}
            </p>
            <div className="flex gap-4">
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
              <a
                href={PORTFOLIO_DATA.socials.email}
                className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium"
              >
                <Mail size={20} /> Email
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_DATA.skills.map(skill => (
                <span
                  key={skill}
                  className="bg-rose-50 text-rose-700 text-sm px-3 py-1 rounded-full border border-rose-100 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Experience</h2>
        <div className="w-12 h-1 bg-rose-500 mb-10 rounded-full"></div>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-rose-100"></div>
          <div className="flex flex-col gap-8">
            {PORTFOLIO_DATA.experience.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Dot */}
                <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-rose-500 border-2 border-white shadow"></div>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{exp.role}</h3>
                      <p className="text-rose-600 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full border">
                      {exp.date}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Projects</h2>
        <div className="w-12 h-1 bg-rose-500 mb-10 rounded-full"></div>
        <div className="grid md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                <a
                  href={project.link}
                  className="text-gray-400 hover:text-rose-500 transition-colors ml-2 flex-shrink-0"
                  aria-label={`View ${project.title}`}
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4 flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-rose-50 text-rose-700 text-xs px-2.5 py-1 rounded-full border border-rose-100 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Get In Touch</h2>
        <div className="w-12 h-1 bg-rose-500 mb-6 rounded-full mx-auto"></div>
        <p className="text-gray-600 text-lg mb-10">
          I&apos;m always open to new opportunities and collaborations. Feel free to reach out!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={PORTFOLIO_DATA.socials.email}
            className="inline-flex items-center gap-3 bg-rose-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-rose-700 transition-colors w-full sm:w-auto justify-center"
          >
            <Mail size={20} />
            Send me an Email
          </a>
          <a
            href={PORTFOLIO_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border-2 border-rose-600 text-rose-600 px-8 py-4 rounded-full font-semibold hover:bg-rose-50 transition-colors w-full sm:w-auto justify-center"
          >
            <Linkedin size={20} />
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center">
      <p className="text-sm">
        © {new Date().getFullYear()} {PORTFOLIO_DATA.name}. All rights reserved.
      </p>
      <div className="flex items-center justify-center gap-4 mt-3">
        <a
          href={PORTFOLIO_DATA.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={18} />
        </a>
        <a
          href={PORTFOLIO_DATA.socials.email}
          className="hover:text-white transition-colors"
          aria-label="Email"
        >
          <Mail size={18} />
        </a>
      </div>
    </footer>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Enable smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
