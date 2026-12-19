import { useEffect, useState } from "react";
import AOS from "aos";
import { profile, skills, projects, education } from "./data.js";

const API = (
  import.meta.env.VITE_API_URL ||
  "https://naveen-portfolio-backend-zsoo.onrender.com"
)
  .trim()
  .replace(/\/+$/, "");
const links = ["About", "Skills", "Projects", "Education", "Contact"];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--shadow" : ""}`}>
      <a href="#top" className="nav__logo" aria-label="Naveen home">
        NK<span>.</span>
      </a>
      <button
        className="nav__toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`nav__links ${open ? "is-open" : ""}`}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
        <a className="nav__hire" href="#contact" onClick={() => setOpen(false)}>
          Hire me
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero__text" data-aos="fade-right">
        <p className="eyebrow">
          <span className="dot" /> Available for opportunities
        </p>
        <p className="hero__hello">Hello, I'm</p>
        <h1>
          {profile.name}
          <span>.</span>
        </h1>
        <h2>
          {profile.role} <span>| MERN Stack Developer</span>
        </h2>
        <p className="lead">{profile.summary}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            Explore Projects
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
          <a
            className="btn btn--light"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </a>
        </div>
        <div className="hero__social">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>
      <div className="hero__visual" data-aos="fade-left" data-aos-delay="150">
        <div className="hero__shape">
          <div className="profile-card">
            <div className="profile-card__top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="profile-card__avatar"><img src="/public/images/profile.png" alt="" height={115} width={115} style={{borderRadius:"60px"}}/></div>
            <p className="profile-card__name">{profile.name}</p>
            <p className="profile-card__role">Full Stack Developer</p>
            <div className="profile-card__line"></div>
            <div className="profile-card__skills">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
            <p className="profile-card__code">
              const <b>passion</b> = "Building for the web";
            </p>
          </div>
          <span className="float-tag float-tag--one">React.js</span>
          <span className="float-tag float-tag--two">MERN Stack</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    ["03", "Projects"],
    ["MERN", "Technology"],
    ["2026", "Graduate"],
  ];
  return (
    <section id="about" className="section container">
      <div className="section-heading" data-aos="fade-up">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me</span>
        </h2>
      </div>
      <div className="about">
        <div className="about__text" data-aos="fade-right">
          <h3>Turning ideas into useful web experiences.</h3>
          <p>
            I'm a Computer Science graduate from Kumbakonam, Tamil Nadu, with an
            interest in frontend and full stack web development. I started with
            HTML, CSS and JavaScript, and then developed my skills in React and
            the MERN stack through practical projects.
          </p>
          <p>
            My projects include a fashion e-commerce website with product
            browsing, authentication, cart, wishlist, checkout and an admin
            dashboard. I enjoy learning, solving problems and writing clean,
            understandable code.
          </p>
          <a className="text-link" href="#contact">
            Let's connect <span>→</span>
          </a>
        </div>
        <div className="stats" data-aos="fade-left" data-aos-delay="100">
          {stats.map(([number, label]) => (
            <div className="card stat" key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const tabs = ["All", ...Object.keys(skills)];
  const [tab, setTab] = useState("All");
  const shown = tab === "All" ? Object.values(skills).flat() : skills[tab];

  return (
    <section id="skills" className="section section--soft">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use to build web applications.
          </p>
        </div>
        <div
          className="tabs"
          role="tablist"
          aria-label="Skill categories"
          data-aos="fade-up"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={`tab ${tab === item ? "is-active" : ""}`}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="chips" data-aos="fade-up" data-aos-delay="100">
          {shown.map((skill) => (
            <span className="chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section container">
      <div className="section-heading" data-aos="fade-up">
        <p className="section-label">WHAT I'VE BUILT</p>
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p className="section-subtitle">
          A selection of projects that demonstrate my practical skills.
        </p>
      </div>
      <div className="grid">
        {projects.map((project, index) => (
          <article
            className="card project"
            key={project.title}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="project__number">0{index + 1}</div>
            <p className="project__type">{project.type}</p>
            <h3>{project.title}</h3>
            <p className="project__description">{project.text}</p>
            <ul className="tags">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="project__links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Preview ↗
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer">
                  Source Code ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section section--soft">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <p className="section-label">MY BACKGROUND</p>
          <h2>Education</h2>
        </div>
        <ol className="timeline">
          {education.map((item, index) => (
            <li
              className="card"
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <span className="timeline__year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();

    if (!API) {
      setStatus({
        state: "error",
        text: "Contact service is not configured. Please use the email link.",
      });
      return;
    }

    setStatus({ state: "sending", text: "Sending your message..." });

    try {
      const response = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const responseText = await response.text();
      let data = {};
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          "Server response was not valid. Please try again later.",
        );
      }

      if (!response.ok) {
        throw new Error(
          data.error || "Message could not be sent. Please try again.",
        );
      }

      setForm({ name: "", email: "", message: "" });
      setStatus({
        state: "success",
        text: "Thank you! Your message was sent successfully.",
      });
    } catch (error) {
      let message = error.message || "Something went wrong.";
      if (error instanceof TypeError) {
        message =
          "Unable to connect to the contact server. Please try again or email me directly.";
      }
      setStatus({ state: "error", text: message });
    }
  };

  return (
    <section id="contact" className="section container">
      <div className="section-heading" data-aos="fade-up">
        <p className="section-label">HAVE A PROJECT OR OPPORTUNITY?</p>
        <h2>
          Let's <span>Connect</span>
        </h2>
        <p className="section-subtitle">
          Feel free to reach out for opportunities, collaborations or a
          conversation.
        </p>
      </div>
      <div className="contact">
        <div className="contact__info" data-aos="fade-right">
          <h3>Let's work together.</h3>
          <p>
            I'm open to frontend developer, React developer and junior MERN
            stack opportunities.
          </p>
          <div className="contact__detail">
            <span className="contact__icon">@</span>
            <div>
              <small>Email</small>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
          <div className="contact__detail">
            <span className="contact__icon">⌖</span>
            <div>
              <small>Location</small>
              <p>{profile.location}</p>
            </div>
          </div>
          <div className="contact__detail">
            <span className="contact__icon">↗</span>
            <div>
              <small>LinkedIn</small>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                Connect with me
              </a>
            </div>
          </div>
        </div>
        <form
          className="card form"
          onSubmit={submit}
          data-aos="fade-left"
          data-aos-delay="100"
        >
          <label>
            Your Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your name"
              maxLength="80"
              required
            />
          </label>
          <label>
            Your Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              placeholder="Enter your email"
              maxLength="120"
              required
            />
          </label>
          <label>
            Your Message
            <textarea
              name="message"
              value={form.message}
              onChange={change}
              placeholder="Tell me about your opportunity..."
              rows="5"
              maxLength="2000"
              required
            />
          </label>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={status.state === "sending"}
          >
            {status.state === "sending" ? "Sending..." : "Send Message →"}
          </button>
          {status.text && (
            <p className={`notice notice--${status.state}`}>{status.text}</p>
          )}
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
      easing: "ease-out",
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React.
          </p>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
