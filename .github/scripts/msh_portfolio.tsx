import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Moon, Sun, X } from 'lucide-react';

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

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);
  const visible = PROJECTS.filter(project => filter === 'All' || filter === project.category);
  return <section id="projects" className="section">
    <h2>Selected work</h2>
    <div className="filters" role="group" aria-label="Filter projects">
      {['All', 'Web Development', 'Application'].map(item =>
        <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <div className="projects-grid">{visible.map(project =>
      <button key={project.id} className="project-card" onClick={() => setSelected(project)} aria-haspopup="dialog">
        <span className="meta">{project.category} · {project.year}</span>
        <strong>{project.title}</strong><span>{project.shortDesc}</span>
        <span className="case-link">View project <ArrowUpRight size={16}/></span>
      </button>)}</div>
    <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setSelected(null)}>
      {selected && <><div className="dialog-top"><span className="meta">{selected.category} · {selected.year}</span>
        <button aria-label="Close project" onClick={() => dialog.current.close()}><X/></button></div>
        <h2 id="project-title">{selected.title}</h2>
        <h3>Objective</h3><p>{selected.problem}</p>
        <h3>My contribution</h3><p>{selected.contribution}</p>
        <h3>Technologies</h3><Tags items={selected.tech}/></>}
    </dialog>
  </section>;
}

function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function Experience() {
  return <section id="experience" className="section split">
    <h2>Experience</h2><div>{EXPERIENCE.map(job =>
      <article className="entry" key={job.id}>
        <span className="meta">{job.period}</span><h3>{job.role}</h3><p className="company">{job.company}</p>
        <ul className="duties">{job.details.map(line => <li key={line}>{line}</li>)}</ul>
      </article>)}</div>
  </section>;
}

export default function App() {
  const [dark, setDark] = useState(true);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap header-inner">
      <a className="brand" href="#main" aria-label="MSH home">msh<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
      <button className="theme" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
    </div></header>
    <main id="main" className="wrap">
      <section className="hero">
        <div className="hero-copy"><p className="meta">Muhammad Salman Hakim</p>
          <h1>Web developer<span className="period">.</span></h1>
          <p className="intro">I build WordPress websites and connect the systems behind them.</p>
          <div className="actions"><a className="primary" href="#projects">View my work <ArrowDown size={17}/></a><a href="#contact">Get in touch <ArrowUpRight size={17}/></a></div>
        </div>
        <aside className="hero-art" aria-label="Currently working as a programmer at Webstation Computer Centre">
          <div className="contours" aria-hidden="true"></div>
          <div className="current"><span className="meta">Current role</span><strong>Programmer</strong><span>Webstation Computer Centre</span></div>
        </aside>
      </section>
      <Projects/><Experience/>
      <section className="section split"><h2>Education</h2><div>{EDUCATION.map(edu =>
        <article className="entry" key={edu.id}><span className="meta">{edu.period}</span><h3>{edu.degree}</h3><p>{edu.institution}</p><p className="result">{edu.highlight}</p></article>)}</div></section>
      <section className="section split"><h2>Skills &amp; awards</h2><div>
        {SKILLS.map(group => <div className="skill" key={group.category}><h3>{group.category}</h3><Tags items={group.items}/></div>)}
        <article className="award"><span className="meta">Gold medal · i-Spike Innovation</span><h3>C++ Rush</h3><p>Awarded for designing and developing a game that helps students learn C++.</p></article>
      </div></section>
      <section className="section split contact" id="contact"><div><h2>Get in touch</h2><p>Teluk Intan, Perak, Malaysia</p></div>
        <div><a href="mailto:mmmsalmanhakim@gmail.com">mmmsalmanhakim@gmail.com <ArrowUpRight size={18}/></a>
          <a href="tel:+60174202904">+60 17-420 2904 <ArrowUpRight size={18}/></a></div>
      </section>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} Muhammad Salman Hakim</span><a href="#main">Back to top ↑</a></footer>
  </>;
}
