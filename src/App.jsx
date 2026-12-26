import { useEffect, useState } from 'react'
const WA='https://wa.me/919142125265?text='+encodeURIComponent('Hi Murshid, I want a website')
const projects=[
 ['Panto Furniture Website','01 · React · Bootstrap','Responsive React website built from a Figma design.','t1','Panto Furniture','col-lg-7','https://github.com/murshidgulam'],
 ['Notes Management App','02 · Node · Express · EJS','Full-stack notes app with CRUD operations.','t2','My Notes','col-lg-5','https://github.com/murshidgulam/notes-management-app'],
 ['Student Dashboard','03 · HTML · CSS · JS','Dashboard UI with sidebar and dark mode.','t3','Dashboard','col-lg-5','https://murshidgulam.github.io/Projects/student-dashboard/'],
]
const services=[
 ['Business Website','₹10,000–18,000','5 pages, mobile-first, WhatsApp enquiry, basic SEO.'],
 ['Landing Page ⭐','₹5,000–8,000','One-page site with call & WhatsApp buttons.'],
 ['Fixes & Redesign','₹3,000–6,000','Mobile layout, speed, design improvements.'],
]
const skills=['HTML5','CSS3','JavaScript','React','Bootstrap','Node.js','Express','EJS','MongoDB','Git','GitHub','Figma']
export default function App(){
 const [light,setLight]=useState(()=>localStorage.getItem('theme')==='light')
 useEffect(()=>{document.body.classList.toggle('light',light);localStorage.setItem('theme',light?'light':'dark')},[light])
 return <>
 <nav className="navpill">
  <a className="serif fs-4" href="#top">Murshid</a>
  <div className="d-none d-md-flex gap-4">
   <a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a>
  </div>
  <button className="toggle" onClick={()=>setLight(!light)}>{light?'🌙 DARK':'☀ LIGHT'}</button>
 </nav>

 <header className="hero" id="top"><img className="hero-photo" src="murshid.png" alt="Md Gulam Murshid"/><div className="reveal hero-content">
  <p className="mono"><span className="dot"></span>Frontend Developer · India</p>
  <h1>Md Gulam<br/><em>Murshid</em></h1>
  <p className="lead2">I build clean, fast websites with React — for businesses that want customers, and teams that want quality.</p>
  <div className="d-flex gap-4 justify-content-center align-items-center flex-wrap mt-4">
   <a className="btn-pill" href="#contact">Hire me ↓</a>
   <a className="link-u" href="resume.pdf" download>Download CV ↗</a>
  </div>
  <div className="row mt-5 pt-4 rule text-start w-100">
   <div className="col-6"><p className="mono">Scroll ↓</p></div>
   <div className="col-6 text-end"><p className="mono">Since 2026 · Smart Hive</p></div>
  </div>
 </div></header>

 <div className="container"><div className="row rule py-5 g-4">
  <div className="col-md-4 stat"><strong>3<i>+</i></strong><p>Projects built &amp; shipped</p></div>
  <div className="col-md-4 stat"><strong>2026</strong><p>Junior Developer, Smart Hive</p></div>
  <div className="col-md-4 stat"><strong>2029</strong><p>B.Tech ECE, SMVDU</p></div>
 </div></div>

 <section id="about"><div className="container">
  <p className="mono">01 / The person behind the work</p>
  <h2 className="mt-3">Engineering mind,<br/><em>builder's ambition.</em></h2>
  <div className="row align-items-center g-5 mt-3">
   <div className="col-lg-12">
    <p className="lead2 mx-0 text-start">Beginner-to-intermediate frontend, beginner backend — improving every week through real projects. Frontend internship completed at Smart Hive Technologies (Jun–Jul 2026), continuing as Junior Developer since August 2026.</p>
    <div className="mt-4">{skills.map(s=><span className="pill" key={s}>{s}</span>)}</div>
   </div>
  </div>
 </div></section>

 <section id="work" className="rule"><div className="container">
  <p className="mono">02 / Selected work</p>
  <h2 className="mt-3 mb-5">Work that<br/><em>speaks first.</em></h2>
  <div className="row g-5">{projects.map(([t,meta,d,cls,img,col,link])=>(
   <div className={col} key={t}><a className="proj" href={link} target="_blank" rel="noreferrer">
    <div className={`thumb ${cls}`}>{img}</div>
    <p className="mono mt-3">{meta}</p>
    <h3 className="serif fs-1">{t}</h3>
    <p className="muted">{d}</p><span className="link-u">Explore ↗</span>
   </a></div>))}
  </div>
 </div></section>

 <section id="services" className="rule"><div className="container">
  <p className="mono">03 / Services</p>
  <h2 className="mt-3 mb-5">Honest pricing,<br/><em>no surprises.</em></h2>
  <div className="row g-4">{services.map(([t,p,d])=>(
   <div className="col-md-4" key={t}><div className="card2">
    <p className="mono">{t}</p><p className="price">{p}</p><p className="muted">{d}</p>
    <a className="link-u" href={WA} target="_blank" rel="noreferrer">Enquire ↗</a>
   </div></div>))}
  </div>
  <p className="muted mt-4">50% advance · 50% on delivery</p>
 </div></section>

 <section id="certifications" className="rule"><div className="container">
  <p className="mono">04 / Certifications</p>
  <h2 className="mt-3 mb-5">Learning,<br/><em>certified.</em></h2>
  <div className="row g-4"><div className="col-md-8"><div className="card2 cert-card">
   <p className="mono">CodeWithHarry · December 2026</p>
   <h3 className="serif fs-2 mt-2">Ultimate Web Development Course 2026 — Build Modern Websites</h3>
   <p className="muted mt-2">Completed the full web development course covering HTML, CSS, JavaScript, React, Node.js, Express.js and MongoDB.</p>
   <p className="mono cert-id">Credential ID · CWH-THE-ULTIMATE-WEB-DEV-COURSE-OCPA6KR5</p>
   <a className="link-u" href="./certificate.pdf" target="_blank" rel="noreferrer">View Certificate ↗</a>
  </div></div></div>
 </div></section>

 <section id="contact" className="rule text-center"><div className="container">
  <p className="mono"><span className="dot"></span>Available for freelance &amp; internships</p>
  <h2 className="mt-3">Let's build<br/><em>something great.</em></h2>
  <a className="btn-pill mt-4" href={WA} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
  <p className="muted mt-4">Reply within a day · Free first consultation · <a className="link-u" href="mailto:gulammurshid775@gmail.com">gulammurshid775@gmail.com</a></p>
 </div></section>

 <footer><div className="container d-flex justify-content-between flex-wrap gap-3">
  <span className="serif fs-3">Murshid</span>
  <span>
   <a className="link-u me-3" href="https://github.com/murshidgulam" target="_blank" rel="noreferrer">GitHub</a>
   <a className="link-u me-3" href="https://www.linkedin.com/in/mdgulammurshid" target="_blank" rel="noreferrer">LinkedIn</a>
   <a className="link-u" href="#top">Back to top ↑</a>
  </span>
 </div>
 <div className="container mt-4 d-flex justify-content-between flex-wrap">
  <p className="mono">© {new Date().getFullYear()} Md Gulam Murshid · React + Bootstrap</p>
  <p className="mono">India ↗ The world</p>
 </div></footer>
 </>
}
