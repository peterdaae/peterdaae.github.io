import { useState } from "react";
import { EMAIL, LINKS, projectGroups, skills, experience, education } from "./data";

const NAV = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <nav className="nav">
        <a href="#top" className="nav-avatar" aria-label="Back to top">
          <img src="/avatar.jpg" alt="" />
        </a>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${EMAIL}`} className="btn btn-light btn-nav">
          <MailIcon />
          Email
        </a>
        <button
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <h1 className="hero-name" aria-label="Peter Daae">
        Peter
      </h1>
      <div className="hero-content">
        <p className="hero-tagline">
          iOS developer in Swift &amp; SwiftUI,{" "}
          <br />
          building with React &amp; React Native
        </p>
        <div className="hero-actions">
          <a href={`mailto:${EMAIL}`} className="btn btn-light">
            <MailIcon />
            Email me
          </a>
          <a href="#projects" className="btn btn-outline">
            <BoltIcon />
            See my projects
          </a>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="eyebrow">Projects</p>
      <h2 className="section-title">Things I've built</h2>
      {projectGroups.map((group) => (
        <div className="project-group" key={group.title}>
          <h3 className="group-title">{group.title}</h3>
          <div className="project-grid">
            {group.projects.map((p) => (
              <a
                key={p.repo}
                href={`${LINKS.github}/${p.repo}`}
                target="_blank"
                rel="noreferrer"
                className={`card ${p.featured ? "card-featured" : ""}`}
              >
                <div className="card-head">
                  <h4>{p.name}</h4>
                  <ArrowIcon />
                </div>
                <p>{p.description}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </div>
      ))}
      <a href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn btn-outline more">
        All projects on GitHub <ArrowIcon />
      </a>
    </section>
  );
}

function Timeline({ items }) {
  return (
    <ul className="timeline">
      {items.map((item) => (
        <li key={item.role + item.period}>
          <span className="period">{item.period}</span>
          <div>
            <strong>{item.role}</strong> <span className="muted">· {item.place}</span>
            {item.text && <p>{item.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <p className="eyebrow">About</p>
      <h2 className="section-title">Hi, I'm Peter</h2>
      <div className="about-intro">
        <p>
          I'm an IT student at Kristiania in Bergen, specializing in frontend and mobile development.
          My main focus is native iOS apps with Swift, SwiftUI and SwiftData, and I also build
          cross-platform apps and web apps with React, React Native and TypeScript.
        </p>
        <p>
          Before programming I spent years running cafés and leading teams, which taught me to stay
          calm under pressure, solve problems quickly and care about the people using what I make. I
          speak Norwegian and English.
        </p>
      </div>

      <div className="skills">
        {skills.map((s) => (
          <div className="skill" key={s.label}>
            <h3 className="group-title">{s.label}</h3>
            <ul className="tags">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="about-cols">
        <div>
          <h3 className="group-title">Experience</h3>
          <Timeline items={experience} />
        </div>
        <div>
          <h3 className="group-title">Education</h3>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <p className="eyebrow">Contact</p>
      <h2 className="section-title">Let's work together</h2>
      <p className="contact-text">
        Looking for an iOS or React developer, or just want to say hi? Send me an email.
      </p>
      <a href={`mailto:${EMAIL}`} className="btn btn-light btn-big">
        <MailIcon />
        {EMAIL}
      </a>
      <ul className="socials">
        <li><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a></li>
        <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a></li>
        <li><a href={LINKS.stackoverflow} target="_blank" rel="noreferrer">Stack Overflow <ArrowIcon /></a></li>
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main className="frame">
        <Hero />
        <Projects />
        <About />
        <Contact />
        <footer className="footer">© {new Date().getFullYear()} Peter Daae · Bergen, Norway</footer>
      </main>
    </div>
  );
}
