import { useEffect, useRef, useState } from 'react'
const WA='https://wa.me/919142125265?text='+encodeURIComponent('Hi Murshid, I want a website')
const projects=[
 {title:'Panto Furniture Website',meta:'01 · Landing Page',tags:['React','Bootstrap','Figma'],
  desc:'A responsive landing page for a furniture brand, built in React with Bootstrap from a Figma design — clean layout and a mobile-friendly experience.',
  features:['Built from a Figma design','Responsive, mobile-first layout','React components with Bootstrap styling'],
  links:[]},
 {title:'Notes Management App',meta:'02 · Full-Stack App',tags:['Node.js','Express','EJS','MongoDB'],
  desc:'A full-stack notes app where users create their own account and manage their personal notes, with MongoDB storing users and notes.',
  features:['Sign up, login and logout','Passwords stored hashed','Create, edit and delete notes','MongoDB database'],
  links:[]},
 {title:'Student Dashboard',meta:'03 · Frontend UI',tags:['HTML','CSS','JavaScript'],
  desc:'A purely frontend student dashboard built with HTML, CSS and JavaScript — attendance, subjects and notifications at a glance, with subject cards and a marks table.',
  features:['Attendance, subjects & notifications summary','Subject cards','Marks and grades table','No backend — pure frontend'],
  links:[['Live Site ↗','https://murshidgulam.github.io/Projects/student-dashboard/']]},
]
const journey=[
 {when:'2025',title:'Started at SMVDU',desc:'Began my B.Tech in Electronics and Communication Engineering at Shri Mata Vaishno Devi University, Katra (2025–2029).'},
 {when:'2025–26',title:'Learning Web Development',desc:'Learned HTML, CSS, JavaScript and React, and built my first projects — including the Panto Furniture landing page and the Student Dashboard.'},
 {when:'Jun–Jul 2026',title:'Frontend Internship',desc:'Frontend Development Intern at Smart Hive Technologies — built responsive user interfaces and completed the internship with a certificate.'},
 {when:'Dec 2026',title:'Certified',desc:'Completed the CodeWithHarry Ultimate Web Development Course 2026 — Build Modern Websites.',link:['View Certificate ↗','./certificate.pdf']},
 {when:'Now',title:'DSA in Java',desc:'Solving DSA problems in Java every day, deepening my MERN stack skills, and building toward an SDE internship.',now:true},
]
const services=[
 ['Business Website','₹10,000–18,000','5 pages, mobile-first, WhatsApp enquiry, basic SEO.'],
 ['Landing Page ⭐','₹5,000–8,000','One-page site with call & WhatsApp buttons.'],
 ['Fixes & Redesign','₹3,000–6,000','Mobile layout, speed, design improvements.'],
]
const skills=['HTML5','CSS3','JavaScript','React','Bootstrap','Node.js','Express','EJS','MongoDB','Git','GitHub','Figma']
const I=({c,children})=>(<svg className="skill-icon" viewBox="0 0 24 24" aria-hidden="true" style={{color:c}}>{children}</svg>)
const T=({children,x=12,y=16,size=9})=>(<text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="700" fill="currentColor" fontFamily="Inter,system-ui,sans-serif">{children}</text>)
const skillIcons={
 'HTML5':<I c="#E34F26"><path d="M4 3h16l-1.5 17L12 22l-6.5-2L4 3z" fill="currentColor" opacity=".18"/><path d="M4 3h16l-1.5 17L12 22l-6.5-2L4 3z" fill="none" stroke="currentColor" strokeWidth="1.6"/><T>5</T></I>,
 'CSS3':<I c="#1572B6"><path d="M4 3h16l-1.5 17L12 22l-6.5-2L4 3z" fill="currentColor" opacity=".18"/><path d="M4 3h16l-1.5 17L12 22l-6.5-2L4 3z" fill="none" stroke="currentColor" strokeWidth="1.6"/><T>3</T></I>,
 'JavaScript':<I c="#D9A400"><rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" opacity=".2"/><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6"/><T size={8}>JS</T></I>,
 'React':<I c="#149ECA"><circle cx="12" cy="12" r="2" fill="currentColor"/><g fill="none" stroke="currentColor" strokeWidth="1.4"><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></g></I>,
 'Bootstrap':<I c="#7952B3"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity=".2"/><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6"/><T>B</T></I>,
 'Node.js':<I c="#539E43"><path d="M12 2.5 20.5 7.2v9.6L12 21.5 3.5 16.8V7.2L12 2.5z" fill="currentColor" opacity=".18"/><path d="M12 2.5 20.5 7.2v9.6L12 21.5 3.5 16.8V7.2L12 2.5z" fill="none" stroke="currentColor" strokeWidth="1.6"/><T size={7.5}>JS</T></I>,
 'Express':<I c="currentColor"><T size={8}>ex</T></I>,
 'EJS':<I c="#B4CA65"><T size={8}>&lt;/&gt;</T></I>,
 'MongoDB':<I c="#47A248"><path d="M12 2.5c3.2 3.4 5 6.8 5 10.2a5 5 0 0 1-9.4 2.2C6.4 11.4 8.4 6.4 12 2.5z" fill="currentColor" opacity=".25"/><path d="M12 2.5c3.2 3.4 5 6.8 5 10.2a5 5 0 0 1-9.4 2.2C6.4 11.4 8.4 6.4 12 2.5z" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M12 8v13" stroke="currentColor" strokeWidth="1.5"/></I>,
 'Git':<I c="#F05032"><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="2.5" transform="rotate(45 12 12)" fill="currentColor" opacity=".18"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="2.5" transform="rotate(45 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="9" cy="9" r="1.7" fill="currentColor"/><circle cx="15" cy="15" r="1.7" fill="currentColor"/><path d="M9 9l4.5 4.5" stroke="currentColor" strokeWidth="1.5"/></I>,
 'GitHub':<I c="currentColor"><circle cx="12" cy="10.5" r="7" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M7.5 5.5 6 3.8M16.5 5.5 18 3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><circle cx="9.3" cy="10" r="1.1" fill="currentColor"/><circle cx="14.7" cy="10" r="1.1" fill="currentColor"/><path d="M9.5 21c.6-2.4.4-3.8-1-5M14.5 21c-.6-2.4-.4-3.8 1-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></I>,
 'Figma':<I c="#A259FF"><path d="M8.5 2.5h3.5v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#F24E1E"/><path d="M12 2.5h3.5a3.5 3.5 0 0 1 0 7H12v-7z" fill="#FF7262"/><path d="M8.5 9.5H12v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#A259FF"/><circle cx="15.5" cy="13" r="3.5" fill="#1ABCFE"/><path d="M8.5 16.5H12v2.6a3.5 3.5 0 1 1-3.5-3.5v.9z" fill="#0FAF83"/></I>,
}
const skillTag={'HTML5':'HTML','CSS3':'CSS','JavaScript':'JavaScript','React':'React','Bootstrap':'Bootstrap','Node.js':'Node.js','Express':'Express','EJS':'EJS','MongoDB':'MongoDB','Figma':'Figma'}
function useInView(){
 const ref=useRef(null);const [inView,setInView]=useState(false)
 useEffect(()=>{const el=ref.current;if(!el)return
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setInView(true);return}
  const ob=new IntersectionObserver(([e])=>{if(e.isIntersecting){setInView(true);ob.disconnect()}},{threshold:.35})
  ob.observe(el);return()=>ob.disconnect()},[])
 return [ref,inView]
}
function CountUp({to,from=0,suffix=''}){
 const [ref,inView]=useInView();const [val,setVal]=useState(from)
 useEffect(()=>{if(!inView)return
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setVal(to);return}
  let raf;const t0=performance.now(),dur=1300
  const tick=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3)
   setVal(Math.round(from+(to-from)*e));if(k<1)raf=requestAnimationFrame(tick)}
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[inView,to,from])
 return <span ref={ref}>{val}{suffix&&<i>{suffix}</i>}</span>
}
function Stats(){
 const [ref,inView]=useInView()
 const stats=[
  {to:3,from:0,suffix:'+',label:'Projects built & shipped',href:'#work'},
  {to:2026,from:2019,suffix:'',label:'Frontend Internship, Smart Hive',href:'#about'},
  {to:2029,from:2022,suffix:'',label:'B.Tech ECE, SMVDU',href:'#about'},
 ]
 return <div className="container"><div ref={ref} className={`row rule py-5 g-4 stats-row${inView?' in-view':''}`}>
  {stats.map((st,i)=>(
   <div className="col-md-4 stat" key={st.label} style={{'--d':`${i*0.15}s`}}>
    <a className="stat-link" href={st.href} aria-label={`${st.label} — go to section`}>
     <strong><CountUp to={st.to} from={st.from} suffix={st.suffix}/></strong><p>{st.label}</p>
    </a>
   </div>))}
 </div></div>
}

function Journey(){
 const listRef=useRef(null);const fillRef=useRef(null);const [active,setActive]=useState(null)
 useEffect(()=>{
  const list=listRef.current,fill=fillRef.current;if(!list||!fill)return
  const items=[...list.querySelectorAll('.journey-item')]
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   fill.style.height='100%';items.forEach(el=>el.classList.add('in'));return}
  let raf=0
  const update=()=>{raf=0
   const rect=list.getBoundingClientRect(),vh=window.innerHeight,mark=vh*0.78
   const k=Math.max(0,Math.min(1,(mark-rect.top)/rect.height))
   fill.style.height=`${k*100}%`
   items.forEach(el=>{if(el.getBoundingClientRect().top<mark)el.classList.add('in')})}
  const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update)}
  update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll)
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)cancelAnimationFrame(raf)}
 },[])
 return <section id="journey" className="rule"><div className="container">
  <p className="mono">02 / Journey</p>
  <h2 className="mt-3 mb-5">The road<br/><em>so far.</em></h2>
  <div className="journey" ref={listRef}>
   <div className="journey-line" aria-hidden="true"><div className="journey-fill" ref={fillRef}></div></div>
   {journey.map((m,i)=>(
    <div className={`journey-item${active===i?' journey-active':''}`} key={m.title}>
     <span className={`journey-dot${m.now?' journey-dot-now':''}`} aria-hidden="true"></span>
     <button type="button" className="journey-card" aria-pressed={active===i}
      onClick={()=>setActive(active===i?null:i)}>
      <p className="mono journey-when">{m.when}</p>
      <h3 className="serif fs-3 mt-1">{m.title}</h3>
      <p className="muted mt-2 mb-0">{m.desc}</p>
     </button>
     {m.link&&<p className="journey-link"><a className="link-u" href={m.link[1]} target="_blank" rel="noreferrer">{m.link[0]}</a></p>}
    </div>))}
  </div>
 </div></section>
}

export default function App(){
 const [light,setLight]=useState(()=>localStorage.getItem('theme')==='light')
 const [activeSkill,setActiveSkill]=useState(null)
 const [skillsRef,skillsInView]=useInView()
 const [contactRef,contactInView]=useInView()
 const [copied,setCopied]=useState(false)
 const copyEmail=async()=>{try{await navigator.clipboard.writeText('gulammurshid775@gmail.com');setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{}}
 useEffect(()=>{document.body.classList.toggle('light',light);localStorage.setItem('theme',light?'light':'dark')},[light])
 return <>
 <nav className="navpill">
  <a className="serif fs-4" href="#top">Murshid</a>
  <div className="d-none d-md-flex gap-4">
   <a href="#about">About</a><a href="#journey">Journey</a><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a>
  </div>
  <button className="toggle" onClick={()=>setLight(!light)}>{light?'🌙 DARK':'☀ LIGHT'}</button>
 </nav>

 <header className="hero" id="top"><picture><source srcSet="https://murshidgulam.github.io/Portfolio/ProfilePicture.PNG" type="image/png"/><img className="hero-photo" src="https://murshidgulam.github.io/Portfolio/ProfilePicture.PNG" alt="Md Gulam Murshid" width="433" height="577" loading="eager" fetchPriority="high"/></picture><div className="reveal hero-content">
  <p className="mono"><span className="dot"></span>Frontend Developer · India</p>
  <h1>Md Gulam<br/><em>Murshid</em></h1>
  <p className="lead2">I build clean, fast websites with React — for businesses that want customers, and teams that want quality.</p>
  <div className="d-flex gap-4 justify-content-center align-items-center flex-wrap mt-4">
   <a className="btn-pill" href="#contact">Hire me ↓</a>
   <a className="link-u" href="resume.pdf" download>Download CV ↗</a>
  </div>
 </div></header>

 <main>
 <Stats/>

 <section id="about"><div className="container">
  <p className="mono">01 / The person behind the work</p>
  <h2 className="mt-3">Engineering mind,<br/><em>builder's ambition.</em></h2>
  <div className="row align-items-center g-5 mt-3">
   <div className="col-lg-12">
    <p className="lead2 mx-0 text-start">Beginner-to-intermediate frontend, beginner backend — improving every week through real projects. Frontend internship completed at Smart Hive Technologies (Jun–Jul 2026). Now focused on building real projects, DSA in Java, and MERN depth.</p>
    <div ref={skillsRef} className={`mt-4 skills-wrap${skillsInView?' in-view':''}`}>{skills.map((s,i)=>(
     <button type="button" key={s} style={{'--d':`${i*0.05}s`}} aria-pressed={activeSkill===s}
      className={`pill skill-pill${activeSkill===s?' active':''}`}
      onClick={()=>setActiveSkill(activeSkill===s?null:s)}>{skillIcons[s]}{s}</button>))}
     {activeSkill&&<p className="muted mt-3 skill-hint">{skillTag[activeSkill]?`Projects using ${activeSkill} are highlighted below.`:`${activeSkill} is part of my toolkit.`}</p>}
    </div>
   </div>
  </div>
 </div></section>

 <Journey/>

 <section id="work" className="rule"><div className="container">
  <p className="mono">03 / Selected work</p>
  <h2 className="mt-3 mb-5">Work that<br/><em>speaks first.</em></h2>
  <div className="row g-4">{projects.map(pr=>(
   <div className="col-md-6 col-lg-4" key={pr.title}><article className={`card2 proj-card${activeSkill&&skillTag[activeSkill]&&pr.tags.includes(skillTag[activeSkill])?' proj-highlight':''}`}>
    <p className="mono">{pr.meta}</p>
    <h3 className="serif fs-2 mt-2">{pr.title}</h3>
    <p className="muted mt-2">{pr.desc}</p>
    <ul className="proj-features">{pr.features.map(f=><li key={f}>{f}</li>)}</ul>
    <div className="mt-3">{pr.tags.map(t=><span className="pill" key={t}>{t}</span>)}</div>
    {pr.links.length>0&&<div className="proj-links">{pr.links.map(([label,href])=>(
     <a className="link-u" key={href} href={href} target="_blank" rel="noreferrer">{label}</a>))}
    </div>}
   </article></div>))}
  </div>
 </div></section>

 <section id="services" className="rule"><div className="container">
  <p className="mono">04 / Services</p>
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
  <p className="mono">05 / Certifications</p>
  <h2 className="mt-3 mb-5">Learning,<br/><em>certified.</em></h2>
  <div className="row g-4"><div className="col-md-8"><div className="card2 cert-card">
   <p className="mono">CodeWithHarry · December 2026</p>
   <h3 className="serif fs-2 mt-2">Ultimate Web Development Course 2026 — Build Modern Websites</h3>
   <p className="muted mt-2">Completed the full web development course covering HTML, CSS, JavaScript, React, Node.js, Express.js and MongoDB.</p>
   <p className="mono cert-id">Credential ID · CWH-THE-ULTIMATE-WEB-DEV-COURSE-OCPA6KR5</p>
   <a className="link-u" href="./certificate.pdf" target="_blank" rel="noreferrer">View Certificate ↗</a>
  </div></div></div>
 </div></section>

 <section id="contact" className="rule text-center"><div ref={contactRef} className={`container contact-wrap${contactInView?' in-view':''}`}>
  <p className="mono contact-reveal" style={{'--d':'0s'}}><span className="dot dot-pulse"></span>Available for freelance &amp; internships</p>
  <h2 className="mt-3 contact-reveal" style={{'--d':'.12s'}}>Let's build<br/><em>something great.</em></h2>
  <div className="contact-reveal" style={{'--d':'.24s'}}>
   <a className="btn-pill btn-wa mt-4" href={WA} target="_blank" rel="noreferrer">
    <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>
    Chat on WhatsApp ↗</a>
  </div>
  <p className="muted mt-4 contact-reveal" style={{'--d':'.36s'}}>Reply within a day · Free first consultation · <a className="link-u" href="mailto:gulammurshid775@gmail.com">gulammurshid775@gmail.com</a>{' '}
   <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">{copied?'Copied ✓':'Copy'}</button></p>
 </div></section>
 </main>

 <footer><div className="container d-flex justify-content-between flex-wrap gap-3">
  <span className="serif fs-3">Murshid</span>
  <span>
   <a className="link-u footer-link me-3" href="https://github.com/murshidgulam" target="_blank" rel="noreferrer">GitHub</a>
   <a className="link-u footer-link me-3" href="https://www.linkedin.com/in/mdgulammurshid" target="_blank" rel="noreferrer">LinkedIn</a>
   <a className="link-u footer-link" href="#top">Back to top ↑</a>
  </span>
 </div>
 <div className="container mt-4 d-flex justify-content-between flex-wrap">
  <p className="mono">© {new Date().getFullYear()} Md Gulam Murshid · React + Bootstrap</p>
  <p className="mono">India ↗ The world</p>
 </div></footer>
 </>
}
