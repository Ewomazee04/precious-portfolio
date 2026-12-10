import { lazy, Suspense, useEffect, useState } from "react";
const HeroScene = lazy(() => import("./components/HeroScene.jsx"));
import { profile, featured, skills, process } from "./content.js";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    // In and out: items replay their entrance every time they come back into view.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const clamp = (v) => Math.min(1, Math.max(0, v));

// One scroll loop drives everything: progress bar, hero parallax and the
// section "peel" (each section lifts in from below and folds away above).
function useScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const peels = [...document.querySelectorAll(".peel")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--progress", max > 0 ? window.scrollY / max : 0);
      root.style.setProperty("--hero", clamp(window.scrollY / vh));
      for (const el of peels) {
        const r = el.getBoundingClientRect();
        const enter = clamp((vh - r.top) / (vh * 0.55));
        const leave = clamp((vh * 0.35 - r.bottom) / (vh * 0.35));
        el.style.setProperty("--enter", enter.toFixed(3));
        el.style.setProperty("--leave", leave.toFixed(3));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide while scrolling down, come back the moment you scroll up
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
      const ids = ["contact", "skills", "about", "work"];
      const current = ids.find((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.4;
      });
      setActive(current || "");
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const link = (id, label, extra = "") => (
    <a href={`#${id}`} className={`${extra} ${active === id ? "is-active" : ""}`.trim()}>{label}</a>
  );
  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""} ${hidden ? "nav--hidden" : ""}`}>
      <span className="nav__progress" aria-hidden="true" />
      <a href="#top" className="nav__mark" aria-label="Back to top">
        P<em>i</em>
      </a>
      <nav>
        {link("work", "Work")}
        {link("about", "About")}
        {link("skills", "Skills")}
        {link("contact", "Contact", "nav__cta")}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Suspense fallback={<div className="hero-scene" />}><HeroScene /></Suspense>
      <div className="hero__inner wrap hero__parallax">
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
    <section className="section work peel" id="work">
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
    <section className="section about peel" id="about">
      <div className="wrap about__grid">
        <div className="reveal">
          <p className="eyebrow">About</p>
          <h2>Design and code, <em>in the same hands.</em></h2>
          {profile.photo && (
            <figure className="portrait">
              <span className="portrait__ring" aria-hidden="true" />
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            </figure>
          )}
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
    <section className="section skills peel" id="skills">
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
    <section className="section contact peel" id="contact">
      <div className="wrap contact__inner reveal">
        <p className="eyebrow">Contact</p>
        <h2>Have a project in mind?</h2>
        <p>I'm open to freelance work and full-time roles. Tell me what you're building.</p>
        <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        {profile.links.some((l) => l.href) && (
        <div className="contact__links">
          {profile.links.filter((l) => l.href).map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ))}
        </div>
        )}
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
  useScrollFx();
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
