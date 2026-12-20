import { useEffect, useState } from 'react'

const WA = 'https://wa.me/919142125265?text='

const projects = [
  {
    title: 'Panto Furniture Website',
    desc: 'Responsive furniture website built from a Figma design at Smart Hive — reusable React components, hero, products, materials, testimonials and footer.',
    tech: 'React.js · Vite · Bootstrap 5 · CSS',
    tag: 'React · Figma to Code',
    mockTitle: 'Make your interior more minimalistic & modern',
    mockBtn: 'Shop Now',
    cls: 'mock-teal',
    link: null,
    linkText: null,
  },
  {
    title: 'Notes Management App',
    desc: 'Server-rendered web app for creating and editing notes, with full route and page flows on Node.js and Express.',
    tech: 'Node.js · Express.js · EJS · MongoDB',
    tag: 'Node · Express · EJS',
    mockTitle: 'My Notes',
    mockLines: ['✎ Meeting notes — edited today', '✎ Project ideas — edited yesterday'],
    cls: 'mock-slate',
    link: 'https://github.com/murshidgulam/notes-management-app',
    linkText: 'View on GitHub →',
  },
  {
    title: 'Student Dashboard',
    desc: 'Responsive dashboard for attendance, subjects and marks — interactive sidebar and dark mode toggle.',
    tech: 'HTML · CSS · JavaScript',
    tag: 'HTML · CSS · JavaScript',
    mockTitle: 'Student Dashboard',
    mockLines: ['Attendance 92% · Marks 8.4 CGPA'],
    mockBtn: 'View Subjects',
    cls: 'mock-stone',
    link: 'https://murshidgulam.github.io/Projects/student-dashboard/',
    linkText: 'View Live Demo →',
  },
]

const skills = [
  { title: 'Frontend Development', level: 'Beginner to intermediate — my strongest area', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap 5', 'Responsive design', 'Figma to code'] },
  { title: 'Backend Fundamentals', level: 'Beginner — actively practising', items: ['Node.js', 'Express.js', 'EJS templates', 'MongoDB & Mongoose basics', 'REST API basics'] },
  { title: 'Tools & Workflow', level: 'Used in daily work', items: ['Git & GitHub', 'VS Code', 'Figma', 'Vite', 'npm'] },
]

const strengths = [
  { title: 'Production Experience', desc: 'Working as Junior Developer at Smart Hive Technologies after completing my frontend internship there — real team, real deadlines.' },
  { title: 'Figma to Code', desc: 'I turn Figma designs into responsive React interfaces, like the Panto Furniture website built during my internship.' },
  { title: 'Honest Skill Level', desc: 'Beginner-to-intermediate frontend, beginner backend. I tell you exactly what I can and cannot do — no inflated claims.' },
  { title: 'Fast Learner', desc: 'B.Tech ECE student building software skills in parallel, practising JavaScript, React and Node.js every week.' },
]

const plans = [
  { name: 'Landing Page', price: '₹5,000–8,000', features: ['One-page responsive website', 'WhatsApp & call buttons', 'Google Maps & contact section', 'Delivered in 5–7 days'], wa: 'Hi Murshid, I want a landing page' },
  { name: 'Business Website', price: '₹10,000–18,000', popular: true, features: ['Up to 5 pages (Home, About, Services, Gallery, Contact)', 'Mobile-first responsive design', 'WhatsApp enquiry integration', 'Basic SEO setup', 'Delivered in 10–14 days'], wa: 'Hi Murshid, I want a business website' },
  { name: 'Fixes & Redesign', price: '₹3,000–6,000', features: ['Fix broken mobile layout', 'Speed & design improvements', 'Add sections or pages', 'Delivered in 3–5 days'], wa: 'Hi Murshid, I want my website fixed' },
]

function Navbar({ dark, toggle }) {
  const [open, setOpen] = useState(false)
  const links = [['Projects', '#work'], ['Skills', '#skills'], ['Experience', '#experience'], ['About', '#about'], ['Freelance', '#freelance']]
  return (
    <nav className="navbar navbar-expand-lg fixed-top portfolio-nav">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#top">Murshid<span className="accent">.</span></a>
        <div className="d-flex align-items-center gap-2 order-lg-3">
          <button className="btn theme-btn" onClick={toggle} aria-label="Toggle dark mode" title="Toggle theme">{dark ? '☀️' : '🌙'}</button>
          <a className="btn btn-accent fw-semibold" href="#contact">Hire Me</a>
          <button className="navbar-toggler" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
        <div className={`collapse navbar-collapse order-lg-2 ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto me-3">
            {links.map(([label, href]) => (
              <li className="nav-item" key={href}><a className="nav-link" href={href} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <span className="badge availability mb-3">● Open to internships, frontend roles &amp; freelance projects</span>
            <h1 className="display-5 fw-bold">Frontend Developer building <span className="grad">reliable, responsive</span> web applications.</h1>
            <p className="lead muted mt-3">
              I’m Md Gulam Murshid, Junior Developer at Smart Hive Technologies and B.Tech ECE student at SMVDU (2029).
              I build interfaces with React, JavaScript, HTML and CSS, and I’m strengthening my backend skills with Node.js, Express and MongoDB.
            </p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <a href="#work" className="btn btn-accent btn-lg">View Projects</a>
              <a href="https://www.linkedin.com/in/mdgulammurshid" target="_blank" rel="noreferrer" className="btn btn-outline-accent btn-lg">LinkedIn</a>
              <a href="resume.pdf" className="btn btn-outline-accent btn-lg" download>Download Resume</a>
            </div>
            <div className="row stats mt-5">
              <div className="col-4"><strong>3+</strong><span>Projects shipped</span></div>
              <div className="col-4"><strong>React</strong><span>Primary frontend stack</span></div>
              <div className="col-4"><strong>2029</strong><span>B.Tech graduation</span></div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="card profile-card text-center p-4">
              <img src="murshid.png" alt="Md Gulam Murshid" className="profile-photo mx-auto" />
              <h2 className="h4 fw-bold mt-3 mb-1">Md Gulam Murshid</h2>
              <p className="muted mb-1">Junior Developer @ Smart Hive Technologies</p>
              <p className="muted">B.Tech ECE, SMVDU ’29</p>
              <div className="d-flex flex-wrap justify-content-center gap-2 mt-2">
                {['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Node.js', 'MongoDB'].map((s) => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function SectionHead({ kicker, title }) {
  return (
    <div className="mb-4">
      <p className="kicker">{kicker}</p>
      <h2 className="fw-bold">{title}</h2>
    </div>
  )
}

function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead kicker="Selected Work" title={<>Projects I’ve <span className="grad">built</span></>} />
        <div className="row g-4">
          {projects.map((p) => (
            <div className="col-md-6 col-lg-4" key={p.title}>
              <article className="card project-card h-100">
                <div className={`mock ${p.cls}`}>
                  <span className="mock-tag">{p.tag}</span>
                  <strong>{p.mockTitle}</strong>
                  {p.mockLines?.map((l) => <span className="mock-line" key={l}>{l}</span>)}
                  {p.mockBtn && <span className="mock-btn">{p.mockBtn}</span>}
                </div>
                <div className="card-body d-flex flex-column">
                  <h3 className="h5 fw-bold">{p.title}</h3>
                  <p className="muted flex-grow-1">{p.desc}</p>
                  <p className="tech">{p.tech}</p>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="project-link">{p.linkText}</a>}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHead kicker="Technical Skills" title={<>What I <span className="grad">work with</span></>} />
        <div className="row g-4">
          {skills.map((s) => (
            <div className="col-md-4" key={s.title}>
              <div className="card h-100 p-4">
                <h3 className="h5 fw-bold">{s.title}</h3>
                <p className="accent fw-semibold small">{s.level}</p>
                <ul className="skill-list">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <h3 className="h4 fw-bold mt-5 mb-3">Why hire me</h3>
        <div className="row g-4">
          {strengths.map((s) => (
            <div className="col-md-6 col-lg-3" key={s.title}>
              <div className="card h-100 p-4">
                <h4 className="h6 fw-bold">{s.title}</h4>
                <p className="muted mb-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const timeline = [
    { role: 'Junior Developer', org: 'Smart Hive Technologies', period: 'Aug 2026 – Present', desc: 'Continuing after my internship, building frontend features with React and JavaScript in a production team.' },
    { role: 'Frontend Development Intern', org: 'Smart Hive Technologies', period: 'Jun 2026 – Jul 2026', desc: 'Built responsive interfaces including the Panto Furniture website from a Figma design. Internship completed with certificate.' },
    { role: 'B.Tech, Electronics & Communication', org: 'Shri Mata Vaishno Devi University', period: '2025 – 2029', desc: 'Engineering degree alongside a focused push into software development.' },
  ]
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead kicker="About & Experience" title={<>Developer by practice, <span className="grad">student by degree</span></>} />
        <div className="row g-5">
          <div className="col-lg-5">
            <p className="muted">
              I started with HTML, CSS and JavaScript, moved into React during my Smart Hive internship, and now I’m
              practising backend fundamentals with Node.js, Express, EJS and MongoDB. I’m honest about my level:
              beginner-to-intermediate frontend, beginner backend — and improving every week through real projects.
            </p>
            <p className="muted">
              I’m looking for frontend / full-stack internships where I can contribute and grow, and I take a small
              number of freelance website projects for local businesses.
            </p>
            <a href="https://github.com/murshidgulam" target="_blank" rel="noreferrer" className="btn btn-outline-accent">GitHub: @murshidgulam</a>
          </div>
          <div className="col-lg-7" id="experience">
            <div className="timeline">
              {timeline.map((t) => (
                <div className="timeline-item" key={t.role}>
                  <p className="accent fw-semibold small mb-1">{t.period}</p>
                  <h3 className="h5 fw-bold mb-1">{t.role}</h3>
                  <p className="fw-semibold mb-1">{t.org}</p>
                  <p className="muted">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Freelance() {
  return (
    <section id="freelance" className="section alt">
      <div className="container">
        <SectionHead kicker="Freelance Services" title={<>Websites for <span className="grad">local businesses</span></>} />
        <p className="muted mb-4">Simple terms: 50% advance to start, 50% on delivery. Domain and hosting stay in your name. Two revision rounds included.</p>
        <div className="row g-4">
          {plans.map((plan) => (
            <div className="col-md-4" key={plan.name}>
              <div className={`card h-100 p-4 position-relative ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <span className="badge popular-badge">Popular</span>}
                <h3 className="h5 fw-bold">{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <ul className="skill-list flex-grow-1">
                  {plan.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <a className="btn btn-accent w-100 mt-3" target="_blank" rel="noreferrer" href={WA + encodeURIComponent(plan.wa)}>Start on WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-box text-center">
          <h2 className="fw-bold">Let’s <span className="grad">connect</span></h2>
          <p className="muted mx-auto contact-text">
            I am open to frontend and full-stack internship opportunities, and a small number of freelance website
            projects. The fastest way to reach me is LinkedIn or email — my resume is one click away.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            <a href="https://www.linkedin.com/in/mdgulammurshid" target="_blank" rel="noreferrer" className="btn btn-accent btn-lg">Connect on LinkedIn</a>
            <a href="mailto:gulammurshid775@gmail.com" className="btn btn-outline-accent btn-lg">Email Me</a>
            <a href="resume.pdf" download className="btn btn-outline-accent btn-lg">Resume</a>
          </div>
          <p className="mt-4 mb-0">
            <a href="https://github.com/murshidgulam" target="_blank" rel="noreferrer" className="social-link">GitHub</a>
            <span className="muted"> · </span>
            <a href="https://www.linkedin.com/in/mdgulammurshid" target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark' } catch { return false }
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light')
    document.body.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark])

  return (
    <>
      <Navbar dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Freelance />
        <Contact />
      </main>
      <footer className="footer text-center">
        <div className="container">
          <p className="mb-0 muted">© {new Date().getFullYear()} Md Gulam Murshid · Built with React &amp; Bootstrap</p>
        </div>
      </footer>
      <a className="wa-float" href={WA + encodeURIComponent('Hi Murshid, I want a website')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.7 28l6.3-1.6c1.5.8 3.2 1.2 5 1.2 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.8c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3.3.9.9-3.2-.2-.3c-.9-1.4-1.4-3-1.4-4.8 0-4.9 4-8.9 8.9-8.9s8.9 4 8.9 8.9-4 8.8-9 8.8zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-2.9-1.4-4.8-4.4-5-4.6-.2-.2.1-.4.5-.8.1-.1.2-.3.3-.4.1-.2 0-.3 0-.4l-.8-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3z"/></svg>
      </a>
    </>
  )
}
