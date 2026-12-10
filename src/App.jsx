import { lazy, Suspense, useEffect, useState } from "react";
const HeroScene = lazy(() => import("./components/HeroScene.jsx"));
import { profile, featured, skills, process } from "./content.js";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <a href="#top" className="nav__mark" aria-label="Back to top">
        P<em>i</em>
      </a>
      <nav>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact" className="nav__cta">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Suspense fallback={<div className="hero-scene" />}><HeroScene /></Suspense>
      <div className="hero__inner wrap">
        {profile.available && (
          <p className="pill">
            <span className="dot" /> Available for new projects
          </p>
        )}
        <h1 className="hero__title">
          <span className="line">{profile.firstName}</span>
          <span className="line line--italic">Imogu</span>
        </h1>
        <p className="hero__role">
          {profile.role} <span>·</span> React <span>·</span> Python <span>·</span> Three.js
        </p>
        <p className="hero__lede">{profile.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#work">See my work</a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
      </div>
      <a className="scroll-hint" href="#work" aria-label="Scroll to work">
        <span />
      </a>
    </section>
  );
}

function Work() {
  const f = featured;
  return (
    <section className="section work" id="work">
      <div className="wrap">
        <div className="section__head reveal">
          <p className="eyebrow">Selected work</p>
          <h2>One shop, built end to end.</h2>
        </div>

        <article className="case">
          <a className="case__hero reveal" href={f.url} target="_blank" rel="noreferrer">
            <img src={f.images[0].src} alt={f.images[0].alt} />
            <span className="case__visit">Visit live site ↗</span>
          </a>

          <div className="case__meta reveal">
            <div>
              <p className="eyebrow">{f.kind}</p>
              <h3>{f.name}</h3>
              <p className="case__summary">{f.summary}</p>
            </div>
            <dl>
              <div><dt>Role</dt><dd>{f.role}</dd></div>
              <div><dt>Year</dt><dd>{f.year}</dd></div>
              <div><dt>Live</dt><dd><a href={f.url} target="_blank" rel="noreferrer">{f.url.replace("https://", "")}</a></dd></div>
              <div><dt>Stack</dt><dd className="tags">{f.stack.map((s) => <span key={s}>{s}</span>)}</dd></div>
            </dl>
          </div>

          <div className="case__block reveal">
            <h4>The brief</h4>
            <p>{f.challenge}</p>
          </div>

          <div className="case__approach">
            {f.approach.map((a, i) => (
              <div className="approach reveal" key={a.title} style={{ "--d": `${i * 90}ms` }}>
                <span className="approach__n">0{i + 1}</span>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>

          <div className="case__gallery">
            {f.images.slice(1).map((img) => (
              <figure className={`reveal ${img.shot ? "shot" : ""}`} key={img.src}>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <figcaption>{img.alt}</figcaption>
              </figure>
            ))}
          </div>

          <div className="case__block reveal">
            <h4>What I built</h4>
          </div>
          <ul className="features">
            {f.features.map((x, i) => (
              <li className="reveal" key={x.title} style={{ "--d": `${(i % 3) * 80}ms` }}>
                <h5>{x.title}</h5>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
          <p className="case__credit reveal">{f.credit}</p>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__grid">
        <div className="reveal">
          <p className="eyebrow">About</p>
          <h2>Design and code, <em>in the same hands.</em></h2>
        </div>
        <div className="about__text reveal">
          <p className="about__intro">{profile.intro}</p>
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <div className="wrap offclock">
        <p className="eyebrow reveal">Off the clock</p>
        <div className="offclock__grid">
          {profile.facts.map((f, i) => (
            <div className="fact reveal" key={f.label} style={{ "--d": `${i * 90}ms` }}>
              <span className="fact__label">{f.label}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap process">
        {process.map((s, i) => (
          <div className="process__step reveal" key={s.n} style={{ "--d": `${i * 90}ms` }}>
            <span>{s.n}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <div className="section__head reveal">
          <p className="eyebrow">Toolkit</p>
          <h2>What I work with.</h2>
        </div>
        <div className="skills__grid">
          {skills.map((g, i) => (
            <div className="skill reveal" key={g.group} style={{ "--d": `${i * 90}ms` }}>
              <h4>{g.group}</h4>
              <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact__inner reveal">
        <p className="eyebrow">Contact</p>
        <h2>Have a project in mind?</h2>
        <p>I'm open to freelance work and full-time roles. Tell me what you're building.</p>
        <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="contact__links">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ))}
        </div>
      </div>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Based in {profile.location}</span>
      </footer>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
