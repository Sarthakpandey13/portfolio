"use client";
import { useEffect, useRef, useState } from "react";
import { Mail, ExternalLink, ChevronDown, Code2, Server, Database, Cloud, Terminal, Smartphone } from "lucide-react";
import { ThemeToggle } from "./components/ThemeToggle";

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
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{opacity:visible?1:0,transform:visible?"translateY(0)":"translateY(24px)",transition:`opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`}}>
      {children}
    </div>
  );
}

const skills = [
  { icon: <Code2 size={18}/>, label:"Frontend", items:["React.js","Next.js 14","TypeScript","Tailwind CSS","React Native"] },
  { icon: <Server size={18}/>, label:"Backend", items:["Node.js","Express.js","REST APIs","JWT Auth","WebSockets"] },
  { icon: <Database size={18}/>, label:"Databases", items:["MySQL","MongoDB","PostgreSQL","DynamoDB","Redis"] },
  { icon: <Cloud size={18}/>, label:"Cloud & DevOps", items:["AWS Lambda","EC2","API Gateway","PM2","Nginx"] },
  { icon: <Terminal size={18}/>, label:"Tools", items:["Git","Postman","Cursor AI","GitHub Actions","Linux"] },
  { icon: <Smartphone size={18}/>, label:"Integrations", items:["LeadSquared","WebEngage","GupshupBot","Shopify","Callyzer"] },
];

const experience = [
  { role:"Senior Software Developer", company:"Podo Sphere Technologies", location:"Jaipur, India", period:"Mar 2025 – Present", color:"#6366f1",
    points:["Building PodoCRM Field — React Native field sales app with GPS check-in and call analytics for Indian SMBs","Architected Digital Dekho (digital-dekho.in) — live vehicle RC lookup processing ~1 lakh VAHAN records","Built distributed extraction pipeline across 3 machines using Redis Redlock and Bull queues","Deployed on Ubuntu EC2 with PM2 2-instance cluster, MySQL, Nginx — resolved 429 concurrency issues"] },
  { role:"Full Stack Intern", company:"AssessHub", location:"Mumbai, India", period:"Feb 2025 – Mar 2025", color:"#38bdf8",
    points:["Migrated backend from Node.js to Next.js 14 API routes with TypeScript for improved maintainability","Built responsive UI with Tailwind CSS and modular React components across 10+ pages","Implemented dynamic data tables with sorting, filtering, and pagination for high-volume datasets"] },
  { role:"Software Engineering Intern", company:"The Sleep Company", location:"Mumbai, India", period:"Apr 2024 – Feb 2025", color:"#a78bfa",
    points:["Built serverless architecture with AWS Lambda, API Gateway, DynamoDB for e-commerce workflows","Created RESTful APIs with JWT auth and CORS handling for customer-facing platform","Designed WhatsApp conversational journeys in Gupshup integrated with LeadSquared and WebEngage"] },
];

const projects = [
  { name:"PodoCRM Field", desc:"React Native field sales CRM for Indian SMBs. GPS check-in, call analytics, role-based access for BDAs and managers.", stack:["React Native","Node.js","MySQL","Express"], live:null, github:"https://github.com/Sarthakpandey13", highlight:true },
  { name:"Digital Dekho", desc:"Live vehicle RC lookup platform. VAHAN API processing ~1 lakh records via distributed 3-machine pipeline with Redis Redlock.", stack:["Node.js","MySQL","Redis","PM2","EC2"], live:"https://digital-dekho.in", github:"https://github.com/Sarthakpandey13", highlight:true },
  { name:"VAHAN Extractor", desc:"Distributed vehicle data extraction across 3 machines simultaneously. Bull queues, Redis Redlock, Excel splitting for success/error rows.", stack:["Node.js","Redis","Bull","Excel"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false },
  { name:"Chit-Chat App", desc:"Real-time 1-on-1 and group chat with WebSocket-based messaging, room creation, and live user presence.", stack:["Node.js","MongoDB","WebSockets","Express"], live:null, github:"https://github.com/Sarthakpandey13/Chit-Chat---A-Chat-Application-", highlight:false },
  { name:"Serverless E-commerce API", desc:"AWS Lambda + DynamoDB serverless pipeline for product catalog and orders with JWT auth and CORS handling.", stack:["AWS Lambda","DynamoDB","API Gateway","Node.js"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false },
  { name:"Gupshup CRM Integration", desc:"WhatsApp journeys integrated with LeadSquared and WebEngage for automated customer onboarding and lead nurturing.", stack:["Gupshup","LeadSquared","WebEngage","Node.js"], live:null, github:"https://github.com/Sarthakpandey13", highlight:false },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const card: React.CSSProperties = { background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"12px", transition:"border-color 0.3s, transform 0.3s, background 0.3s" };
  const tag: React.CSSProperties = { background:"var(--tag-bg)", border:"1px solid var(--tag-border)", color:"var(--tag-color)", fontSize:"11px", padding:"3px 10px", borderRadius:"20px", fontFamily:"monospace" };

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
        <div style={{position:"absolute",top:"20%",left:"15%",width:300,height:300,background:"var(--glow-primary)",borderRadius:"50%",filter:"blur(60px)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:"20%",right:"15%",width:250,height:250,background:"var(--glow-secondary)",borderRadius:"50%",filter:"blur(60px)",pointerEvents:"none"}}/>
        <div style={{opacity:0,animation:"fadeUp 0.8s 0.2s forwards"}}>
          <p style={{fontFamily:"monospace",fontSize:"13px",color:"#6366f1",marginBottom:"1rem",letterSpacing:"0.1em"}}>{"// hello world"}</p>
          <h1 style={{fontSize:"clamp(2.5rem,7vw,5rem)",fontWeight:700,lineHeight:1.1,marginBottom:"1rem",color:"var(--heading)"}}>Sarthak Pandey</h1>
          <div style={{fontSize:"clamp(1.1rem,3vw,1.5rem)",marginBottom:"1.5rem",minHeight:"2rem"}}><TypeWriter/></div>
          <p style={{maxWidth:520,margin:"0 auto 2.5rem",color:"var(--muted)",fontSize:"15px",lineHeight:1.7}}>
            Building production-grade systems in Jaipur. Node.js, React, AWS — real apps, real scale, real users.
          </p>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
            <a href="#projects" style={{background:"var(--accent)",color:"var(--btn-on-accent)",padding:"10px 24px",borderRadius:"8px",textDecoration:"none",fontSize:"14px",fontWeight:500}}>View Projects</a>
            <a href="mailto:sarthakpandey1210@gmail.com" style={{border:"1px solid var(--border)",color:"var(--text)",padding:"10px 24px",borderRadius:"8px",textDecoration:"none",fontSize:"14px"}}>Hire Me</a>
          </div>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",marginTop:"2rem"}}>
            {[["https://github.com/Sarthakpandey13","G"],["https://www.linkedin.com/in/sarthak-pandey-a1721717a/","in"],["mailto:sarthakpandey1210@gmail.com","@"]].map(([href,label])=>(
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{width:40,height:40,borderRadius:"50%",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--muted)",textDecoration:"none",fontSize:"13px",fontWeight:600}}>{label}</a>
            ))}
          </div>
        </div>
        <a href="#about" style={{position:"absolute",bottom:"2rem",color:"var(--muted)",animation:"bounce 2s infinite"}}><ChevronDown size={20}/></a>
      </section>

      {/* ABOUT */}
      <section id="about" style={{padding:"6rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>About</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"2rem",color:"var(--heading)"}}>I build things that <span style={{background:"linear-gradient(135deg,#6366f1,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>actually ship</span></h2>
        </FadeIn>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"3rem",alignItems:"center"}}>
          <FadeIn delay={0.1}>
            <p style={{color:"var(--muted)",lineHeight:1.8,marginBottom:"1rem",fontSize:"15px"}}>Senior Software Developer with 2+ years building production-grade systems. Currently at <span style={{color:"var(--text)"}}>Podo Sphere Technologies</span> in Jaipur, architecting a field sales CRM and a vehicle registration data platform serving real users.</p>
            <p style={{color:"var(--muted)",lineHeight:1.8,fontSize:"15px"}}>I've worked across the full stack — React Native apps, Next.js frontends, Node.js APIs, distributed pipelines, and AWS serverless. I care about systems that are fast, reliable, and maintainable.</p>
            <div style={{display:"flex",gap:"2rem",marginTop:"2rem"}}>
              {[["2+","Years exp."],["3","Prod systems"],["1L+","Records processed"]].map(([n,l])=>(
                <div key={l}><div style={{fontSize:"1.8rem",fontWeight:700,color:"var(--accent)"}}>{n}</div><div style={{fontSize:"12px",color:"var(--muted)"}}>{l}</div></div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{...card,padding:"1.5rem",boxShadow:"0 0 40px var(--glow-shadow)"}}>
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
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{padding:"6rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Skills</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"3rem",color:"var(--heading)"}}>Tech I work with</h2>
        </FadeIn>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"1rem"}}>
          {skills.map((s,i)=>(
            <FadeIn key={s.label} delay={i*0.08}>
              <div style={{...card,padding:"1.25rem"}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"1rem",color:"var(--accent)"}}>{s.icon}<span style={{fontSize:"13px",fontWeight:600,color:"var(--text)"}}>{s.label}</span></div>
                <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>{s.items.map(item=><span key={item} style={tag}>{item}</span>)}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{padding:"6rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Experience</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"3rem",color:"var(--heading)"}}>Where I've worked</h2>
        </FadeIn>
        <div style={{position:"relative"}}>
          <div style={{position:"absolute",left:"7px",top:0,bottom:0,width:"1px",background:"var(--border)"}}/>
          {experience.map((exp,i)=>(
            <FadeIn key={exp.company} delay={i*0.15}>
              <div style={{paddingLeft:"2.5rem",marginBottom:"3rem",position:"relative"}}>
                <div style={{position:"absolute",left:0,top:"6px",width:15,height:15,borderRadius:"50%",background:exp.color,boxShadow:`0 0 12px ${exp.color}66`}}/>
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.5rem",gap:"0.5rem"}}>
                  <div>
                    <h3 style={{fontSize:"17px",fontWeight:600,color:"var(--heading)"}}>{exp.role}</h3>
                    <p style={{fontSize:"14px",color:exp.color,fontWeight:500}}>{exp.company} · {exp.location}</p>
                  </div>
                  <span style={{fontFamily:"monospace",fontSize:"12px",color:"var(--muted)",background:"var(--surface)",border:"1px solid var(--border)",padding:"3px 10px",borderRadius:"20px"}}>{exp.period}</span>
                </div>
                <ul style={{marginTop:"0.75rem",listStyle:"none"}}>
                  {exp.points.map((p,j)=>(
                    <li key={j} style={{fontSize:"14px",color:"var(--muted)",lineHeight:1.7,marginBottom:"0.4rem",paddingLeft:"1rem",position:"relative"}}>
                      <span style={{position:"absolute",left:0,color:exp.color}}>▸</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{padding:"6rem 1.5rem",maxWidth:900,margin:"0 auto"}}>
        <FadeIn>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Projects</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"3rem",color:"var(--heading)"}}>Things I've built</h2>
        </FadeIn>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem"}}>
          {projects.map((p,i)=>(
            <FadeIn key={p.name} delay={i*0.08}>
              <div style={{...card,padding:"1.5rem",height:"100%",display:"flex",flexDirection:"column",borderColor:p.highlight?"#6366f133":undefined}}>
                {p.highlight&&<span style={{fontSize:"10px",color:"#6366f1",fontWeight:600,letterSpacing:"0.1em",marginBottom:"0.5rem"}}>PRODUCTION</span>}
                <h3 style={{fontSize:"16px",fontWeight:600,color:"var(--heading)",marginBottom:"0.5rem"}}>{p.name}</h3>
                <p style={{fontSize:"13px",color:"var(--muted)",lineHeight:1.6,flex:1,marginBottom:"1rem"}}>{p.desc}</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:"5px",marginBottom:"1rem"}}>{p.stack.map(t=><span key={t} style={tag}>{t}</span>)}</div>
                <div style={{display:"flex",gap:"0.75rem"}}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--muted)",textDecoration:"none"}}><span style={{fontSize:"12px"}}>GH</span>GitHub</a>
                  {p.live&&<a href={p.live} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--accent)",textDecoration:"none"}}><ExternalLink size={14}/>Live</a>}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{padding:"6rem 1.5rem",maxWidth:600,margin:"0 auto",textAlign:"center"}}>
        <FadeIn>
          <p style={{fontSize:"11px",letterSpacing:"0.15em",color:"#6366f1",textTransform:"uppercase",fontWeight:600,marginBottom:"8px"}}>Contact</p>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.5rem)",fontWeight:700,marginBottom:"1rem",color:"var(--heading)"}}>Let's work together</h2>
          <p style={{color:"var(--muted)",fontSize:"15px",lineHeight:1.7,marginBottom:"2.5rem"}}>Open to Senior SDE and Full Stack roles at startups and product companies. Drop me a message and I'll reply within 24 hours.</p>
          <a href="mailto:sarthakpandey1210@gmail.com" style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"var(--accent)",color:"var(--btn-on-accent)",padding:"12px 28px",borderRadius:"8px",textDecoration:"none",fontSize:"15px",fontWeight:500,marginBottom:"2rem"}}>
            <Mail size={16}/>sarthakpandey1210@gmail.com
          </a>
          <div style={{display:"flex",gap:"1rem",justifyContent:"center",marginTop:"1rem"}}>
            <a href="https://github.com/Sarthakpandey13" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",color:"var(--muted)",textDecoration:"none"}}><span style={{fontSize:"12px"}}>GH</span>GitHub</a>
            <a href="https://www.linkedin.com/in/sarthak-pandey-a1721717a/" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",color:"var(--muted)",textDecoration:"none"}}><span style={{fontSize:"12px"}}>in</span>LinkedIn</a>
            <a href="https://digital-dekho.in" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",color:"var(--muted)",textDecoration:"none"}}><ExternalLink size={15}/>digital-dekho.in</a>
          </div>
        </FadeIn>
      </section>

      <footer style={{textAlign:"center",padding:"2rem",borderTop:"1px solid var(--border)",color:"var(--muted)",fontSize:"12px"}}>
        <span style={{fontFamily:"monospace"}}>Built by Sarthak Pandey · Next.js + Tailwind · {new Date().getFullYear()}</span>
      </footer>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0} }
        @media(max-width:640px){ .nav-links{display:none} }
      `}</style>
    </main>
  );
}
