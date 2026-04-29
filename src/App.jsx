import { useState, useEffect, useRef } from "react";

const data = {
  name: "Rahima V P",
  title: "AI/ML Engineer & Data Scientist",
  tagline: "Building production-grade LLM systems, multi-agent pipelines, and computer vision models.",
  contact: {
    email: "rahimavp0212@gmail.com",
    phone: "+91 8848085353",
    location: "Kozhikode, Kerala",
    linkedin: "https://linkedin.com/in/rahima-vp",
    github: "https://github.com/RahimaVP",
    portfolio: "rahimavp.vercel.app",
  },
  summary:
    "AI/ML Engineer with hands-on experience building LLM applications, multi-agent systems, RAG pipelines, and computer vision models. Architected scalable FastAPI + PostgreSQL backends integrated with vector databases and Vision LLMs, and deployed production-grade AI systems across real client projects.",
  experience: [
    {
      title: "Machine Learning Intern",
      company: "Mindsmap AI Private Limited",
      location: "Remote, India",
      dates: "Feb 2026 – Apr 2026",
      bullets: [
        "Architected a 5-agent LangGraph radiology diagnostic pipeline (Radiology, Clinical, Evidence, Risk, Chairman) achieving ~33s end-to-end chest X-ray analysis; parallel asyncio execution reduced Stage 2 latency from ~30s to ~17s (~43% improvement).",
        "Built FastAPI backend with 10+ REST endpoints and SQLAlchemy-backed PostgreSQL schema (5 tables, UUID traceability) supporting multi-agent orchestration with exponential backoff retry logic for production resilience.",
        "Integrated Gemini Vision for X-ray image analysis, Groq Llama 3.3 70B for differential diagnosis, and PubMed API + RAG for evidence retrieval across a 5-modality radiology scope (CXR, CT, MRI, Bone X-ray).",
        "Containerised full system using Docker Compose (4 services); architected for cloud deployment on GCP Cloud Run with persistent Cloud SQL backend.",
      ],
    },
  ],
  projects: [
    {
      name: "Multi-Agent Radiology Diagnostic System",
      github: "https://github.com/afnarimzi/radiolagy",
      live: null,
      tags: ["LangGraph", "Gemini Vision", "Groq", "FastAPI", "PostgreSQL", "Docker"],
      description:
        "5-agent AI pipeline for hospital radiology — ~33s end-to-end chest X-ray analysis with parallel asyncio, built against a client PRD for a 200-bed Indonesian hospital.",
      metric: "~33s latency · 43% faster",
    },
    {
      name: "AI Lead Generator",
      github: "https://github.com/RahimaVP/AI-Lead-Generator",
      live: null,
      tags: ["FastAPI", "Gemini Embeddings", "React", "PostgreSQL", "Apify", "Vercel", "Railway"],
      description:
        "Semantic lead generation platform scraping 100+ job listings/run from Upwork, Freelancer, PeoplePerHour; ranked via cosine similarity with JWT-auth React dashboard.",
      metric: "100+ listings/run · Live deployment",
    },
    {
      name: "Multi-Agent PDF QA & TTS System",
      github: "https://github.com/RahimaVP/Multi-Agent-PDF-QA-and-Highlighting-System-with-TTS-and-Summarization",
      live: null,
      tags: ["LangChain", "LangGraph", "FastAPI", "Docker Compose", "PostgreSQL", "React"],
      description:
        "4-container Docker Compose system with modular LangGraph agents for PDF QA, summarisation, highlighting, and TTS generation with SQLAlchemy ORM logging.",
      metric: "4-service architecture",
    },
    {
      name: "MSAN Retina — Retinal Disease Classification",
      github: "https://github.com/RahimaVP/MSAN_Retina_",
      live: null,
      tags: ["PyTorch", "ResNet-18", "Computer Vision", "Medical Imaging", "Focal Loss"],
      description:
        "Implemented MSAN (He et al., IEEE TMI 2021) from scratch — dual-branch CNN fusing Fundus and OCT images for 6 retinal disease classes under 5-Fold Cross-Validation.",
      metric: "96.63% accuracy · 96.54% F1",
    },
    {
      name: "Document Intelligence Chatbot",
      github: "https://github.com/RahimaVP/Document-Intelligence-Chatbot-using-RAG",
      live: null,
      tags: ["ChromaDB", "Gemini API", "Streamlit", "Tesseract OCR", "Sentence-Transformers"],
      description:
        "RAG chatbot supporting PDF, DOCX, TXT, and scanned images via OCR; chunk-level embeddings in ChromaDB with offline fallback to local Sentence-Transformers.",
      metric: "Multi-format · Offline resilient",
    },
  ],
  skills: [
    {
      label: "AI/ML",
      items: "LLMs, RAG, Multi-Agent Systems, Vision LLMs, CNNs, Deep Learning, NLP, Transformers, Fine-Tuning, Embeddings, Vector Databases",
    },
    {
      label: "Data & Programming",
      items: "Python, SQL, JavaScript, Pandas, NumPy, Matplotlib, Scikit-learn, PostgreSQL, SQLAlchemy, Power BI, Tableau, MS Excel",
    },
    {
      label: "Frameworks & Libraries",
      items: "LangChain, LangGraph, PyTorch, TensorFlow, Hugging Face Transformers, NLTK, Sentence-Transformers, FastAPI, Streamlit, Tesseract OCR, Asyncio",
    },
    {
      label: "Deployment & Tools",
      items: "Docker, GCP Cloud Run, Vercel, Railway, Git, React, Vite.js, Tailwind CSS, Node.js, ChromaDB, ngrok",
    },
  ],
  education: [
    {
      school: "Kerala University of Digital Sciences, Innovation and Technology",
      degree: "MSc Computer Science — Specialisation in Data Analytics",
      dates: "2024 – Present",
      location: "Thiruvananthapuram, Kerala",
    },
    {
      school: "MES Mampad College Autonomous, University of Calicut",
      degree: "BSc Mathematics",
      dates: "2021 – 2024",
      location: "Kerala",
    },
  ],
  certifications: [
    "Google Cloud Career Launchpad – Data Analytics Track (2025)",
    "Google Cloud Career Launchpad – Computing Foundations Track (2025)",
    "Introduction to Git and GitHub — Coursera (2025)",
    "Databases and SQL for Data Science with Python — Coursera (2025)",
  ],
};

// ── Icons ──
const IconGithub = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const IconExternal = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);

const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconLinkedin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ── Animated counter ──
function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

// ── Nav ──
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(8,8,12,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s ease",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#7DF9C0", letterSpacing: "0.15em" }}>RVP</span>
        <div style={{ display: "flex", gap: "2rem" }} className="nav-links">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#8892a4", textDecoration: "none", letterSpacing: "0.1em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#7DF9C0"}
              onMouseLeave={e => e.target.style.color = "#8892a4"}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ── Hero ──
function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "0 2rem", position: "relative", overflow: "hidden",
    }}>
      {/* Grid background */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(125,249,192,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(125,249,192,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", top: "20%", left: "10%", width: 500, height: 500,
        background: "radial-gradient(circle, rgba(125,249,192,0.06) 0%, transparent 70%)",
        zIndex: 0, pointerEvents: "none",
      }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", zIndex: 1, paddingTop: 80 }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s ease" }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#7DF9C0", letterSpacing: "0.2em", marginBottom: 20 }}>
            — AI/ML ENGINEER & DATA SCIENTIST
          </p>
          <h1 style={{
            fontFamily: "'Sora', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 800, color: "#F0F4F8", lineHeight: 1.05,
            margin: "0 0 24px", letterSpacing: "-0.03em",
          }}>
            Rahima<br />
            <span style={{ color: "#7DF9C0" }}>V P</span>
          </h1>
          <p style={{
            fontFamily: "'Sora', sans-serif", fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "#8892a4", maxWidth: 600, lineHeight: 1.7, marginBottom: 40,
          }}>
            {data.tagline}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#projects" style={{
              background: "#7DF9C0", color: "#08080C", padding: "12px 28px",
              fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 600,
              letterSpacing: "0.1em", textDecoration: "none", borderRadius: 4,
              transition: "all 0.2s", display: "inline-block",
            }}
              onMouseEnter={e => { e.target.style.background = "#5ef0a8"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background = "#7DF9C0"; e.target.style.transform = "translateY(0)"; }}>
              VIEW PROJECTS
            </a>
            <a href={data.contact.github} target="_blank" rel="noreferrer" style={{
              border: "1px solid rgba(125,249,192,0.3)", color: "#7DF9C0", padding: "12px 28px",
              fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 600,
              letterSpacing: "0.1em", textDecoration: "none", borderRadius: 4,
              transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 8,
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(125,249,192,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <IconGithub /> GITHUB
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: "flex", gap: 48, marginTop: 80, paddingTop: 48,
          borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap",
          opacity: visible ? 1 : 0, transition: "all 0.8s ease 0.4s",
        }}>
          {[
            { num: "5", label: "Agent Pipeline" },
            { num: "96.63%", label: "Model Accuracy" },
            { num: "~33s", label: "E2E Latency" },
            { num: "4", label: "Live Projects" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "'Sora', sans-serif", fontSize: "2rem", fontWeight: 800, color: "#7DF9C0" }}>{s.num}</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#8892a4", letterSpacing: "0.15em", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section wrapper ──
function Section({ id, title, children }) {
  const ref = useRef();
  const inView = useInView(ref);
  return (
    <section id={id} ref={ref} style={{ padding: "80px 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{
        opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "all 0.6s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.6rem", fontWeight: 700, color: "#F0F4F8", margin: 0 }}>{title}</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
        </div>
        {children}
      </div>
    </section>
  );
}

// ── Experience ──
function Experience() {
  return (
    <Section id="experience" title="Experience">
      {data.experience.map((job, i) => (
        <div key={i} style={{
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 8, padding: "32px", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "#7DF9C0", borderRadius: "4px 0 0 4px" }} />
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#F0F4F8", margin: 0 }}>{job.title}</h3>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#7DF9C0" }}>{job.dates}</span>
          </div>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#8892a4", margin: "0 0 20px", letterSpacing: "0.05em" }}>
            {job.company} · {job.location}
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
            {job.bullets.map((b, j) => (
              <li key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#7DF9C0", marginTop: 2, flexShrink: 0, fontFamily: "'DM Mono', monospace", fontSize: 12 }}>▸</span>
                <span style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.9rem", color: "#8892a4", lineHeight: 1.7 }}>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}

// ── Projects ──
function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {data.projects.map((p, i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 8, padding: 28, display: "flex", flexDirection: "column", gap: 16,
            transition: "all 0.3s ease", cursor: "default",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(125,249,192,0.25)"; e.currentTarget.style.background = "rgba(125,249,192,0.03)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.95rem", fontWeight: 700, color: "#F0F4F8", margin: 0, lineHeight: 1.4, flex: 1, paddingRight: 12 }}>{p.name}</h3>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" style={{ color: "#8892a4", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#7DF9C0"}
                    onMouseLeave={e => e.currentTarget.style.color = "#8892a4"}>
                    <IconGithub />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" style={{ color: "#8892a4", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#7DF9C0"}
                    onMouseLeave={e => e.currentTarget.style.color = "#8892a4"}>
                    <IconExternal />
                  </a>
                )}
              </div>
            </div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.85rem", color: "#8892a4", lineHeight: 1.65, margin: 0 }}>{p.description}</p>
            <div style={{
              fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#7DF9C0",
              background: "rgba(125,249,192,0.08)", padding: "6px 12px", borderRadius: 4,
              alignSelf: "flex-start", letterSpacing: "0.05em",
            }}>{p.metric}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#8892a4",
                  border: "1px solid rgba(255,255,255,0.08)", borderRadius: 3,
                  padding: "3px 8px", letterSpacing: "0.05em",
                }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Skills ──
function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {data.skills.map((s, i) => (
          <div key={i} style={{
            display: "flex", gap: 24, alignItems: "flex-start",
            padding: "20px 24px", background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8,
            flexWrap: "wrap",
          }}>
            <span style={{
              fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#7DF9C0",
              letterSpacing: "0.12em", minWidth: 160, paddingTop: 2,
              textTransform: "uppercase",
            }}>{s.label}</span>
            <span style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.88rem", color: "#8892a4", lineHeight: 1.7, flex: 1 }}>{s.items}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Education ──
function Education() {
  return (
    <Section id="education" title="Education">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {data.education.map((e, i) => (
          <div key={i} style={{
            padding: "24px 28px", background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8,
            display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
          }}>
            <div>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#F0F4F8", margin: "0 0 6px" }}>{e.school}</h3>
              <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.88rem", color: "#8892a4", margin: "0 0 4px" }}>{e.degree}</p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#7DF9C0", margin: 0, letterSpacing: "0.08em" }}>{e.location}</p>
            </div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#8892a4", alignSelf: "flex-start" }}>{e.dates}</span>
          </div>
        ))}
        <div style={{ padding: "24px 28px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8 }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#F0F4F8", margin: "0 0 16px" }}>Certifications</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {data.certifications.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "#7DF9C0", fontSize: 10 }}>◆</span>
                <span style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.85rem", color: "#8892a4" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Contact ──
function Contact() {
  return (
    <section id="contact" style={{ padding: "80px 2rem 120px", background: "rgba(125,249,192,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.6rem", fontWeight: 700, color: "#F0F4F8", margin: 0 }}>Contact</h2>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
        </div>
        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.1rem", color: "#8892a4", marginBottom: 40, maxWidth: 500, lineHeight: 1.7 }}>
          Open to AI/ML Engineer and Data Scientist roles. Feel free to reach out.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[
            { icon: <IconMail />, label: data.contact.email, href: `mailto:${data.contact.email}` },
            { icon: <IconLinkedin />, label: "LinkedIn", href: data.contact.linkedin },
            { icon: <IconGithub />, label: "GitHub", href: data.contact.github },
          ].map((item, i) => (
            <a key={i} href={item.href} target="_blank" rel="noreferrer" style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "12px 20px", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 6, color: "#8892a4", textDecoration: "none",
              fontFamily: "'DM Mono', monospace", fontSize: 12, letterSpacing: "0.05em",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(125,249,192,0.3)"; e.currentTarget.style.color = "#7DF9C0"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#8892a4"; }}>
              {item.icon} {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #08080C; color: #F0F4F8; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080C; }
        ::-webkit-scrollbar-thumb { background: rgba(125,249,192,0.3); border-radius: 2px; }
        @media (max-width: 640px) {
          .nav-links { display: none; }
        }
      `}</style>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer style={{ textAlign: "center", padding: "24px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(136,146,164,0.4)", letterSpacing: "0.1em" }}>
          RAHIMA V P · {new Date().getFullYear()}
        </span>
      </footer>
    </>
  );
}
