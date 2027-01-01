import { useEffect, useRef, useState } from "react";
import ProjectArt from "./Art";
import DotSkyline from "./DotSkyline";
import { EMAIL, LINKS, projectGroups, experience, education } from "./data";

const allProjects = projectGroups.flatMap((g) => g.projects.map((p) => ({ ...p, group: g.title })));
const featuredProjects = allProjects.filter((p) => p.featured);
const otherProjects = allProjects.filter((p) => !p.featured);

// A choice with two values, kept as data-<name> on <html> so the CSS can use it. The script in
// index.html sets the first value from the saved choice or the system settings.
function useChoice(name, first, second) {
  const [value, setValue] = useState(() => document.documentElement.dataset[name] || first);
  function toggle() {
    const next = value === first ? second : first;
    document.documentElement.dataset[name] = next;
    try {
      localStorage.setItem(name, next);
    } catch {
      // Storage can be blocked. The choice then lasts until the page is closed.
    }
    setValue(next);
  }
  return [value, toggle];
}

function Header({ theme, onToggle }) {
  return (
    <header className="header">
      <div className="wrap">
        <a href="#top" className="logo">Peter Daae</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme"
          onClick={onToggle}
          aria-label={theme === "dark" ? "Use light mode" : "Use dark mode"}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 2.5A7.5 7.5 0 0 1 10 17.5Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Oslo",
});

function BergenTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 5000);
    return () => clearInterval(timer);
  }, []);
  return <p className="time">Bergen, Norway <span>{time}</span></p>;
}

function Hero({ theme, motion, onToggleMotion }) {
  return (
    <div className="hero" id="top">
      <div className="wrap">
        <BergenTime />
        <h1>
          Hi, I'm Peter. <span>I make iOS apps and <span className="nowrap">full-stack</span> projects.</span>
        </h1>
        <p className="lead">
          I'm an IT student in Bergen, working with Swift, React and TypeScript.
        </p>
        <div className="links">
          <a className="button" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="button quiet" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="button quiet" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="scene">
        <DotSkyline theme={theme} motion={motion} />
        <button type="button" className="motion" onClick={onToggleMotion}>
          Motion {motion}
        </button>
      </div>
    </div>
  );
}

// The words go from grey to full colour as the text moves up the screen.
function ScrollText({ children }) {
  const ref = useRef(null);
  const words = children.split(" ");
  const [lit, setLit] = useState(0);
  useEffect(() => {
    function update() {
      const box = ref.current.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.4;
      const progress = (start - box.top) / (start - end + box.height * 0.5);
      setLit(Math.round(Math.min(1, Math.max(0, progress)) * words.length));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [words.length]);
  return (
    <p className="statement" ref={ref}>
      {words.map((word, i) => (
        <span key={i} className={i < lit ? "lit" : undefined}>{word} </span>
      ))}
    </p>
  );
}

function ProjectTile({ project }) {
  return (
    <li>
      <a className="tile" href={`${LINKS.github}/${project.repo}`} target="_blank" rel="noreferrer">
        <div className="tile-art"><ProjectArt repo={project.repo} /></div>
        <div className="tile-text">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p className="tech">{project.tech}</p>
        </div>
      </a>
    </li>
  );
}

function MoreProjects() {
  const row = useRef(null);
  function scroll(direction) {
    row.current.scrollBy({ left: direction * 320 });
  }
  return (
    <div className="more">
      <div className="wrap more-head">
        <h2>More projects</h2>
        <div className="arrows">
          <button type="button" onClick={() => scroll(-1)} aria-label="Show previous projects">←</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Show next projects">→</button>
        </div>
      </div>
      <ul className="cards" ref={row}>
        {otherProjects.map((p) => (
          <li key={p.repo}>
            <a className="card" href={`${LINKS.github}/${p.repo}`} target="_blank" rel="noreferrer">
              <span className="group">{p.group}</span>
              <h3>{p.name}</h3>
              {p.description && <p>{p.description}</p>}
              <p className="tech">{p.tech}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function List({ title, items }) {
  return (
    <div className="list">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.text}>
            <span>{item.text}</span>
            <span className="period">{item.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [theme, toggleTheme] = useChoice("theme", "light", "dark");
  const [motion, toggleMotion] = useChoice("motion", "on", "off");
  return (
    <>
      <a href="#projects" className="skip">Skip to projects</a>
      <Header theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero theme={theme} motion={motion} onToggleMotion={toggleMotion} />

        <section id="projects">
          <div className="wrap">
            <h2>Selected projects</h2>
            <ul className="tiles">
              {featuredProjects.map((p) => (
                <ProjectTile key={p.repo} project={p} />
              ))}
            </ul>
          </div>
          <MoreProjects />
        </section>

        <section id="about" className="about">
          <div className="wrap">
            <h2 className="label">About</h2>
            <ScrollText>
              I study IT with a focus on frontend and mobile development at Kristiania in Bergen. I
              like making apps that are simple to use, both on iOS and across the full stack.
            </ScrollText>
            <div className="about-grid">
              <div className="about-text">
                <img src="/avatar.jpg" alt="Peter holding a brown Labrador by the sea" width="140" height="140" />
                <p>Through school I've also worked with Java, Kotlin, C and Python.</p>
                <p>
                  Before I started programming I worked in cafés for years, a lot of it as a
                  manager. I still work shifts at Starbucks next to my studies.
                </p>
              </div>
              <div>
                <List title="Work" items={experience} />
                <List title="Education" items={education} />
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Say hello.</h2>
            <p className="email">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>
              You can also find me on{" "}
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{" "}
              <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a> and{" "}
              <a href={LINKS.stackoverflow} target="_blank" rel="noreferrer">Stack Overflow</a>.
            </p>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <p>Peter Daae, {new Date().getFullYear()}</p>
        <p>This website was made in combination with Claude.</p>
      </footer>
    </>
  );
}
