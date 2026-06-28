"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { StatCard, Tag, LiveBadge, AvailabilityBadge, ThemeToggle } from "@sarthak/ui";

const SG = "'Space Grotesk', sans-serif";
const MONO = "'JetBrains Mono', monospace";

/* Reveal-on-scroll wrapper (replaces the design's data-reveal IntersectionObserver). */
function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

const Check = () => (
  <svg style={{ flexShrink: 0, marginTop: 3, color: "var(--accent)" }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
);

const sectionStyle: React.CSSProperties = { scrollMarginTop: 80, width: "100%", maxWidth: 1120, margin: "0 auto", padding: "clamp(48px,7vw,88px) 24px", borderTop: "1px solid var(--border)" };
const eyebrowStyle: React.CSSProperties = { fontFamily: MONO, fontSize: 11, letterSpacing: ".14em", color: "var(--muted)", opacity: 0.65, marginBottom: 10 };
const h2Style: React.CSSProperties = { fontFamily: SG, fontSize: "clamp(1.7rem,3.6vw,2.4rem)", fontWeight: 700, color: "var(--heading)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0 };

const skillGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "PHP", "HTML/CSS", "Liquid"] },
  { title: "Frameworks", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"] },
  { title: "Databases", items: ["MongoDB", "Redis", "PostgreSQL", "DynamoDB"] },
  { title: "Cloud & Tools", items: ["AWS", "Git", "GitHub", "Postman", "Shopify", "LeadSquared", "WebEngage"] },
];

const experience = [
  {
    role: "Full-Stack Developer Intern", company: "AssessHub", location: "Mumbai, India", period: "Feb 2025 — Present",
    points: [
      "Migrated backend logic from Node.js to Next.js API routes for a cleaner architecture.",
      "Introduced TypeScript for stronger type safety and maintainability.",
      "Built modular, reusable React components and clean responsive UI with Tailwind CSS.",
      "Implemented dynamic, responsive tables with sorting and filtering.",
    ],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    role: "Software Engineering Intern", company: "The Sleep Company", location: "Mumbai, India", period: "Apr 2024 — Feb 2025",
    points: [
      "Worked on product development with a modern tech stack, following Agile methodologies.",
      "Collaborated across the team to design, build and debug features end to end.",
    ],
    stack: ["JavaScript", "Node.js", "Agile"],
  },
];

const projects = [
  {
    name: "Serverless AWS Platform",
    desc: "Designed and implemented a serverless architecture on AWS Lambda, API Gateway and DynamoDB — exposing RESTful APIs integrated cleanly with Lambda functions.",
    stack: ["AWS Lambda", "API Gateway", "DynamoDB", "Node.js"],
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="7" rx="1.5" /><rect x="2" y="14" width="20" height="7" rx="1.5" /><path d="M6 6.5h.01M6 17.5h.01" /></svg>,
  },
  {
    name: "Gupshup Journeys & Integrations",
    desc: "Built conversational journeys on Gupshup and integrated them with LeadSquared and WebEngage to automate data flow — with secure JWT-authenticated REST APIs and CORS for CRUD.",
    stack: ["Gupshup", "LeadSquared", "WebEngage", "JWT"],
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>,
  },
];

const whatsNext = [
  { n: "01", title: "System Design & Scalability", desc: "Going deeper on distributed systems, caching strategies and designing services that scale cleanly under load." },
  { n: "02", title: "Cloud & DevOps", desc: "Building on my AWS Lambda experience toward fuller cloud architecture, infrastructure-as-code and CI/CD." },
  { n: "03", title: "DSA & Open Source", desc: "Sharpening data structures and algorithms, and starting to contribute to open-source projects in public." },
];

export default function Home() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh", fontFamily: "'Sora', system-ui, sans-serif", WebkitFontSmoothing: "antialiased", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--nav-bg)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ width: "100%", maxWidth: 1120, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "var(--heading)", fontWeight: 600, letterSpacing: "-0.01em", fontFamily: SG, fontSize: 16 }}>
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "inline-block", boxShadow: "0 0 12px var(--glow-shadow)" }} />
            Sarthak Pandey
          </a>
          <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 14 }}>
            <a href="#about">About</a>
            <a href="#work">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#next">What&apos;s Next</a>
            <a href="#contact">Contact</a>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <AvailabilityBadge>Open to work</AvailabilityBadge>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" style={{ position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--hero-grid-color) 1px,transparent 1px),linear-gradient(90deg,var(--hero-grid-color) 1px,transparent 1px)", backgroundSize: "44px 44px", WebkitMaskImage: "radial-gradient(ellipse 75% 60% at 50% 0%,#000 35%,transparent 100%)", maskImage: "radial-gradient(ellipse 75% 60% at 50% 0%,#000 35%,transparent 100%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", width: "100%", maxWidth: 1120, margin: "0 auto", padding: "clamp(52px,8vw,104px) 24px clamp(44px,6vw,76px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "clamp(36px,5vw,60px)", alignItems: "center" }}>
            <Reveal>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: MONO, fontSize: 12, color: "var(--muted)", marginBottom: 24, letterSpacing: ".02em" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                Mumbai, India
              </div>
              <h1 style={{ fontFamily: SG, fontSize: "clamp(2.3rem,6vw,4rem)", lineHeight: 1.04, letterSpacing: "-0.03em", color: "var(--heading)", margin: "0 0 22px", fontWeight: 700 }}>
                I build <span className="gradient-text">scalable backends</span> &amp; clean, reliable software.
              </h1>
              <p style={{ fontSize: "clamp(1rem,1.4vw,1.16rem)", lineHeight: 1.6, color: "var(--text)", maxWidth: "50ch", margin: "0 0 34px" }}>
                Software Engineer focused on Node.js, Next.js and the cloud — designing, building and shipping APIs and interfaces end to end.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <a href="#work" className="button button-primary">
                  View my work
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="/resume.pdf" target="_blank" rel="noopener" className="button button-secondary">
                  Download CV
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 11l5 5 5-5M5 21h14" /></svg>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card" style={{ padding: 0, overflow: "hidden", fontFamily: MONO, fontSize: 12.5, lineHeight: 1.75, boxShadow: "0 24px 60px -28px rgba(0,0,0,.7)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "12px 16px", borderBottom: "1px solid var(--border)", background: "var(--surface-elevated)" }}>
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f56" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ffbd2e" }} />
                  <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#27c93f" }} />
                  <span style={{ marginLeft: 8, color: "var(--muted)", fontSize: 12 }}>engineer.ts</span>
                </div>
                <pre style={{ margin: 0, padding: "18px 18px 22px", overflowX: "auto", color: "var(--text)", fontFamily: "inherit" }}>
<span style={{ color: "var(--accent)" }}>const</span> <span style={{ color: "#7dd3fc" }}>engineer</span> <span style={{ color: "var(--muted)" }}>=</span> {"{"}{"\n"}
{"  "}name<span style={{ color: "var(--muted)" }}>:</span> <span style={{ color: "var(--accent2)" }}>&apos;Sarthak Pandey&apos;</span>,{"\n"}
{"  "}role<span style={{ color: "var(--muted)" }}>:</span> <span style={{ color: "var(--accent2)" }}>&apos;Software Engineer&apos;</span>,{"\n"}
{"  "}stack<span style={{ color: "var(--muted)" }}>:</span> [<span style={{ color: "var(--accent2)" }}>&apos;Node.js&apos;</span>, <span style={{ color: "var(--accent2)" }}>&apos;Next.js&apos;</span>, <span style={{ color: "var(--accent2)" }}>&apos;TS&apos;</span>],{"\n"}
{"  "}focus<span style={{ color: "var(--muted)" }}>:</span> <span style={{ color: "var(--accent2)" }}>&apos;Scalable APIs &amp; cloud&apos;</span>,{"\n"}
{"  "}location<span style={{ color: "var(--muted)" }}>:</span> <span style={{ color: "var(--accent2)" }}>&apos;Mumbai, IN&apos;</span>,{"\n"}
{"  "}status<span style={{ color: "var(--muted)" }}>:</span> <span style={{ color: "#4ade80" }}>&apos;open_to_work&apos;</span>,{"\n"}
{"}"}
                </pre>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* STATS */}
      <section style={{ width: "100%", maxWidth: 1120, margin: "0 auto", padding: "8px 24px clamp(40px,6vw,64px)" }}>
        <Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 16 }}>
            <StatCard number="100+" label="Problems Solved" sub="on LeetCode" />
            <StatCard number="5★" label="HackerRank Gold" sub="Java & Python" />
            <StatCard number="2" label="Internships" sub="full-stack roles" />
            <StatCard number="7.20" label="CGPA" sub="BCA, 2022" />
          </div>
        </Reveal>
      </section>

      {/* ABOUT */}
      <section id="about" style={sectionStyle}>
        <Reveal style={{ marginBottom: 40 }}>
          <div style={eyebrowStyle}>01 — ABOUT</div>
          <h2 style={{ ...h2Style, maxWidth: "18ch" }}>Engineer first, <span className="gradient-text">always learning</span>.</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 24, alignItems: "start" }}>
          <Reveal style={{ fontSize: "clamp(1rem,1.3vw,1.1rem)", lineHeight: 1.7, color: "var(--text)" }}>
            <p style={{ margin: "0 0 18px" }}>I&apos;m a software engineer with a strong foundation in <strong style={{ color: "var(--heading)", fontWeight: 600 }}>Node.js, MongoDB, Redis and Python</strong>, and a genuine passion for building scalable, efficient software.</p>
            <p style={{ margin: "0 0 18px" }}>I have hands-on experience across the full API lifecycle — designing, coding, testing and debugging — and I work well inside a team.</p>
            <p style={{ margin: 0 }}>I&apos;m always eager to pick up new tools and methodologies, with strong problem-solving instincts and a commitment to continuous improvement.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card" style={{ padding: 26, display: "grid", gap: 18 }}>
              {[
                ["Based in", <>Mumbai, India</>],
                ["Education", <>BCA · Aryan Intl. College<br /><span style={{ color: "var(--muted)", fontWeight: 400, fontSize: 13 }}>CGPA 7.20 · 2019–2022</span></>],
                ["Focus", <>Backend &amp; Full-stack</>],
              ].map(([k, v], i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "baseline" }}>
                    <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".1em", color: "var(--muted)", textTransform: "uppercase" }}>{k as string}</span>
                    <span style={{ color: "var(--heading)", fontWeight: 500, textAlign: "right" }}>{v as React.ReactNode}</span>
                  </div>
                  <div style={{ height: 1, background: "var(--border)", marginTop: 18 }} />
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "center" }}>
                <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".1em", color: "var(--muted)", textTransform: "uppercase" }}>Status</span>
                <AvailabilityBadge>Open to work</AvailabilityBadge>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={sectionStyle}>
        <Reveal style={{ marginBottom: 40 }}>
          <div style={eyebrowStyle}>02 — TOOLKIT</div>
          <h2 style={h2Style}>The stack I <span className="gradient-text">build with</span>.</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="card" style={{ padding: 24, height: "100%" }}>
                <h3 style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".1em", color: "var(--accent)", textTransform: "uppercase", margin: "0 0 16px", fontWeight: 600 }}>{g.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {g.items.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="work" style={sectionStyle}>
        <Reveal style={{ marginBottom: 40 }}>
          <div style={eyebrowStyle}>03 — EXPERIENCE</div>
          <h2 style={h2Style}>Where I&apos;ve <span className="gradient-text">shipped</span>.</h2>
        </Reveal>
        <div style={{ display: "grid", gap: 18 }}>
          {experience.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.06}>
              <div className="card" style={{ padding: "clamp(22px,3vw,30px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                  <h3 style={{ fontFamily: SG, fontSize: "clamp(1.1rem,2vw,1.3rem)", fontWeight: 600, color: "var(--heading)", margin: 0 }}>{exp.role}</h3>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: "var(--muted)" }}>{exp.period}</span>
                </div>
                <div style={{ color: "var(--accent2)", fontSize: 14, marginBottom: 18 }}>{exp.company} · {exp.location}</div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 11 }}>
                  {exp.points.map((p, j) => (
                    <li key={j} style={{ display: "flex", gap: 11, fontSize: 14.5, lineHeight: 1.55, color: "var(--text)" }}><Check />{p}</li>
                  ))}
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                  {exp.stack.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={sectionStyle}>
        <Reveal style={{ marginBottom: 40 }}>
          <div style={eyebrowStyle}>04 — PROJECTS</div>
          <h2 style={h2Style}>Things I&apos;ve <span className="gradient-text">built</span>.</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 11, background: "var(--tag-bg)", border: "1px solid var(--tag-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent2)" }}>{p.icon}</div>
                  <LiveBadge>In production</LiveBadge>
                </div>
                <div>
                  <h3 style={{ fontFamily: SG, fontSize: "1.25rem", fontWeight: 600, color: "var(--heading)", margin: "0 0 8px" }}>{p.name}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "var(--muted)" }}>{p.desc}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto" }}>
                  {p.stack.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p style={{ margin: "22px 0 0", fontSize: 13.5, color: "var(--muted)" }}>Want the code? Send me your GitHub repo links and I&apos;ll wire each project straight to its source.</p>
        </Reveal>
      </section>

      {/* WHAT'S NEXT */}
      <section id="next" style={sectionStyle}>
        <Reveal style={{ marginBottom: 40 }}>
          <div style={eyebrowStyle}>05 — WHAT&apos;S NEXT</div>
          <h2 style={{ ...h2Style, marginBottom: 12 }}>Where I&apos;m <span className="gradient-text">heading</span>.</h2>
          <p style={{ margin: 0, fontSize: 15, color: "var(--muted)", maxWidth: "54ch" }}>The next chapter I&apos;m actively working toward.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
          {whatsNext.map((w, i) => (
            <Reveal key={w.n} delay={i * 0.06}>
              <div className="card" style={{ padding: 26, height: "100%" }}>
                <div style={{ fontFamily: MONO, fontSize: 12, color: "var(--accent)", marginBottom: 14 }}>{w.n}</div>
                <h3 style={{ fontFamily: SG, fontSize: "1.15rem", fontWeight: 600, color: "var(--heading)", margin: "0 0 10px" }}>{w.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--muted)" }}>{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ ...sectionStyle, padding: "clamp(56px,8vw,104px) 24px" }}>
        <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
          <div style={{ ...eyebrowStyle, marginBottom: 14 }}>06 — CONTACT</div>
          <h2 style={{ fontFamily: SG, fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 700, color: "var(--heading)", lineHeight: 1.06, letterSpacing: "-0.03em", margin: "0 0 18px" }}>Let&apos;s build <span className="gradient-text">something</span>.</h2>
          <p style={{ margin: "0 0 32px", fontSize: "clamp(1rem,1.5vw,1.15rem)", lineHeight: 1.6, color: "var(--text)" }}>I&apos;m open to engineering roles and interesting problems. The fastest way to reach me is email.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", marginBottom: 32 }}>
            <a href="mailto:sarthakpandey1210@gmail.com" className="button button-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
              Email me
            </a>
            <a href="tel:9521380566" className="button button-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              Call
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="button button-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 11l5 5 5-5M5 21h14" /></svg>
              Download CV
            </a>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 13, color: "var(--muted)" }}>
            <a href="mailto:sarthakpandey1210@gmail.com" className="sp-link">sarthakpandey1210@gmail.com</a>
            <span style={{ opacity: 0.4, margin: "0 10px" }}>·</span>
            Mumbai, India
          </div>
        </Reveal>
      </section>

      <footer style={{ borderTop: "1px solid var(--border)" }}>
        <div style={{ width: "100%", maxWidth: 1120, margin: "0 auto", padding: "28px 24px", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: MONO, fontSize: 12, color: "var(--muted)" }}>© {year} Sarthak Pandey</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: "var(--muted)" }}>Software Engineer · Mumbai</span>
        </div>
      </footer>

    </div>
  );
}
