import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, ArrowUpRight, X, Mail, Phone, MapPin, Menu, Hexagon, Code, GraduationCap, Briefcase, Monitor, BookOpen, Award, Layers, Mic } from 'lucide-react';

// --- DATA SOURCE ---

const EXPERIENCE = [
  {
    id: 'exp-0',
    role: "Programmer",
    company: "Webstation Computer Centre",
    period: "Dec 2025 - Present",
    details: [
      "Maintain WordPress websites and custom client systems.",
      "Work on AutoCount connectors, system integration and technical troubleshooting.",
      "Use Git, AI-assisted development and documented validation workflows."
    ]
  },
  {
    id: 'exp-1',
    role: "Web Programmer and Developer",
    company: "5R Strategic Consultancy Sdn Bhd",
    period: "2023 - 2025",
    details: [
      "Web development using WordPress for Yayasan Bank Rakyat and FAMA.",
      "Maintaining and conducting quality checking for websites.",
      "Database management and optimization."
    ]
  },
  {
    id: 'exp-2',
    role: "IT Support Intern",
    company: "Mentol Creative Studio",
    period: "2023",
    details: [
      "Scheduled daily social media postings and conducted quality checking.",
      "Web development using WordPress.",
      "Provided general IT technical support."
    ]
  },
  {
    id: 'exp-3',
    role: "IT Support Intern",
    company: "Pejabat Pendidikan Daerah Hilir Perak",
    period: "2020",
    details: [
      "Designed flipbooks and floor plans for PPD events.",
      "Assisted with PA systems and logistics for Pidato KPM Sekolah Menengah Negeri Perak.",
      "Provided on-site IT technical support."
    ]
  }
];

const EDUCATION = [
  {
    id: 'edu-1',
    institution: "Universiti Teknologi MARA (UiTM), Cawangan Perlis Kampus Arau",
    degree: "Bachelor of Computer Science (Hons.) Netcentric Computing",
    period: "2020 - 2023",
    highlight: "CGPA: 3.44",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/87/UiTM_logo.svg/300px-UiTM_logo.svg.png"
  },
  {
    id: 'edu-2',
    institution: "Universiti Teknologi MARA (UiTM), Cawangan Perak Kampus Tapah",
    degree: "Diploma in Computer Science",
    period: "2018 - 2020",
    highlight: "CGPA: 3.23 | MUET Band 4",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/87/UiTM_logo.svg/300px-UiTM_logo.svg.png"
  },
  {
    id: 'edu-3',
    institution: "MRSM Sultan Azlan Shah",
    degree: "Sijil Pelajaran Malaysia (SPM)",
    period: "2016 - 2017",
    highlight: "Result: 5A 2B 1C",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Logo_MRSM.svg/300px-Logo_MRSM.svg.png"
  }
];

const SKILLS = [
  { category: 'Languages', items: ['C#', 'C++', 'Java', 'JavaScript', 'PHP', 'HTML', 'CSS'] },
  { category: 'Database', items: ['MySQL'] },
  { category: 'Tools & Platforms', items: ['Unity', 'Cisco Packet Tracer', 'Android Studio', 'Visual Studio', 'Figma', 'WordPress'] }
];

const PROJECTS = [
  {
    id: 'prj-1',
    title: "Yayasan Bank Rakyat",
    artwork: { file: "yayasan-bank-rakyat.png", kind: "logo", alt: "" },
    category: "Web Development",
    year: "2023",
    shortDesc: "Corporate website development and continuous maintenance.",
    problem: "Required a scalable, accessible, and highly available corporate portal to serve stakeholders and the general public with up-to-date foundation information.",
    contribution: "Developed structural pages, implemented the core theme using WordPress, and currently manage database integrity and routine quality checks.",
    tech: ["WordPress", "PHP", "MySQL", "HTML", "CSS"],
    demo: "#",
    source: null
  },
  {
    id: 'prj-2',
    title: "FAMA Web Portal",
    artwork: { file: "fama.png", kind: "logo", alt: "" },
    category: "Web Development",
    year: "2023",
    shortDesc: "Digital web portal development and structural management.",
    problem: "Modernization of legacy systems to provide a cleaner interface and more reliable information distribution framework.",
    contribution: "Handled WordPress configuration, UI implementation, and ongoing quality assurance to ensure uptime and performance.",
    tech: ["WordPress", "PHP", "HTML", "CSS", "MySQL"],
    demo: "#",
    source: null
  },
  {
    id: 'prj-3',
    title: "C++ Rush",
    artwork: { file: "cpp-rush-title.webp", kind: "screenshot", alt: "C++ Rush title screen displayed on a laptop" },
    category: "Application",
    year: "2022",
    shortDesc: "Gamified educational application for learning C++.",
    problem: "Students frequently struggle to grasp core C++ programming concepts. There was a need for an interactive, engaging way to learn syntax and logic.",
    contribution: "Designed and programmed the core gameplay loop, educational modules, and logic puzzles. Awarded Gold Medal at i-Spike Innovation.",
    tech: ["C++", "Gamification", "Logic Design"],
    demo: null,
    source: "#"
  }
];

// --- COMPONENTS ---

// 1. Reusable Minimal Header
const SectionHeader = ({ title, index }) => (
  <div className="flex items-center gap-2 sm:gap-4 mb-6 md:mb-12 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-4 relative">
    <span className="font-mono text-xs uppercase tracking-widest text-[#7e22ce] dark:text-[#a855f7]">&lt;h2&gt;</span>
    <h2 className="text-3xl font-sans tracking-tight uppercase text-[#1a1a1a] dark:text-white">{title}</h2>
    <span className="font-mono text-xs uppercase tracking-widest text-[#7e22ce] dark:text-[#a855f7]">&lt;/h2&gt;</span>
  </div>
);

// 2. Sidebar Navigation
const Sidebar = ({ currentView, setView, theme, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const navItems = [
    { id: 'home', icon: <Hexagon size={24} />, label: 'Home' },
    { id: 'projects', icon: <Layers size={24} />, label: 'Projects' },
    { id: 'contact', icon: <Mail size={24} />, label: 'Contact' }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col items-center justify-between w-24 h-screen fixed left-0 top-0 bg-[#e8e8ce] dark:bg-[#111111] border-r border-[#1a1a1a]/10 dark:border-white/5 z-50 py-8 shadow-xl">
        <div 
          className="cursor-pointer flex flex-col items-center gap-2"
          onClick={() => setView('home')}
        >
          <div className="relative flex items-center justify-center">
             <span className="font-black text-4xl tracking-tighter text-white">
               <span className="text-[#00e5ff] absolute -left-[2px] opacity-80 mix-blend-screen">H</span>
               <span className="text-[#ff0055] absolute -right-[2px] opacity-80 mix-blend-screen">H</span>
               H
             </span>
          </div>
          <span className="text-white/50 text-[10px] uppercase tracking-widest mt-2">Web Developer</span>
        </div>

        <nav className="flex flex-col w-full border-t border-white/5">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`relative w-full py-6 text-sm uppercase tracking-widest transition-all duration-300 border-b border-white/5 ${
                currentView === item.id 
                  ? 'text-[#00e5ff] font-bold bg-white/5' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-4 pb-8">
          <button onClick={toggleTheme} className="group relative text-[#1a1a1a] dark:text-white hover:text-[#0891b2] dark:hover:text-[#00e5ff] transition-colors">
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            <span className="absolute left-full ml-4 px-3 py-1 bg-[#1a1a1a] text-white dark:bg-white dark:text-[#111111] text-xs font-mono rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-lg">
              Toggle Theme
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky h-16 top-0 z-50 bg-[#f5f5dc]/90 dark:bg-[#1a1a1a]/90 backdrop-blur-xl border-b border-[#1a1a1a]/10 dark:border-white/10 flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2 text-[#0891b2] dark:text-[#00e5ff]" onClick={() => setView('home')}>
          <Hexagon size={28} />
          <span className="font-bold text-sm text-[#1a1a1a] dark:text-white">MSH</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 text-[#1a1a1a] dark:text-white">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-[#1a1a1a] dark:text-white">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden fixed top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto left-0 w-full z-40 bg-[#e8e8ce]/95 dark:bg-[#111111]/95 backdrop-blur-2xl border-b border-[#1a1a1a]/10 dark:border-white/10"
          >
            <div className="flex flex-col p-6 gap-6">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { setView(item.id); setMobileOpen(false); }}
                  className={`flex items-center gap-4 text-sm uppercase tracking-widest font-mono p-4 rounded-xl ${
                    currentView === item.id ? 'bg-[#0891b2]/10 dark:bg-[#00e5ff]/10 text-[#0891b2] dark:text-[#00e5ff] font-bold' : 'text-[#1a1a1a] dark:text-gray-400'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const ProjectArtwork = ({ project, detail = false }) => {
  const [failed, setFailed] = useState(false);
  const artwork = project.artwork;
  return (
    <div className={`portfolio-artwork portfolio-artwork--${detail ? 'detail' : 'card'} portfolio-artwork--${artwork?.kind ?? 'logo'}`}>
      {artwork && !failed ? (
        <img
          src={`./images/${artwork.file}`}
          alt={detail ? artwork.alt : ''}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="portfolio-artwork__fallback" aria-hidden="true">{project.title}</span>
      )}
    </div>
  );
};

// 3. Views
const HomeView = ({ setView }) => {
  const expIcons = [<Code size={24} />, <Briefcase size={24} />, <Layers size={24} />, <Monitor size={24} />];
  const eduIcons = [<GraduationCap size={32} />, <BookOpen size={32} />, <Award size={32} />];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 md:pt-10 pb-16 md:pb-32 relative z-10"
    >
      {/* Code Themed Hero Section */}
      <section className="flex flex-col justify-center min-h-[min(76svh,42rem)] md:min-h-[90svh] relative w-full mb-12 md:mb-20 select-none">
        <div className="absolute top-0 left-0">
          <span className="font-mono text-sm text-gray-600 italic block mb-1">&lt;html&gt;</span>
          <span className="font-mono text-sm text-gray-600 italic block ml-4">&lt;body&gt;</span>
        </div>
        
        <div className="mt-20">
          <span className="font-mono text-sm text-gray-600 italic mb-4 block ml-2 sm:ml-8">&lt;h1&gt;</span>
          
          <h1 className="text-[clamp(2.6rem,9vw,4.5rem)] md:text-[clamp(4.5rem,8vw,7.5rem)] font-black leading-[1.05] tracking-tighter text-[#1a1a1a] dark:text-white pl-3 sm:pl-8 md:pl-16 relative z-10">
            Hi,<br />
            I'm <span className="relative inline-block">
              <span className="text-[#00e5ff] absolute -left-[3px] opacity-80 mix-blend-screen select-none">H</span>
              <span className="text-[#ff0055] absolute -right-[3px] opacity-80 mix-blend-screen select-none">H</span>
              <span className="relative z-10">H</span>
            </span>akim,<br />
            web developer<span className="animate-pulse text-[#00e5ff]">_</span>
          </h1>
          
          <span className="font-mono text-sm text-gray-600 italic mt-4 block ml-2 sm:ml-8">&lt;/h1&gt;</span>
          
          <span className="font-mono text-sm text-gray-600 italic mt-8 block ml-2 sm:ml-8">&lt;p&gt;</span>
          <p className="pl-5 sm:pl-12 md:pl-20 text-[#1a1a1a]/60 dark:text-gray-400 font-mono text-xs md:text-sm tracking-widest my-2">
            Front End Developer / WordPress Expert
          </p>
          <span className="font-mono text-sm text-gray-600 italic block ml-2 sm:ml-8">&lt;/p&gt;</span>
          
          <div className="mt-12 pl-3 sm:pl-8 md:pl-16">
            <button 
              onClick={() => setView('contact')} 
              className="group relative px-10 py-4 bg-transparent border border-[#00e5ff] text-[#00e5ff] tracking-widest font-mono text-sm overflow-hidden transition-colors hover:shadow-[0_0_15px_rgba(0,229,255,0.3)]"
            >
              <span className="relative z-10 transition-colors duration-300">Contact me!</span>
            </button>
          </div>
        </div>

        <div className="hidden sm:flex absolute right-0 top-1/2 -rotate-90 origin-right text-gray-600 font-mono text-xs tracking-widest items-center gap-4">
           scroll down <span className="rotate-90">→</span>
        </div>
      </section>

      {/* Experience Section */}
      <section className="mb-14 md:mb-24 xl:mb-32">
        <SectionHeader title="Experience" index="01" />
        
        <div className="bg-white/40 dark:bg-[#111111]/80 p-3 sm:p-6 lg:p-12 rounded-[2rem] border border-[#1a1a1a]/10 dark:border-white/10 w-full shadow-xl relative overflow-hidden backdrop-blur-md">
           <div className="relative border-l-2 border-[#0891b2]/30 dark:border-[#00e5ff]/30 ml-2 md:ml-8 flex flex-col gap-10 md:gap-12">
              {EXPERIENCE.map((exp, idx) => (
                 <div key={exp.id} className="relative pl-4 sm:pl-8 lg:pl-12">
                    <div className="absolute -left-[1.05rem] top-6 w-8 h-8 rounded-full bg-[#f5f5dc] dark:bg-[#1a1a1a] border-4 border-[#0891b2] dark:border-[#00e5ff] flex items-center justify-center shadow-[0_0_10px_rgba(8,145,178,0.3)] dark:shadow-[0_0_10px_rgba(0,229,255,0.5)]">
                       <div className="w-2 h-2 rounded-full bg-[#1a1a1a] dark:bg-white"></div>
                    </div>

                    <div className="bg-white/80 dark:bg-[#1a1a1a] rounded-[1.5rem] p-4 sm:p-6 lg:p-8 shadow-sm border border-[#1a1a1a]/10 dark:border-white/5 hover:shadow-md hover:border-[#7e22ce]/30 dark:hover:border-[#a855f7]/30 transition-all relative group">
                        <div className="absolute top-4 right-8 p-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity text-[#1a1a1a] dark:text-white transform scale-[3] pointer-events-none origin-top-right">
                          {expIcons[idx]}
                        </div>
                        
                        <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 relative z-10 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-6">
                          <div className="flex items-start gap-2 sm:gap-5">
                            <div className="p-2 sm:p-4 bg-[#f5f5dc] dark:bg-[#111111] rounded-xl border border-[#1a1a1a]/10 dark:border-white/10 text-[#7e22ce] dark:text-[#a855f7] shadow-sm flex-shrink-0">
                              {expIcons[idx]}
                            </div>
                            <div className="pt-1">
                               <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] dark:text-white leading-tight mb-2">{exp.role}</h3>
                               <p className="font-mono uppercase text-xs md:text-sm tracking-widest text-[#0891b2] dark:text-[#00e5ff] font-bold">{exp.company}</p>
                            </div>
                          </div>
                          
                          <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/60 dark:text-gray-400 mt-6 md:mt-1 px-4 py-2 rounded-xl whitespace-nowrap self-start shadow-inner bg-[#1a1a1a]/5 dark:bg-white/5">
                            {exp.period}
                          </span>
                        </div>
                        
                        <ul className="flex flex-col gap-4 relative z-10 pl-2">
                          {exp.details.map((detail, i) => (
                            <li key={i} className="text-[#1a1a1a]/80 dark:text-gray-300 text-sm md:text-base flex gap-4 font-sans leading-relaxed">
                              <span className="text-[#7e22ce] dark:text-[#a855f7] mt-2 size-1.5 rounded-full bg-[#7e22ce] dark:bg-[#a855f7] shrink-0"></span> {detail}
                            </li>
                          ))}
                        </ul>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* Academic Timeline */}
      <section className="mb-14 md:mb-24 xl:mb-32">
        <SectionHeader title="Education" index="02" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-8">
          {EDUCATION.map((edu, idx) => (
            <div key={edu.id} className="bg-white/50 dark:bg-[#111111]/50 backdrop-blur-xl border border-[#1a1a1a]/10 dark:border-white/5 p-8 shadow-sm hover:shadow-lg hover:border-[#0891b2]/30 dark:hover:border-[#00e5ff]/30 transition-all flex flex-col h-full rounded-[2rem] relative group overflow-hidden">
              <div className="absolute -right-4 -bottom-4 text-[#7e22ce]/5 dark:text-[#a855f7]/5 group-hover:text-[#7e22ce]/10 dark:group-hover:text-[#a855f7]/10 transition-colors transform scale-[2] group-hover:scale-[2.2] duration-500 z-0">
                {eduIcons[idx]}
              </div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <span className="font-mono text-[13px] text-[#1a1a1a]/60 dark:text-gray-400 block font-bold tracking-widest pt-1 border-b-2 border-[#0891b2] dark:border-[#00e5ff] pb-1">
                  {edu.period}
                </span>
                {edu.logo && (
                  <div className="bg-white p-2 rounded-xl shadow-sm border border-[#1a1a1a]/10 dark:border-white/10">
                    <img src={edu.logo} alt={edu.institution} className="h-10 w-auto object-contain" />
                  </div>
                )}
              </div>
              
              <h3 className="text-[20px] leading-[1.3] font-black uppercase tracking-tight mb-4 flex-grow text-[#1a1a1a] dark:text-white relative z-10">
                {edu.degree}
              </h3>
              
              <p className="text-[14px] text-[#1a1a1a]/70 dark:text-gray-400 mb-12 leading-relaxed relative z-10 font-sans">
                {edu.institution}
              </p>
              
              <div className="mt-auto pt-6 border-t border-[#1a1a1a]/10 dark:border-white/10 w-full relative z-10">
                <span className="font-mono text-sm uppercase font-bold text-[#7e22ce] dark:text-[#a855f7] tracking-wider drop-shadow-sm">
                  {edu.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Achievements */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <SectionHeader title="Skills" index="03" />
          <div className="flex flex-col gap-8 bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/5 p-8 rounded-[2rem]">
            {SKILLS.map((skillGroup, idx) => (
              <div key={idx} className="border-b border-[#1a1a1a]/10 dark:border-white/10 pb-6 last:border-0 last:pb-0">
                <h4 className="font-mono text-[#0891b2] dark:text-[#00e5ff] font-bold tracking-widest text-xs uppercase mb-4">{skillGroup.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-white/80 dark:bg-[#1a1a1a]/80 border border-[#1a1a1a]/10 dark:border-white/10 rounded-lg text-sm font-mono text-[#1a1a1a] dark:text-gray-300 hover:border-[#7e22ce] dark:hover:border-[#a855f7] hover:text-[#7e22ce] dark:hover:text-[#a855f7] transition-colors cursor-default shadow-sm font-bold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader title="Awards" index="04" />
          <div className="bg-[#7e22ce]/5 dark:bg-[#a855f7]/10 backdrop-blur-xl border border-[#7e22ce]/20 dark:border-[#a855f7]/30 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group shadow-lg">
            <div className="absolute right-6 top-6 text-[#7e22ce] dark:text-[#a855f7]">
              <Award size={64} strokeWidth={1} className="opacity-20 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:scale-110" />
            </div>
            <div className="relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest bg-[#7e22ce] dark:bg-[#a855f7] text-white dark:text-[#111111] px-4 py-2 rounded-full inline-block mb-8 font-bold shadow-md">Gold Medal</span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-4 text-[#1a1a1a] dark:text-white">i-Spike Innovation</h3>
              <p className="text-[#0891b2] dark:text-[#00e5ff] font-mono mb-6 text-xl border-b border-[#1a1a1a]/10 dark:border-white/10 pb-6">C++ Gamification — C++ Rush</p>
              <p className="text-sm text-[#1a1a1a]/80 dark:text-gray-300 leading-relaxed font-sans">Awarded for designing and developing an interactive educational gamification tool aimed at simplifying complex C++ programming concepts.</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ProjectsView = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Web Development', 'Application'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 lg:pt-20 pb-16 lg:pb-32 min-h-screen relative z-10"
    >
      <div className="mb-16 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-12 relative">
        <span className="font-mono text-sm text-[#7e22ce] dark:text-[#a855f7] italic mb-4 block">&lt;section id="projects"&gt;</span>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 text-[#1a1a1a] dark:text-white">Selected<br/>Works.</h1>
        <p className="font-mono text-[#1a1a1a]/60 dark:text-gray-400 text-sm md:text-base max-w-2xl uppercase tracking-widest">
          A collection of projects, experiments and digital solutions built through programming, creativity, and problem-solving.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 sm:gap-4 mb-7 sm:mb-12">
        {filters.map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all border ${
              filter === f 
                ? 'border-[#0891b2] dark:border-[#00e5ff] bg-[#0891b2] dark:bg-[#00e5ff] text-white dark:text-[#111111] shadow-[0_0_10px_rgba(8,145,178,0.4)] dark:shadow-[0_0_15px_rgba(0,229,255,0.5)]' 
                : 'border-[#1a1a1a]/20 dark:border-white/20 bg-white/50 dark:bg-black/20 text-[#1a1a1a] dark:text-white hover:border-[#7e22ce] dark:hover:border-[#a855f7]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={project.id} 
              className="group cursor-pointer flex flex-col bg-white/60 dark:bg-[#111111]/60 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/10 p-4 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-[#0891b2]/50 dark:hover:border-[#00e5ff]/50 transition-all"
              onClick={() => setSelectedProject(project)}
            >
              <div className="aspect-[4/3] w-full bg-[#f5f5dc] dark:bg-[#1a1a1a] border border-[#1a1a1a]/10 dark:border-white/5 rounded-[1.5rem] mb-6 flex items-center justify-center relative overflow-hidden">
                <ProjectArtwork project={project} />
                <div className="absolute inset-0 bg-[#1a1a1a]/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all flex items-center justify-center z-20">
                  <div className="bg-[#1a1a1a] dark:bg-white text-white dark:text-[#111111] rounded-full px-6 py-3 font-mono text-xs font-bold uppercase flex items-center gap-2 shadow-xl">
                    View Project <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold uppercase tracking-tight text-xl text-[#1a1a1a] dark:text-white">{project.title}</h3>
                  <span className="font-mono text-[10px] text-white bg-[#1a1a1a] dark:bg-white dark:text-[#111111] font-bold px-3 py-1 rounded-full">{project.year}</span>
                </div>
                <span className="font-mono text-[#0891b2] dark:text-[#00e5ff] text-xs font-bold uppercase tracking-widest mb-4 block">{project.category}</span>
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#1a1a1a]/10 dark:border-white/10">
                  {project.tech.slice(0,3).map(t => (
                    <span key={t} className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#1a1a1a]/70 dark:text-gray-300 border border-[#1a1a1a]/10 dark:border-white/10 bg-white/50 dark:bg-[#1a1a1a]/50 rounded-lg px-2 py-1">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#1a1a1a]/70 dark:text-gray-300 border border-[#1a1a1a]/10 dark:border-white/10 bg-white/50 dark:bg-[#1a1a1a]/50 rounded-lg px-2 py-1">+{project.tech.length - 3}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Render above the animated view so the mobile header cannot cover Close. */}
      {createPortal(<AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#f5f5dc]/90 dark:bg-[#111111]/95 backdrop-blur-2xl flex flex-col overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-[#f5f5dc]/80 dark:bg-[#1a1a1a]/80 backdrop-blur-xl border-b border-[#1a1a1a]/10 dark:border-white/10 px-6 py-4 flex justify-between items-center z-10 shadow-sm">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0891b2] dark:text-[#00e5ff]">&lt;Project Details /&gt;</span>
              <button 
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="p-3 bg-white/50 dark:bg-black/20 backdrop-blur-md rounded-full border border-[#1a1a1a]/20 dark:border-white/20 hover:bg-[#1a1a1a] dark:hover:bg-white hover:text-white dark:hover:text-[#111111] transition-all flex items-center justify-center text-[#1a1a1a] dark:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-20 w-full flex-grow relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 flex flex-col gap-8">
                  <div>
                    <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4 text-[#1a1a1a] dark:text-white">{selectedProject.title}</h2>
                    <div className="flex gap-4 font-mono font-bold text-sm text-[#7e22ce] dark:text-[#a855f7] mb-8 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-8">
                      <span>{selectedProject.category}</span>
                      <span className="text-[#1a1a1a]/30 dark:text-white/30">|</span>
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>

                  <ProjectArtwork key={selectedProject.id} project={selectedProject} detail />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
                    <div className="bg-white/40 dark:bg-[#1a1a1a]/40 p-8 rounded-[2rem] border border-[#1a1a1a]/10 dark:border-white/10">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0891b2] dark:text-[#00e5ff] mb-4 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-4">Problem / Objective</h4>
                      <p className="text-[#1a1a1a]/80 dark:text-gray-300 text-sm leading-relaxed font-sans">{selectedProject.problem}</p>
                    </div>
                    <div className="bg-white/40 dark:bg-[#1a1a1a]/40 p-8 rounded-[2rem] border border-[#1a1a1a]/10 dark:border-white/10">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0891b2] dark:text-[#00e5ff] mb-4 border-b border-[#1a1a1a]/10 dark:border-white/10 pb-4">My Contribution</h4>
                      <p className="text-[#1a1a1a]/80 dark:text-gray-300 text-sm leading-relaxed font-sans">{selectedProject.contribution}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-8">
                  <div className="bg-white/40 dark:bg-[#1a1a1a]/40 border border-[#1a1a1a]/10 dark:border-white/10 p-8 rounded-[2rem]">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a] dark:text-white mb-6">Technologies</h4>
                    <ul className="flex flex-col gap-3">
                      {selectedProject.tech.map(t => (
                        <li key={t} className="text-sm text-[#1a1a1a]/80 dark:text-gray-300 font-mono font-bold flex items-center gap-4">
                          <span className="w-2 h-2 rounded-full bg-[#7e22ce] dark:bg-[#a855f7] block"></span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-4">
                    {selectedProject.demo && (
                      <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="w-full py-5 bg-[#0891b2] dark:bg-[#00e5ff] text-white dark:text-[#111111] rounded-[1.5rem] font-mono text-xs font-bold uppercase tracking-widest text-center hover:bg-[#1a1a1a] dark:hover:bg-white dark:hover:text-[#111111] transition-colors flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(8,145,178,0.4)] dark:shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                        Live Demo <ArrowUpRight size={18} />
                      </a>
                    )}
                    {selectedProject.source && (
                      <a href={selectedProject.source} target="_blank" rel="noopener noreferrer" className="w-full py-5 bg-white/40 dark:bg-[#1a1a1a]/40 border border-[#1a1a1a]/20 dark:border-white/20 rounded-[1.5rem] font-mono text-xs font-bold uppercase tracking-widest text-center hover:bg-[#1a1a1a] hover:text-white dark:hover:bg-white dark:hover:text-[#111111] transition-colors flex items-center justify-center gap-3 text-[#1a1a1a] dark:text-white">
                        Source Code <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </motion.div>
  );
};

const ContactView = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 lg:pt-20 pb-16 lg:pb-32 min-h-[80vh] flex flex-col relative z-10"
    >
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-20">
        {/* Contact Info */}
        <div className="flex flex-col gap-12">
          <div>
            <span className="font-mono text-sm text-[#7e22ce] dark:text-[#a855f7] italic mb-4 block">&lt;section id="contact"&gt;</span>
            <h1 className="text-[clamp(2.5rem,9vw,5rem)] xl:text-[clamp(3.8rem,5vw,4.75rem)] font-black tracking-tighter uppercase mb-8 leading-[0.9] text-[#1a1a1a] dark:text-white">Let's build<br/>something<br/><span className="text-[#0891b2] dark:text-[#00e5ff] font-sans drop-shadow-[0_0_10px_rgba(8,145,178,0.3)] dark:drop-shadow-[0_0_10px_rgba(0,229,255,0.5)] block mt-2">meaningful.</span></h1>
            <p className="font-mono text-[#1a1a1a]/60 dark:text-gray-400 text-sm uppercase tracking-widest max-w-md mt-6 leading-relaxed">
              Have a project, opportunity, or idea in mind? I'd be happy to connect and discuss how we can work together.
            </p>
          </div>

          <div className="flex flex-col gap-8 font-mono text-sm border-t border-[#1a1a1a]/10 dark:border-white/10 pt-12">
            <a href="mailto:mmmsalmanhakim@gmail.com" className="flex items-center gap-3 sm:gap-6 group text-[#1a1a1a] dark:text-white hover:text-[#0891b2] dark:hover:text-[#00e5ff] transition-colors">
              <div className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-[1rem] border border-[#1a1a1a]/20 dark:border-white/20 flex items-center justify-center group-hover:bg-[#0891b2] dark:group-hover:bg-[#00e5ff] group-hover:border-[#0891b2] dark:group-hover:border-[#00e5ff] group-hover:text-white dark:group-hover:text-[#111111] transition-all bg-white/40 dark:bg-black/20 shadow-sm">
                <Mail size={20} />
              </div>
              <span className="font-bold min-w-0 text-base md:text-lg break-all">mmmsalmanhakim@gmail.com</span>
            </a>
            
            <a href="tel:+60174202904" className="flex items-center gap-3 sm:gap-6 group text-[#1a1a1a] dark:text-white hover:text-[#0891b2] dark:hover:text-[#00e5ff] transition-colors">
              <div className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-[1rem] border border-[#1a1a1a]/20 dark:border-white/20 flex items-center justify-center group-hover:bg-[#0891b2] dark:group-hover:bg-[#00e5ff] group-hover:border-[#0891b2] dark:group-hover:border-[#00e5ff] group-hover:text-white dark:group-hover:text-[#111111] transition-all bg-white/40 dark:bg-black/20 shadow-sm">
                <Phone size={20} />
              </div>
              <span className="font-bold text-lg">+60 17-420 2904</span>
            </a>

            <div className="flex items-center gap-6 text-[#1a1a1a]/60 dark:text-gray-400">
              <div className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-[1rem] border border-[#1a1a1a]/10 dark:border-white/10 flex items-center justify-center bg-white/20 dark:bg-black/10">
                <MapPin size={20} />
              </div>
              <span className="font-bold text-lg">Teluk Intan, Perak, Malaysia</span>
            </div>
          </div>
          
          <div className="flex gap-6 mt-auto">
            <a href="#" className="font-mono text-xs font-bold uppercase tracking-widest border-b-2 border-[#7e22ce] dark:border-[#a855f7] pb-1 text-[#1a1a1a] dark:text-white hover:text-[#0891b2] dark:hover:text-[#00e5ff] transition-colors">LinkedIn [Placeholder]</a>
            <a href="#" className="font-mono text-xs font-bold uppercase tracking-widest border-b-2 border-[#7e22ce] dark:border-[#a855f7] pb-1 text-[#1a1a1a] dark:text-white hover:text-[#0891b2] dark:hover:text-[#00e5ff] transition-colors">GitHub [Placeholder]</a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/60 dark:bg-[#111111]/60 backdrop-blur-xl p-8 md:p-12 border border-[#1a1a1a]/10 dark:border-white/5 rounded-[2.5rem] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0891b2]/10 dark:bg-[#00e5ff]/5 rounded-full blur-3xl"></div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative z-10">
            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/80 dark:text-gray-400">Name</label>
              <input required type="text" className="bg-[#f5f5dc]/50 dark:bg-[#1a1a1a]/50 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/10 px-5 py-4 focus:outline-none focus:border-[#0891b2] dark:focus:border-[#00e5ff] transition-colors rounded-[1rem] font-sans text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/30 dark:placeholder:text-white/20 font-bold" placeholder="Your name" />
            </div>
            
            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/80 dark:text-gray-400">Email</label>
              <input required type="email" className="bg-[#f5f5dc]/50 dark:bg-[#1a1a1a]/50 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/10 px-5 py-4 focus:outline-none focus:border-[#0891b2] dark:focus:border-[#00e5ff] transition-colors rounded-[1rem] font-sans text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/30 dark:placeholder:text-white/20 font-bold" placeholder="your@email.com" />
            </div>

            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/80 dark:text-gray-400">Subject</label>
              <input required type="text" className="bg-[#f5f5dc]/50 dark:bg-[#1a1a1a]/50 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/10 px-5 py-4 focus:outline-none focus:border-[#0891b2] dark:focus:border-[#00e5ff] transition-colors rounded-[1rem] font-sans text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/30 dark:placeholder:text-white/20 font-bold" placeholder="Project inquiry" />
            </div>

            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/80 dark:text-gray-400">Message</label>
              <textarea required rows="4" className="bg-[#f5f5dc]/50 dark:bg-[#1a1a1a]/50 backdrop-blur-md border border-[#1a1a1a]/10 dark:border-white/10 px-5 py-4 focus:outline-none focus:border-[#0891b2] dark:focus:border-[#00e5ff] transition-colors rounded-[1rem] font-sans resize-none text-[#1a1a1a] dark:text-white placeholder:text-[#1a1a1a]/30 dark:placeholder:text-white/20 font-bold" placeholder="How can we work together?"></textarea>
            </div>

            <button 
              type="submit" 
              disabled={formStatus !== 'idle'}
              className="mt-4 bg-[#1a1a1a] text-white dark:bg-white dark:text-[#111111] py-5 font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#0891b2] dark:hover:bg-[#00e5ff] hover:text-white transition-colors disabled:opacity-50 flex justify-center items-center rounded-[1rem] shadow-lg backdrop-blur-md"
            >
              {formStatus === 'idle' && 'Send Message'}
              {formStatus === 'submitting' && 'Sending...'}
              {formStatus === 'success' && 'Message Sent (Simulation)'}
            </button>
            
            <p className="text-[10px] font-mono text-[#1a1a1a]/50 dark:text-gray-500 text-center uppercase tracking-widest mt-2 font-bold">
              Note: Form currently requires backend integration.
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

// 4. Footer
const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1a1a1a]/10 dark:border-white/10 bg-[#e8e8ce]/40 dark:bg-[#111111]/80 backdrop-blur-xl py-12 px-6 mt-auto relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="relative flex items-center justify-center mb-2">
             <Hexagon className="w-10 h-10 text-[#0891b2] dark:text-[#00e5ff]" strokeWidth={1.5} />
             <span className="absolute font-bold text-[12px] tracking-tighter text-[#1a1a1a] dark:text-white">MSH</span>
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#1a1a1a] dark:text-white">Muhammad Salman Hakim</span>
          <span className="text-[#1a1a1a]/60 dark:text-gray-400 text-xs font-mono tracking-widest">Web Programmer & Developer</span>
        </div>

        <button 
          onClick={scrollToTop}
          className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-[#1a1a1a] dark:text-white hover:text-[#7e22ce] dark:hover:text-[#a855f7] transition-colors bg-white/50 dark:bg-[#1a1a1a]/50 px-6 py-3 rounded-full border border-[#1a1a1a]/10 dark:border-white/10"
        >
          Back to top <ArrowUpRight className="-rotate-45" size={16} />
        </button>

        <div className="text-[#1a1a1a]/50 dark:text-gray-500 font-mono text-[10px] font-bold uppercase tracking-widest">
          &copy; {year} MSH. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

// --- MAIN APP ENTRY ---

export default function App() {
  const [view, setView] = useState('home');
  const [theme, setTheme] = useState('dark'); // Default to dark for this concept

  useEffect(() => {
    // Handling document classes for Tailwind dark mode
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  
  // Neural/Wave dynamic colors
  const waveColor1 = theme === 'dark' ? 'ff0055' : '9e2a2b';
  const waveColor2 = theme === 'dark' ? '00e5ff' : '0891b2';

  return (
    <div className="min-h-screen w-full transition-colors duration-500 relative overflow-x-clip bg-[#f5f5dc] dark:bg-[#111111] text-[#1a1a1a] dark:text-[#f1f5f9] selection:bg-[#00e5ff] selection:text-[#111111]">
      
      {/* Abstract Neural Wave Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-[150vw] h-[150vh] -top-[25vh] -left-[25vw] opacity-30 dark:opacity-40" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
           <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                 <stop offset="0%" stopColor={`#${waveColor1}`} stopOpacity="0" />
                 <stop offset="50%" stopColor={`#${waveColor1}`} stopOpacity="0.8" />
                 <stop offset="100%" stopColor={`#${waveColor2}`} stopOpacity="0" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                 <feGaussianBlur stdDeviation="15" result="blur" />
                 <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
           </defs>
           <g filter="url(#glow)" fill="none" stroke="url(#grad1)" strokeWidth="1">
              {Array.from({ length: 40 }).map((_, i) => (
                 <path 
                    key={i} 
                    d={`M 100 ${200 + i*10} C 400 ${100 - i*20}, 600 ${800 + i*15}, 900 ${300 - i*5}`}
                    transform={`rotate(${i*4} 500 500) scale(${1 + i*0.01})`}
                 />
              ))}
           </g>
        </svg>
      </div>

      <div className="flex flex-col md:flex-row">
        <Sidebar currentView={view} setView={setView} theme={theme} toggleTheme={toggleTheme} />
        
        {/* Main Content Area matching Sidebar offset */}
        <div className="min-w-0 flex-1 md:ml-24 flex flex-col min-h-screen">
          <main className="flex-grow relative z-10">
            <AnimatePresence mode="wait">
              {view === 'home' && <HomeView key="home" setView={setView} />}
              {view === 'projects' && <ProjectsView key="projects" />}
              {view === 'contact' && <ContactView key="contact" />}
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
