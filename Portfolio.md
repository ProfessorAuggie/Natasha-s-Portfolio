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
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-emerald-400 tracking-tighter">
          AD.
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-slate-300 hover:text-emerald-400 text-sm font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="px-4 py-2 border border-emerald-400 text-emerald-400 rounded hover:bg-emerald-400/10 transition-colors text-sm font-medium"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300 hover:text-emerald-400 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-800 shadow-xl border-t border-slate-700">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-slate-300 hover:text-emerald-400 text-lg font-medium py-2 border-b border-slate-700/50"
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
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-20">
      <p className="text-emerald-400 font-mono mb-5">Hi, my name is</p>
      <h1 className="text-5xl md:text-7xl font-bold text-slate-200 mb-4 tracking-tight">
        {PORTFOLIO_DATA.name}.
      </h1>
      <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-6 tracking-tight">
        {PORTFOLIO_DATA.tagline}
      </h2>
      <p className="max-w-xl text-slate-400 text-lg leading-relaxed mb-10">
        {PORTFOLIO_DATA.about}
      </p>
      <div>
        <a 
          href="#projects"
          className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-emerald-400 text-emerald-400 font-medium rounded hover:bg-emerald-400/10 transition-colors duration-300"
        >
          Check out my work
          <ChevronRight className="ml-2 w-5 h-5" />
        </a>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="flex items-center mb-12">
        <h2 className="text-3xl font-bold text-slate-200 whitespace-nowrap">About Me</h2>
        <div className="ml-6 w-full h-px bg-slate-700"></div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-slate-400 leading-relaxed mb-6">
            Hello! My name is {PORTFOLIO_DATA.name.split(' ')[0]} and I am a creative marketing enthusiast. I hold a Master of Business Administration from Chandigarh University and a Bachelor of Business Administration from NDIM, New Delhi.
          </p>
          <p className="text-slate-400 leading-relaxed mb-8">
            I enjoy exploring trends, understanding audience behavior, and crafting creative strategies that connect, engage, and drive meaningful growth. Outside of my core work, I've also taken on leadership roles like serving as Finance Coordinator for C Square Club and Secretary for the Coding Ninjas Student Chapter.
          </p>
          
          <h3 className="text-emerald-400 font-mono mb-4 text-sm">Here are a few skills I've been applying recently:</h3>
          <ul className="grid grid-cols-2 gap-2 text-slate-400 font-mono text-sm">
            {PORTFOLIO_DATA.skills.slice(0, 10).map((skill, index) => (
              <li key={index} className="flex items-center before:content-['▹'] before:text-emerald-400 before:mr-2">
                {skill}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Placeholder for Profile Image */}
        <div className="relative group max-w-[300px] mx-auto md:mx-0">
          <div className="absolute inset-0 border-2 border-emerald-400 rounded translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          <div className="relative z-10 bg-slate-800 rounded aspect-square overflow-hidden hover:filter-none transition-all duration-300 mix-blend-multiply filter grayscale opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal">
            {/* Using a robust placeholder image from unsplash via source.unsplash, falling back to a colored div if it fails */}
             <img 
               src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
               alt="Profile Placeholder" 
               className="object-cover w-full h-full"
               onError={(e) => {
                 e.target.onerror = null; 
                 e.target.style.display = 'none';
                 e.target.nextSibling.style.display = 'flex';
               }}
             />
             <div className="hidden absolute inset-0 bg-slate-700 flex items-center justify-center text-slate-500 font-mono">
                [Image Placeholder]
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-3xl mx-auto">
      <div className="flex items-center mb-12">
         <h2 className="text-3xl font-bold text-slate-200 whitespace-nowrap">Where I've Worked</h2>
         <div className="ml-6 w-full h-px bg-slate-700"></div>
      </div>
      <div className="space-y-12">
        {PORTFOLIO_DATA.experience.map((job, idx) => (
          <div key={idx} className="group relative border-l-2 border-slate-700 pl-8 py-2 hover:border-emerald-400 transition-colors duration-300">
            <div className="absolute w-4 h-4 bg-slate-900 border-2 border-slate-600 rounded-full -left-[9px] top-3 group-hover:border-emerald-400 transition-colors duration-300"></div>
            <h3 className="text-xl font-bold text-slate-200 mb-1">{job.role} <span className="text-emerald-400">@ {job.company}</span></h3>
            <p className="text-slate-400 font-mono text-sm mb-4">{job.date}</p>
            <p className="text-slate-400 leading-relaxed">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex items-center mb-16">
        <h2 className="text-3xl font-bold text-slate-200 whitespace-nowrap">Some Things I've Built</h2>
        <div className="ml-6 w-full h-px bg-slate-700"></div>
      </div>
      
      <div className="space-y-24">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <div key={index} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Project Image Placeholder */}
            <div className="w-full md:w-3/5 relative group">
              <div className="absolute inset-0 bg-emerald-400/20 rounded mix-blend-multiply transition-all duration-300 group-hover:bg-transparent z-10"></div>
              <div className="relative aspect-video bg-slate-800 rounded overflow-hidden border border-slate-700 shadow-2xl">
                 <div className="absolute inset-0 flex items-center justify-center text-slate-600 font-mono text-sm opacity-50 bg-slate-900">
                    <Megaphone className="w-12 h-12 mr-3" /> Campaign / Project Visual
                 </div>
              </div>
            </div>

            {/* Project Details */}
            <div className={`w-full md:w-2/5 flex flex-col ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
              <p className="text-emerald-400 font-mono text-sm mb-2">Featured Project</p>
              <h3 className="text-2xl font-bold text-slate-200 mb-6">{project.title}</h3>
              
              <div className={`bg-slate-800 p-6 rounded shadow-xl relative z-20 mb-6 border border-slate-700/50 ${index % 2 !== 0 ? 'mr-auto md:-mr-12' : 'ml-auto md:-ml-12'}`}>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>

              <ul className={`flex flex-wrap gap-4 text-slate-400 font-mono text-sm mb-6 ${index % 2 !== 0 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                {project.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className={`flex gap-4 ${index % 2 !== 0 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                <a href={project.link} className="text-slate-300 hover:text-emerald-400 transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 max-w-2xl mx-auto text-center">
      <p className="text-emerald-400 font-mono mb-4 text-sm">04. What's Next?</p>
      <h2 className="text-4xl md:text-5xl font-bold text-slate-200 mb-6">Get In Touch</h2>
      <p className="text-slate-400 leading-relaxed mb-12">
        Although I'm not currently looking for any new opportunities, my inbox is always open. 
        Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>
      <a 
        href={PORTFOLIO_DATA.socials.email}
        className="inline-block px-8 py-4 border-2 border-emerald-400 text-emerald-400 font-medium rounded hover:bg-emerald-400/10 transition-colors duration-300"
      >
        Say Hello
      </a>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-6 text-center border-t border-slate-800">
      <div className="flex justify-center space-x-6 mb-4 md:hidden">
        <a href={PORTFOLIO_DATA.socials.email} className="text-slate-400 hover:text-emerald-400">
          <Mail className="w-5 h-5" />
        </a>
        <a href={PORTFOLIO_DATA.socials.linkedin} className="text-slate-400 hover:text-emerald-400">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
      <p className="text-slate-500 font-mono text-xs hover:text-emerald-400 transition-colors cursor-pointer">
        Designed & Built by {PORTFOLIO_DATA.name}
      </p>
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
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-emerald-400/30 selection:text-emerald-200">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Side Social Links (Desktop) */}
      <div className="hidden md:flex flex-col items-center fixed bottom-0 left-10 z-50">
        <div className="flex flex-col space-y-6 mb-6">
          <a href={PORTFOLIO_DATA.socials.linkedin} className="text-slate-400 hover:text-emerald-400 hover:-translate-y-1 transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        <div className="w-px h-24 bg-slate-400"></div>
      </div>

      {/* Side Email Link (Desktop) */}
      <div className="hidden md:flex flex-col items-center fixed bottom-0 right-10 z-50">
        <div className="mb-6 rotate-90 translate-y-24">
          <a 
            href={PORTFOLIO_DATA.socials.email} 
            className="text-slate-400 hover:text-emerald-400 font-mono text-sm tracking-widest hover:-translate-x-1 transition-all inline-block"
          >
            {PORTFOLIO_DATA.socials.email.replace('mailto:', '')}
          </a>
        </div>
        <div className="w-px h-24 bg-slate-400 mt-24"></div>
      </div>

      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
