"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink, ChevronDown, Code2, Server, Database, Cloud, Terminal, Smartphone, Download } from "lucide-react";
import {
  Card,
  Tag,
  LiveBadge,
  MutedBadge,
  AvailabilityBadge,
  StatCard,
  ThemeToggle,
} from "@sarthak/ui";

const ROLES = ["Senior Software Developer", "Node.js Engineer", "Full Stack Developer", "React & Next.js Dev", "AWS & Cloud Builder"];

function TypeWriter() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const role = ROLES[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < role.length) setText(role.slice(0, text.length + 1));
        else setTimeout(() => setDeleting(true), 1800);
      } else {
        if (text.length > 0) setText(text.slice(0, -1));
        else { setDeleting(false); setRoleIdx((roleIdx + 1) % ROLES.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);
  return (
    <span style={{background:"linear-gradient(135deg,#6366f1,#a78bfa,#38bdf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",fontWeight:600}}>
      {text}<span style={{animation:"pulse 1s infinite",color:"var(--cursor-color)"}}>|</span>
    </span>
  );
}

function FadeIn({ children, delay=0, className="" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

const skills = [
  { icon: <Code2 size={18}/>, label:"Frontend", items:["React.js","Next.js 16.2.9","TypeScript","Tailwind CSS","React Native"] },
  { icon: <Server size={18}/>, label:"Backend", items:["Node.js","Express.js","PHP","Python (Automation & Scripting)","JWT Auth","WebSockets"] },
  { icon: <Database size={18}/>, label:"Databases", items:["MySQL","MongoDB","PostgreSQL","DynamoDB","Redis"] },
  { icon: <Cloud size={18}/>, label:"Cloud & DevOps", items:["AWS Lambda","EC2","API Gateway","PM2","Nginx"] },
  { icon: <Terminal size={18}/>, label:"Tools", items:["Git","Postman","Cursor AI","GitHub Actions","Linux"] },
  { icon: <Smartphone size={18}/>, label:"Integrations", items:["REST API integration","LeadSquared","WebEngage","GupshupBot","Shopify","Callyzer"] },
  { icon: <Terminal size={18}/>, label:"AI & Automation", items:["LLMs / AI Integration","Data Science basics","Trading bot / algorithmic logic","Web scraping & automation (Selenium, APIs)"] },
  { icon: <Code2 size={18}/>, label:"Business Apps", items:["CRM / business apps","Vendor & inventory systems"] },
];

const experience = [
  { role:"Senior Software Developer", company:"Podo Sphere Technologies", location:"Jaipur, India", period:"Nov 2025 - Present", color:"#6366f1",
    keyAchievement:"Architected distributed pipeline processing 1L+ VAHAN records across 3 machines with zero data loss",
    points:["Building PodoCRM Field — React Native field sales app with GPS check-in and call analytics for Indian SMBs","Architected Digital Dekho (digital-dekho.in) — live vehicle RC lookup processing ~1 lakh VAHAN records","Built distributed extraction pipeline across 3 machines using Redis Redlock and Bull queues","Deployed on Ubuntu EC2 with PM2 2-instance cluster, MySQL, Nginx — resolved 429 concurrency issues"] },
  { role:"Full Stack Intern", company:"AssessHub", location:"Mumbai, India", period:"Feb 2025 - Oct 2025", color:"#38bdf8",
    keyAchievement:"Migrated full backend from Node.js to Next.js 16 TypeScript, cutting maintenance overhead across 10+ pages",
    points:["Migrated backend from Node.js to Next.js 16.2.9 API routes with TypeScript for improved maintainability","Built responsive UI with Tailwind CSS and modular React components across 10+ pages","Implemented dynamic data tables with sorting, filtering, and pagination for high-volume datasets"] },
  { role:"Software Engineering Intern", company:"The Sleep Company", location:"Mumbai, India", period:"Apr 2024 - Feb 2025", color:"#a78bfa",
    keyAchievement:"Designed WhatsApp onboarding journeys integrating Gupshup + LeadSquared + WebEngage for live e-commerce customers",
    points:["Built serverless architecture with AWS Lambda, API Gateway, DynamoDB for e-commerce workflows","Created RESTful APIs with JWT auth and CORS handling for customer-facing platform","Designed WhatsApp conversational journeys in Gupshup integrated with LeadSquared and WebEngage"] },
];

const projects = [
  { name:"AI & Automation Projects", desc:"A collection of automation tools including a Python trading bot and Instagram engagement automation, built to streamline repetitive tasks using APIs and scripted logic. Designed and built independently as private backend automation workflows.", oneLiner:"Private automation suite — trading signals and Instagram workflows running 24/7", stack:["Python","REST APIs","Selenium","cron","Automation scripting"], live:null, github:null, highlight:false, featured:true, needsRepoUrl:false, privateProject:true, expandable:true },
  { name:"Trading Bot Automation", desc:"An automated trading bot that monitors market data and evaluates predefined strategies and indicators. Designed and built the automation logic independently for private trading workflows.", stack:["Python","pandas","ccxt","Broker API"], live:null, github:null, highlight:false, needsRepoUrl:false, privateProject:true },
  { name:"Instagram Automation Bot", desc:"An Instagram automation tool for scheduled actions, engagement workflows, and account activity tracking. Built the end-to-end automation logic for a private social media workflow.", stack:["Python","Selenium","Instagram Graph API"], live:null, github:null, highlight:false, needsRepoUrl:false, privateProject:true },
  { name:"PodoCRM Field", desc:"React Native field sales CRM for Indian SMBs. GPS check-in, call analytics, role-based access for BDAs and managers.", oneLiner:"Field CRM with GPS check-ins for Indian SMB sales teams", stack:["React Native","Node.js","MySQL","Express"], live:null, github:"https://github.com/Sarthakpandey13", highlight:true, needsRepoUrl:true },
  { name:"Digital Dekho", desc:"Live vehicle RC lookup platform. VAHAN API processing ~1 lakh records via distributed 3-machine pipeline with Redis Redlock.", oneLiner:"Live vehicle RC lookup — 1L+ VAHAN records, distributed pipeline, production on EC2", stack:["Node.js","MySQL","Redis","PM2","EC2"], live:"https://digital-dekho.in", github:"https://github.com/Sarthakpandey13", highlight:true, needsRepoUrl:true },
  { name:"VAHAN Extractor", desc:"Distributed vehicle data extraction across 3 machines simultaneously. Bull queues, Redis Redlock, Excel splitting for success/error rows.", stack:["Node.js","Redis","Bull","Excel"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false, needsRepoUrl:true },
  { name:"Chit-Chat App", desc:"Real-time 1-on-1 and group chat with WebSocket-based messaging, room creation, and live user presence.", stack:["Node.js","MongoDB","WebSockets","Express"], live:null, github:"https://github.com/Sarthakpandey13/Chit-Chat---A-Chat-Application-", highlight:false, needsRepoUrl:false },
  { name:"Serverless E-commerce API", desc:"AWS Lambda + DynamoDB serverless pipeline for product catalog and orders with JWT auth and CORS handling.", stack:["AWS Lambda","DynamoDB","API Gateway","Node.js"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false, needsRepoUrl:true },
  { name:"Gupshup CRM Integration", desc:"WhatsApp journeys integrated with LeadSquared and WebEngage for automated customer onboarding and lead nurturing.", stack:["Gupshup","LeadSquared","WebEngage","Node.js"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false, needsRepoUrl:true },
];

const featuredProjectNames = new Set(["PodoCRM Field", "Digital Dekho", "AI & Automation Projects"]);

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const featuredProjects = projects.filter((p) => p.featured || featuredProjectNames.has(p.name));
  const moreProjects = projects.filter((p) => !p.featured && !featuredProjectNames.has(p.name));

  const projectCard = (p: typeof projects[number], i: number) => {
    const bannerClass = p.highlight ? "project-banner-production" : p.featured ? "project-banner-featured" : p.privateProject ? "project-banner-private" : "";
    return (
      <FadeIn key={p.name} delay={i*0.06}>
        <Card className="project-card" data-expandable={p.expandable ? "future-detail-page" : undefined} style={{padding:"1.5rem",height:"100%",display:"flex",flexDirection:"column",borderColor:p.highlight||p.featured?"#6366f133":undefined}}>
          {bannerClass && <div className={"project-banner "+bannerClass}/>}
          <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"0.5rem",flexWrap:"wrap"}}>
            {p.highlight && <LiveBadge />}
            {p.highlight && <span style={{fontSize:"10px",fontWeight:700,letterSpacing:"0.12em",color:"#a78bfa",textTransform:"uppercase" as const}}>PRODUCTION</span>}
            {p.featured&&!p.highlight&&<span style={{fontSize:"10px",fontWeight:700,letterSpacing:"0.12em",color:"#38bdf8",textTransform:"uppercase" as const}}>FEATURED</span>}
          </div>
          <h3 style={{fontSize:"16px",fontWeight:600,color:"var(--heading)",marginBottom:"0.4rem"}}>{p.name}</h3>
          {"oneLiner" in p && p.oneLiner && <p className="project-oneliner">{p.oneLiner as string}</p>}
          <p style={{fontSize:"13px",color:"var(--muted)",lineHeight:1.6,flex:1,marginBottom:"1rem"}}>{p.desc}</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"5px",marginBottom:"1rem"}}>{p.stack.map(t=><Tag key={t}>{t}</Tag>)}</div>
          <div style={{display:"flex",gap:"0.75rem",flexWrap:"wrap"}}>
            {p.privateProject
              ? <MutedBadge>Private Project</MutedBadge>
              : p.github && !p.needsRepoUrl && <a href={p.github} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--muted)",textDecoration:"none"}}><span style={{fontSize:"12px"}}>GH</span>GitHub</a>}
            {p.live&&<a href={p.live} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--accent)",textDecoration:"none"}}><ExternalLink size={14}/>Live</a>}
          </div>
        </Card>
      </FadeIn>
    );
  };

  return (
    <main style={{background:"var(--bg)",minHeight:"100vh",color:"var(--text)",fontFamily:"Inter,system-ui,sans-serif",overflowX:"hidden",transition:"background 0.3s, color 0.3s"}}>

      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"var(--nav-bg)":"transparent",backdropFilter:scrolled?"blur(12px)":"none",borderBottom:scrolled?"1px solid var(--border)":"1px solid transparent",transition:"all 0.3s",padding:"0 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:"60px"}}>
        <span style={{fontFamily:"monospace",color:"var(--accent)",fontWeight:500,fontSize:"15px"}}>sp<span style={{color:"var(--accent2)"}}>.dev</span></span>
        <div style={{display:"flex",alignItems:"center",gap:"1.5rem"}}>
          <div style={{display:"flex",gap:"2rem"}} className="nav-links">
            {["About","Skills","Experience","Projects","Contact"].map(s=>(
              <a key={s} href={`#${s.toLowerCase()}`} style={{fontSize:"13px",color:"var(--muted)",textDecoration:"none"}}>{s}</a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </nav>

      {/* HERO */}
      <section style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 1.5rem",position:"relative",textAlign:"center"}}>
        <div className="hero-orb-primary"/>
        <div className="hero-orb-secondary"/>
        <div className="hero-grid-bg"/>
        <FadeIn delay={0.05}>
          <AvailabilityBadge>Open to work</AvailabilityBadge>
          <motion.div
            className="hero-avatar"
            initial={{scale:0.6,opacity:0}}
            animate={{scale:1,opacity:1}}
            transition={{duration:0.5,ease:[0.34,1.56,0.64,1],delay:0.15}}
          >SP</motion.div>
          <p style={{fontFamily:"monospace",fontSize:"13px",color:"#6366f1",marginBottom:"0.75rem",letterSpacing:"0.1em"}}>{"// hello world"}</p>
          <h1 style={{fontSize:"clamp(2.5rem,7vw,5rem)",fontWeight:700,lineHeight:1.1,marginBottom:"0.75rem",color:"var(--heading)"}}>Sarthak Pandey</h1>
          <p style={{fontSize:"clamp(0.9rem,2.2vw,1.05rem)",color:"var(--muted)",marginBottom:"0.75rem"}}>Full-Stack Developer · Node.js / React / AWS</p>
          <div style={{fontSize:"clamp(1.1rem,3vw,1.5rem)",marginBottom:"1rem",minHeight:"2rem"}}><TypeWriter/></div>
          <div className="hero-proof">
            {["2+ years","Production systems","React Native","Node.js","AWS"].map((item)=><span key={item}>{item}</span>)}
          </div>
          <p style={{maxWidth:520,margin:"0 auto 2.5rem",color:"var(--muted)",fontSize:"15px",lineHeight:1.7}}>
            Building production-grade systems in Jaipur. Node.js, React, AWS — real apps, real scale, real users.
          </p>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
            <a href="#projects" className="button button-primary">View Projects</a>
            <a href="mailto:sarthakpandey1210@gmail.com" className="button button-secondary">Hire Me</a>
            <a href="/resume.pdf" download className="button button-secondary resume-button">
              <Download size={15}/>Download Resume
            </a>
          </div>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",marginTop:"2rem"}}>
            {[["https://github.com/Sarthakpandey13","G"],["https://www.linkedin.com/in/sarthak-pandey-a1721717a/","in"],["mailto:sarthakpandey1210@gmail.com","@"]].map(([href,label])=>(
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{width:40,height:40,borderRadius:"50%",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--muted)",textDecoration:"none",fontSize:"13px",fontWeight:600}}>{label}</a>
            ))}
          </div>
        </FadeIn>
        <a href="#about" style={{position:"absolute",bottom:"2rem",color:"var(--muted)",animation:"bounce 2s infinite"}}><ChevronDown size={20}/></a>
      </section>

      <div className="section-divider"/>

      {/* ABOUT */}
      <section id="about" style={{padding:"4rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p className="section-number">01</p>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>About</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"2rem",color:"var(--heading)"}}>I build things that <span style={{background:"linear-gradient(135deg,#6366f1,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>actually ship</span></h2>
        </FadeIn>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"3rem",alignItems:"center"}}>
          <FadeIn delay={0.1}>
            <p style={{color:"var(--muted)",lineHeight:1.8,marginBottom:"1rem",fontSize:"15px"}}>Senior Software Developer with 2+ years building production-grade systems. Currently at <span style={{color:"var(--text)"}}>Podo Sphere Technologies</span> in Jaipur, architecting a field sales CRM and a vehicle registration data platform serving real users.</p>
            <p style={{color:"var(--muted)",lineHeight:1.8,fontSize:"15px"}}>I've worked across the full stack — React Native apps, Next.js frontends, Node.js APIs, distributed pipelines, and AWS serverless. I care about systems that are fast, reliable, and maintainable.</p>
            <div className="stat-grid">
              {[
                {number:"2+",label:"Years Experience",sub:"in production"},
                {number:"3",label:"Live Products",sub:"real users"},
                {number:"1L+",label:"Records Processed",sub:"VAHAN pipeline"},
              ].map((s,i)=>(
                <FadeIn key={s.label} delay={0.15+i*0.1}>
                  <StatCard number={s.number} label={s.label} sub={s.sub} />
                </FadeIn>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Card style={{padding:"1.5rem",boxShadow:"0 0 40px var(--glow-shadow)"}}>
              <p style={{fontFamily:"monospace",fontSize:"13px",color:"var(--muted)",lineHeight:1.9}}>
                <span style={{color:"#6366f1"}}>const</span> <span style={{color:"#38bdf8"}}>sarthak</span> {" = {\n"}<br/>
                &nbsp;&nbsp;location: <span style={{color:"#a78bfa"}}>"Jaipur, India"</span>,<br/>
                &nbsp;&nbsp;role: <span style={{color:"#a78bfa"}}>"Senior SDE"</span>,<br/>
                &nbsp;&nbsp;company: <span style={{color:"#a78bfa"}}>"Podo Sphere"</span>,<br/>
                &nbsp;&nbsp;stack: [<span style={{color:"#a78bfa"}}>"Node.js"</span>, <span style={{color:"#a78bfa"}}>"React"</span>, <span style={{color:"#a78bfa"}}>"AWS"</span>],<br/>
                &nbsp;&nbsp;openTo: <span style={{color:"#a78bfa"}}>"great roles"</span>,<br/>
                &nbsp;&nbsp;leetcode: <span style={{color:"#34d399"}}>100</span>,<br/>
                &nbsp;&nbsp;hackerrank: <span style={{color:"#a78bfa"}}>"5 Star Gold"</span><br/>
                {"}"}
              </p>
            </Card>
          </FadeIn>
        </div>
      </section>

      <div className="section-divider"/>

      {/* SKILLS */}
      <section id="skills" style={{padding:"4rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p className="section-number">02</p>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Skills</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"1.75rem",color:"var(--heading)"}}>Tech I work with</h2>
        </FadeIn>
        <div className="skills-grid">
          {skills.map((s,i)=>(
            <FadeIn key={s.label} delay={i*0.08}>
              <Card className={`skill-card ${s.label === "Business Apps" ? "skill-card-wide" : ""}`} style={{padding:"1.25rem"}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"1rem",color:"var(--accent)"}}>{s.icon}<span style={{fontSize:"13px",fontWeight:600,color:"var(--text)"}}>{s.label}</span></div>
                <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>{s.items.map(item=><Tag key={item}>{item}</Tag>)}</div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <div className="section-divider"/>

      {/* EXPERIENCE */}
      <section id="experience" style={{padding:"4rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p className="section-number">03</p>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Experience</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"1.75rem",color:"var(--heading)"}}>Where I've worked</h2>
        </FadeIn>
        <div style={{position:"relative"}}>
          <div style={{position:"absolute",left:"7px",top:0,bottom:0,width:"1px",background:"var(--border)"}}/>
          {experience.map((exp,i)=>(
            <FadeIn key={exp.company} delay={i*0.15}>
              <div style={{paddingLeft:"2.5rem",marginBottom:"3rem",position:"relative"}}>
                <div style={{position:"absolute",left:0,top:"6px",width:15,height:15,borderRadius:"50%",background:exp.color,boxShadow:`0 0 12px ${exp.color}66`}}/>
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.5rem",gap:"0.75rem"}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:"0.75rem",flex:1}}>
                    <div className="exp-company-initial" style={{background:exp.color+"22",color:exp.color,border:"1px solid "+exp.color+"44"}}>
                      {exp.company.split(" ").map((w:string)=>w[0]).join("").slice(0,2)}
                    </div>
                    <div>
                      <h3 style={{fontSize:"17px",fontWeight:600,color:"var(--heading)"}}>{exp.role}</h3>
                      <p style={{fontSize:"14px",color:exp.color,fontWeight:500}}>{exp.company} · {exp.location}</p>
                    </div>
                  </div>
                  <span style={{fontFamily:"monospace",fontSize:"12px",color:"var(--muted)",background:"var(--surface)",border:"1px solid var(--border)",padding:"3px 10px",borderRadius:"20px",whiteSpace:"nowrap"}}>{exp.period}</span>
                </div>
                <ul style={{marginTop:"0.75rem",listStyle:"none"}}>
                  {exp.points.map((p:string,j:number)=>(
                    <li key={j} style={{fontSize:"14px",color:"var(--muted)",lineHeight:1.7,marginBottom:"0.4rem",paddingLeft:"1rem",position:"relative"}}>
                      <span style={{position:"absolute",left:0,color:exp.color}}>▸</span>{p}
                    </li>
                  ))}
                </ul>
                <div className="exp-achievement">
                  <span className="exp-achievement-label">Key win</span>
                  <span>{exp.keyAchievement}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <div className="section-divider"/>

      {/* PROJECTS */}
      <section id="projects" style={{padding:"4rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p className="section-number">04</p>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Projects</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"1.75rem",color:"var(--heading)"}}>Things I've built</h2>
        </FadeIn>
        <p className="project-group-label">Featured Projects</p>
        <div className="projects-grid featured-projects">
          {featuredProjects.map(projectCard)}
        </div>
        <p className="project-group-label">More Projects</p>
        <div className="projects-grid">
          {moreProjects.map(projectCard)}
        </div>
      </section>

      <div className="section-divider"/>

      {/* CONTACT */}
      <section id="contact" style={{padding:"4rem 1.5rem",maxWidth:640,margin:"0 auto"}}>
        <motion.div
          className="contact-cta-card"
          initial={{opacity:0,y:24,scale:0.98}}
          whileInView={{opacity:1,y:0,scale:1}}
          viewport={{once:true,amount:0.2}}
          transition={{duration:0.5,ease:"easeOut"}}
        >
          <AvailabilityBadge style={{marginBottom:"1.5rem"}}>Open to new roles</AvailabilityBadge>
          <p className="section-number">05</p>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Contact</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"1rem",color:"var(--heading)"}}>
            Let's build something <span className="gradient-text">together</span>
          </h2>
          <p style={{color:"var(--muted)",fontSize:"15px",lineHeight:1.7,marginBottom:"2rem"}}>
            Open to Senior SDE and Full Stack roles at startups and product companies. Based in Jaipur — available remote or relocation. I reply within 24 hours.
          </p>
          <a href="mailto:sarthakpandey1210@gmail.com" className="button button-primary" style={{width:"100%",maxWidth:"380px"}}>
            <Mail size={16}/>sarthakpandey1210@gmail.com
          </a>
          <div className="contact-links-row">
            <a href="https://github.com/Sarthakpandey13" target="_blank" rel="noopener noreferrer" className="contact-link-row">
              <span style={{fontWeight:700,fontSize:"12px"}}>GH</span>GitHub
            </a>
            <a href="https://www.linkedin.com/in/sarthak-pandey-a1721717a/" target="_blank" rel="noopener noreferrer" className="contact-link-row">
              <span style={{fontWeight:700,fontSize:"12px"}}>in</span>LinkedIn
            </a>
            <a href="https://digital-dekho.in" target="_blank" rel="noopener noreferrer" className="contact-link-row">
              <ExternalLink size={13}/>digital-dekho.in
            </a>
          </div>
        </motion.div>
      </section>

      <footer style={{textAlign:"center",padding:"2rem",borderTop:"1px solid var(--border)",color:"var(--muted)",fontSize:"12px"}}>
        <span style={{fontFamily:"monospace"}}>Built by Sarthak Pandey · Next.js + Tailwind · {new Date().getFullYear()}</span>
      </footer>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0} }
        @media(max-width:640px){ .nav-links{display:none!important} }
      `}</style>
    </main>
  );
}
