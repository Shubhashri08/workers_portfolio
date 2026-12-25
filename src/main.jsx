import FooterWave from "./FooterWave";
import Crumb from "./Crumb";
import Skills from "./Skills";
import { createRoot } from "react-dom/client";
import { useState, useRef, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import Harbour from "./Harbour";
import resume from "./assets/Shubhashri_Sriram_Resume.pdf?inline";
import aboutArt from "./assets/about.webp";
import { profile } from "./content";
import "./style.css";

const { projects, roles, links } = profile;
const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.55 },
};
function Contacts() {
  return (
    <div className="links">
      {Object.entries(links).map(([name, url]) => (
        <a key={name} href={url}>
          {name} ↗
        </a>
      ))}
    </div>
  );
}
function Header() {
  return (
    <header>
      <a className="logo" href="#top" aria-label="Shubhashri Sriram home">
        SS
      </a>
      <nav>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href={resume} download="Shubhashri_Sriram_Resume.pdf">
          Résumé ↓
        </a>
        <a className="pill" href="#contact">
          Say hello ↗
        </a>
      </nav>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="intro"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="hand">
          <i aria-hidden="true">〃</i>Hi, I’m
        </span>
        <h1>
          Shubhashri
          <br />
          Sriram<span>.</span>
        </h1>
        <p id="tagline">
          <strong>{profile.role}</strong> {profile.tagline}
        </p>
      </motion.div>
      <Harbour />
    </section>
  );
}
function Work({ open }) {
  return (
    <section id="work">
      <h2>
        Selected work <span>✳</span>
      </h2>
      <div className="cards">
        {projects.map(({ name, summary, art, publication }, i) => (
          <motion.button
            key={name}
            className="project"
            aria-haspopup="dialog"
            onClick={() => open(i)}
            whileTap={{ scale: 0.98 }}
          >
            <span className={"cover " + art}>
              {art === "containers" && (
                <span className="ship" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, n) => (
                    <i key={n} />
                  ))}
                </span>
              )}
              {art === "city" && (
                <span className="viewfinder" aria-hidden="true" />
              )}
              <span className="title">{name}</span>
            </span>
            <span className="summary">{summary}</span>
            {publication && (
              <span className="publication">IEEE conference paper</span>
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <motion.section {...reveal} id="about">
      <img
        className="about-art"
        src={aboutArt}
        width="1536"
        height="1024"
        loading="lazy"
        alt="A woman in orange headphones working on a silver laptop beside a mug of coffee."
      />
      <div>
        <h2>A little about me</h2>
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a
          className="underline"
          href={resume}
          download="Shubhashri_Sriram_Resume.pdf"
        >
          Download résumé ↓
        </a>
      </div>
    </motion.section>
  );
}
function Experience() {
  return (
    <section className="experience">
      <h2>Experience</h2>
      <div id="roles">
        {roles.map(([org, title, desc], i) => (
          <motion.details
            key={org}
            {...reveal}
            transition={{ delay: i * 0.09, duration: 0.4 }}
          >
            <summary>
              <strong>{org}</strong>
              {title}
            </summary>
            <p>{desc}</p>
          </motion.details>
        ))}
      </div>
    </section>
  );
}
function Detail({ page, open }) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  const p = projects[page];
  return (
    <dialog
      ref={dialog}
      aria-labelledby="heading"
      onClose={() => open(null)}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <form method="dialog">
        <button aria-label="Close">×</button>
      </form>
      <article>
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 id="heading" aria-live="polite">
            {p.name}
          </h2>
          <strong>{p.summary}</strong>
          <p>{p.detail}</p>
          {p.publication && <p className="credit">{p.publication}</p>}
          <small>{p.tools}</small>
          <div className="resources">
            {Object.entries(p.resources).map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} ↗
              </a>
            ))}
          </div>
          <p>
            <button
              onClick={() => {
                dialog.current.scrollTop = 0;
                open((page + 1) % projects.length);
              }}
            >
              Next project →
            </button>
          </p>
        </motion.div>
      </article>
    </dialog>
  );
}
function App() {
  const [page, open] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Work open={open} />
        <About />
        <Skills />
        <Experience />
      </main>
      <footer>
        <FooterWave />
        <section id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">
              Say hello<span>.</span>
            </h2>
            <Contacts />
          </div>
          <motion.a
            className="mail"
            href="#top"
            aria-label="Fly back to the top"
            initial={{ opacity: 0, x: 65, y: 35 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            whileHover={{ y: -12 }}
            transition={{ duration: 0.6 }}
          />
        </section>
        <Crumb />
        <span>© {new Date().getFullYear()} Shubhashri Sriram</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      {page !== null && <Detail page={page} open={open} />}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
