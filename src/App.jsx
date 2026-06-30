import { useState, useEffect, useRef } from 'react'
import './index.css'

/* ─── DATA ──────────────────────────────────────────── */
const skills = [
  { name: 'HTML/CSS', icon: '🎨', level: 85 },
  { name: 'JavaScript', icon: '🌐', level: 78 },
  { name: 'React', icon: '⚛️', level: 72 },
  { name: 'Vite', icon: '⚡', level: 70 },
  { name: 'Git', icon: '🔀', level: 65 },
  { name: 'Node.js', icon: '🟢', level: 50 },
  { name: 'MongoDB', icon: '🍃', level: 48 },
  { name: 'Express', icon: '🚂', level: 48 },
  { name: 'MySQL', icon: '🗄️', level: 45 },
  { name: 'Python', icon: '🐍', level: 40 },
  { name: 'Figma', icon: '🖌️', level: 55 },
  { name: 'REST API', icon: '🔗', level: 52 },
]

const projects = [
  {
    emoji: '🏠',
    gradient: 'linear-gradient(135deg, #1a0a2e, #2d1b69)',
    tags: ['Academic Project', 'MERN Stack', 'React'],
    title: 'House Rental Platform',
    desc: 'My academic project — a house rental web app with property listings, search & filtering, and user authentication. Built using React on the frontend with a Node.js + MongoDB backend.',
    demo: '#',
    code: 'https://github.com/grisshma',
  },
  {
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, #0a1a2e, #1b3a6e)',
    tags: ['React', 'Gemini AI', 'JavaScript'],
    title: 'AI Chatbot App',
    desc: 'A chatbot UI powered by Google Gemini API with a clean real-time chat interface and a responsive dark-themed design. Focused mainly on the frontend experience.',
    demo: '#',
    code: 'https://github.com/grisshma',
  },
  {
    emoji: '✅',
    gradient: 'linear-gradient(135deg, #0a2e1a, #1b6940)',
    tags: ['React', 'Hooks', 'CRUD'],
    title: 'Task Manager',
    desc: 'A simple and clean task management app built with React. Supports adding, editing, and deleting tasks using React state and hooks — great for practicing component-based UI.',
    demo: '#',
    code: 'https://github.com/grisshma',
  },
  {
    emoji: '🧘',
    gradient: 'linear-gradient(135deg, #2e0a1a, #691b3a)',
    tags: ['React', 'Vite', 'CSS'],
    title: 'SoulSpire Dashboard',
    desc: 'A productivity dashboard UI with a neon-purple anime aesthetic, built with React and Vite. A personal project exploring creative UI design and multi-section layouts.',
    demo: '#',
    code: 'https://github.com/grisshma',
  },
]

const contactLinks = [
  { label: 'GitHub', icon: '🐙', href: 'https://github.com/grisshma' },
  { label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/grishma-sitaula-4a1363328/' },
  { label: 'Email', icon: '✉️', href: 'mailto:grishmasitaula07@gmail.com' },
]

/* ─── HOOKS ─────────────────────────────────────────── */
function useScrollSpy() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

function useFadeInUp(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
}

/* ─── COMPONENTS ─────────────────────────────────────── */

function Navbar({ menuOpen, setMenuOpen }) {
  const scrolled = useScrollSpy()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="nav-logo" onClick={() => scrollTo('hero')} href="#hero">
        GS.
      </a>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} onClick={() => scrollTo(item.toLowerCase())}>
              {item}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="nav-cta"
            onClick={() => scrollTo('contact')}
          >
            Hire Me ✨
          </a>
        </li>
      </ul>
      <div
        className="nav-hamburger"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
        role="button"
      >
        <span style={menuOpen ? { transform: 'rotate(45deg) translateY(7px)' } : {}} />
        <span style={menuOpen ? { opacity: 0 } : {}} />
        <span style={menuOpen ? { transform: 'rotate(-45deg) translateY(-7px)' } : {}} />
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Available for work &amp; collaborations
        </div>

        <h1 className="hero-title">
          Hi, I'm{' '}
          <span className="hero-title-gradient">Grishma Sitaula</span>
          <br />
          Aspiring Frontend Developer
        </h1>

        <p className="hero-subtitle">
          21-year-old CSIT student from Belbari, Nepal — studying at Sushma
          College, Itahari. I love building UI and turning designs into
          real, working web pages. 🌸
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View My Work 🚀
          </a>
          <a href="#contact" className="btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Get In Touch →
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        Scroll
      </div>
    </section>
  )
}

function AboutSection() {
  const ref = useRef(null)
  useFadeInUp(ref)

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid fade-in-up" ref={ref}>
          <div className="about-image-wrap">
            <div className="about-avatar">
              <div className="about-avatar-bg" />
              <img
                src="/grishma.jpg"
                alt="Grishma Sitaula"
                className="about-avatar-photo"
              />
            </div>
            <div className="about-badge-floating">
              <span className="emoji">🇳🇵</span>
              <div>
                <strong>Belbari, Nepal</strong>
                <span>Province No. 1</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <p className="section-label">About Me</p>
            <h2 className="section-title">
              A fresher who loves to{' '}
              <span style={{ background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                learn &amp; build
              </span>
            </h2>

            <p>
              I'm <strong>Grishma Sitaula</strong>, a 21-year-old CSIT student at
              <strong> Sushma College, Itahari</strong>. I'm a fresher who enjoys
              building things with code — especially on the frontend where I can
              see my work come to life visually.
            </p>
            <p>
              I'm more comfortable with <strong>HTML, CSS, JavaScript &amp; React</strong>.
              I have some basic knowledge of backend tools like Node.js and MongoDB
              through my academic project — a House Rental platform — where I got
              my first taste of working on a real web application.
            </p>
            <p>
              I'm always learning, always curious, and always up for a new
              challenge. When I'm not coding, you'll find me enjoying the
              scenic beauty of eastern Nepal. 🏔️
            </p>

            <div className="about-stats">
              {[
                { number: '3+', label: 'Projects Built' },
                { number: '21', label: 'Years Young' },
                { number: 'CSIT', label: 'Degree Track' },
              ].map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCard({ skill, index }) {
  const ref = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    const bar = barRef.current
    if (!el || !bar) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          setTimeout(() => {
            bar.style.width = `${skill.level}%`
          }, 200 + index * 50)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [skill.level, index])

  return (
    <div
      className="skill-card fade-in-up"
      ref={ref}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <span className="skill-icon">{skill.icon}</span>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-bar-wrap">
        <div className="skill-bar" ref={barRef} />
      </div>
    </div>
  )
}

function SkillsSection() {
  const ref = useRef(null)
  useFadeInUp(ref)

  return (
    <section id="skills">
      <div className="container">
        <div ref={ref} className="fade-in-up">
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-desc">
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  useFadeInUp(ref)

  return (
    <div
      className="project-card fade-in-up"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="project-thumbnail" style={{ background: project.gradient }}>
        <span className="project-thumbnail-emoji">{project.emoji}</span>
      </div>
      <div className="project-body">
        <div className="project-tags">
          {project.tags.map((t) => (
            <span className="project-tag" key={t}>{t}</span>
          ))}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="project-links">
          <a href={project.demo} className="project-link project-link-primary">
            ↗ Live Demo
          </a>
          <a href={project.code} className="project-link project-link-secondary">
            ⌨ Code
          </a>
        </div>
      </div>
    </div>
  )
}

function ProjectsSection() {
  const ref = useRef(null)
  useFadeInUp(ref)

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div ref={ref} className="fade-in-up">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc">
            A few projects I've built while learning — from academic assignments to personal experiments with React.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const ref = useRef(null)
  useFadeInUp(ref)

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner fade-in-up" ref={ref}>
          <div className="contact-icon">📬</div>
          <h2 className="contact-title">Let's Build Something Together</h2>
          <p className="contact-subtitle">
            Have a project in mind or just want to say hi? My inbox is always open. I'd love to hear from you!
          </p>

          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span>{link.icon}</span>
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="mailto:grishmasitaula07@gmail.com"
            className="contact-email-btn"
          >
            ✉️ grishmasitaula07@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed &amp; built with ❤️ by <span>Grishma Sitaula</span> · {new Date().getFullYear()}
      </p>
    </footer>
  )
}

/* ─── APP ROOT ──────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
