import { EMAIL, LINKS, projectGroups, experience, education } from "./data";

function Header() {
  return (
    <header className="header">
      <a href="#top" className="logo">Peter Daae</a>
      <nav>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </nav>
    </header>
  );
}

function Intro() {
  return (
    <section className="intro" id="top">
      <img src="/avatar.jpg" alt="" className="avatar" />
      <h1>Hi, I'm Peter.</h1>
      <p>
        I'm a student in Bergen who mostly makes iOS apps with Swift and SwiftUI. I also work with
        React and React Native.
      </p>
      <p className="links">
        <a href={`mailto:${EMAIL}`}>Email</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projectGroups.map((group) => (
        <div key={group.title} className="group">
          <h3>{group.title}</h3>
          <ul className="projects">
            {group.projects.map((p) => (
              <li key={p.repo}>
                <a href={`${LINKS.github}/${p.repo}`} target="_blank" rel="noreferrer">
                  {p.name}
                </a>
                {p.description && <span> – {p.description}</span>}
                <span className="tech">{p.tech}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p>
        More on <a href={LINKS.github} target="_blank" rel="noreferrer">my GitHub</a>.
      </p>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.text}>
          <span className="period">{item.period}</span>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <p>
        I study IT with a focus on frontend and mobile development at Kristiania in Bergen. I like
        making apps that are simple to use, and iOS is where I spend most of my time. Through school
        I've also worked with Java, Kotlin, C, Python and C#/.NET.
      </p>
      <p>
        Before I started programming I worked in cafés for years, a lot of it as a manager. I still
        work shifts at Starbucks next to my studies.
      </p>
      <h3>Work</h3>
      <List items={experience} />
      <h3>Education</h3>
      <List items={education} />
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>
        The easiest way to reach me is by email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>
        You can also find me on <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{" "}
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a> and{" "}
        <a href={LINKS.stackoverflow} target="_blank" rel="noreferrer">Stack Overflow</a>.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer>Peter Daae, {new Date().getFullYear()}</footer>
    </>
  );
}
