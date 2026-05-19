import React, { useState, useEffect, useRef } from 'react';

// ── Image imports (base64 placeholders → replaced by actual uploads at runtime) ──
const IMG_HERO_PHOTO = "/images/elphas 1.jpeg";
const IMG_ABOUT_PHOTO = "/images/elphas ai.jpeg";
const IMG_GLASSES = "/images/ai 1.jpeg";
const IMG_CODE1 = "/images/ai 3.jpeg";
const IMG_CODE2 = "/images/ai 2.jpeg";
const IMG_CPU = "/images/ai 5.jpeg";
const IMG_SECURITY = "/images/ai 7.jpeg";
const IMG_CV = "/images/cv 2.jpeg";

// ── Data ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Certifications", "Contact"];

const SKILLS = [
    { cat: "Web Frontend", icon: "🌐", items: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "React"] },
    { cat: "Backend", icon: "⚙️", items: ["Python", "Flask", "Node.js"] },
    { cat: "Mobile", icon: "📱", items: ["Android Dev", "Kotlin", "Java"] },
    { cat: "AI & Data", icon: "🤖", items: ["Machine Learning", "Data Science", "NLP"] },
    { cat: "Security", icon: "🔒", items: ["Cyber Security", "Ethical Hacking"] },
    { cat: "Database & Tools", icon: "🗄️", items: ["SQL", "phpMyAdmin", "Git", "GitHub", "VS Code"] },
];

const PROJECTS = [
    {
        name: "Fitsparemotors9067",
        badge: "⭐ Featured",
        desc: "Enhanced JS web project with dynamic content rendering, interactive UI and advanced front-end logic.",
        stack: ["JavaScript", "React"],
        img: IMG_CODE2,
        live: "https://fitsparemotors9067-9xgx.vercel.app/",
        repo: "https://github.com/elphaskemboi-lab/fitsparemotors9067",
    },
    {
        name: "Fitspare Motors (HTML)",
        badge: null,
        desc: "Auto parts e-commerce web app with product listings, search functionality and responsive design.",
        stack: ["HTML", "CSS", "JavaScript"],
        img: IMG_CODE1,
        live: null,
        repo: "https://github.com/elphaskemboi-lab/elphas.fitspare-motors",
    },
    {
        name: "Flask elphas",
        badge: null,
        desc: "Back-end web application with RESTful routing, Jinja2 templating, form handling and database integration.",
        stack: ["Python", "Flask"],
        img: IMG_SECURITY,
        live: null,
        repo: "https://github.com/elphaskemboi-lab/flask_elphas",
    },
    {
        name: "KombaSokoGarden",
        badge: null,
        desc: "Android market platform app with product browsing and listings with clean mobile UI built in Kotlin.",
        stack: ["Kotlin", "Android"],
        img: IMG_CPU,
        live: null,
        repo: "https://github.com/elphaskemboi-lab/KombaSokoGarden",
    },
    {
        name: "Spin Wheel",
        badge: null,
        desc: "Interactive Android app with animated spin wheel demonstrating Kotlin animations and UI design.",
        stack: ["Kotlin", "Android"],
        img: IMG_GLASSES,
        live: null,
        repo: "https://github.com/elphaskemboi-lab/spin_wheel",
    },
];

const CERTS = [
    { title: "Full-Stack Software Development", icon: "💻", year: 2026 },
    { title: "Android Programming — Kotlin/Java", icon: "📱", year: 2026 },
    { title: "Artificial Intelligence & Machine Learning", icon: "🤖", year: 2026 },
    { title: "Cyber Security & Ethical Hacking", icon: "🔒", year: 2026 },
    { title: "Data Science & ML with Python", icon: "📊", year: 2026 },
    { title: "Business Development & Entrepreneurship", icon: "💼", year: 2026 },
];

// ── Animated Matrix Rain Background ──────────────────────────────────────────
function MatrixRain() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animId;
        const chars = "01アイウエオカキクケコABCDEF{}[]<>/\\|=+-*&^%$#@!";
        const fontSize = 13;
        let cols;
        let drops = [];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            cols = Math.floor(canvas.width / fontSize);
            drops = Array(cols).fill(1);
        }
        resize();
        window.addEventListener("resize", resize);

        function draw() {
            ctx.fillStyle = "rgba(0,0,0,0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = `${fontSize}px monospace`;
            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                const gradient = Math.random();
                if (gradient > 0.95) ctx.fillStyle = "#ffffff";
                else if (gradient > 0.7) ctx.fillStyle = "#00ffe5";
                else ctx.fillStyle = "rgba(0,200,150,0.6)";
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
            animId = requestAnimationFrame(draw);
        }
        draw();
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);
    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed", top: 0, left: 0,
                width: "100%", height: "100%",
                zIndex: 0, opacity: 0.18, pointerEvents: "none",
            }}
        />
    );
}

// ── Floating Particles ────────────────────────────────────────────────────────
function Particles() {
    const particles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: `${Math.random() * 4 + 2}px`,
        delay: `${Math.random() * 6}s`,
        duration: `${Math.random() * 6 + 4}s`,
    }));
    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
            {particles.map(p => (
                <div key={p.id} style={{
                    position: "absolute", left: p.left, top: p.top,
                    width: p.size, height: p.size, borderRadius: "50%",
                    background: "rgba(0,255,200,0.5)",
                    boxShadow: "0 0 6px rgba(0,255,200,0.8)",
                    animation: `floatUp ${p.duration} ${p.delay} infinite ease-in-out`,
                }} />
            ))}
        </div>
    );
}

// ── Hook: scroll-based section detection ─────────────────────────────────────
function useActiveSection() {
    const [active, setActive] = useState("Home");
    useEffect(() => {
        const handler = () => {
            const sections = NAV_LINKS.map(id => document.getElementById(id));
            const scrollY = window.scrollY + 120;
            for (let i = sections.length - 1; i >= 0; i--) {
                if (sections[i] && sections[i].offsetTop <= scrollY) {
                    setActive(NAV_LINKS[i]); break;
                }
            }
        };
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    }, []);
    return active;
}

// ── Scroll to section ─────────────────────────────────────────────────────────
function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function elphasportfolio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const active = useActiveSection();

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    }, []);

    const css = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --cyan: #00ffe5;
      --cyan2: #00bfff;
      --dark: #020c14;
      --dark2: #041926;
      --dark3: #061f30;
      --card: rgba(4,25,38,0.85);
      --border: rgba(0,255,229,0.2);
      --text: #c8e6f0;
      --heading: #ffffff;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--dark); color: var(--text); font-family: 'Rajdhani', sans-serif; overflow-x: hidden; }
    h1,h2,h3,h4 { font-family: 'Orbitron', monospace; color: var(--heading); }
    @keyframes floatUp {
      0%,100% { transform: translateY(0) scale(1); opacity: 0.6; }
      50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInLeft {
      from { opacity: 0; transform: translateX(-40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeInRight {
      from { opacity: 0; transform: translateX(40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes glow {
      0%,100% { box-shadow: 0 0 10px var(--cyan), 0 0 20px var(--cyan); }
      50% { box-shadow: 0 0 25px var(--cyan), 0 0 50px var(--cyan2); }
    }
    @keyframes pulse {
      0%,100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes scanline {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(100vh); }
    }
    @keyframes typewriter {
      from { width: 0; }
      to { width: 100%; }
    }
    @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
    @keyframes borderGlow {
      0%,100% { border-color: rgba(0,255,229,0.3); }
      50% { border-color: rgba(0,255,229,0.8); }
    }
    .section-title {
      font-size: clamp(1.8rem, 4vw, 2.8rem);
      text-align: center;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--cyan), var(--cyan2), #fff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: 3px;
    }
    .section-line {
      width: 80px; height: 3px;
      background: linear-gradient(90deg, transparent, var(--cyan), transparent);
      margin: 0 auto 3rem;
      animation: glow 2s infinite;
    }
    .btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 12px 28px; border-radius: 4px;
      font-family: 'Orbitron', monospace; font-size: 0.75rem;
      font-weight: 700; letter-spacing: 2px; cursor: pointer;
      text-decoration: none; transition: all 0.3s ease;
      border: none; outline: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--cyan), var(--cyan2));
      color: var(--dark); box-shadow: 0 0 20px rgba(0,255,229,0.4);
    }
    .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 0 35px rgba(0,255,229,0.7); }
    .btn-outline {
      background: transparent; color: var(--cyan);
      border: 1px solid var(--cyan); box-shadow: 0 0 10px rgba(0,255,229,0.2);
    }
    .btn-outline:hover { background: rgba(0,255,229,0.1); transform: translateY(-3px); box-shadow: 0 0 25px rgba(0,255,229,0.5); }
    .card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 8px; backdrop-filter: blur(12px);
      transition: all 0.3s ease;
    }
    .card:hover { border-color: var(--cyan); box-shadow: 0 0 30px rgba(0,255,229,0.15); transform: translateY(-5px); }
    .tag {
      display: inline-block; padding: 4px 12px; border-radius: 20px;
      font-size: 0.72rem; font-family: 'Orbitron', monospace; letter-spacing: 1px;
      background: rgba(0,255,229,0.1); border: 1px solid rgba(0,255,229,0.3);
      color: var(--cyan);
    }
    section { position: relative; z-index: 1; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--dark); }
    ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 3px; }
  `;

    return (
        <>
            <style>{css}</style>
            <MatrixRain />
            <Particles />

            {/* Scanline effect */}
            <div style={{
                position: "fixed", top: 0, left: 0, width: "100%", height: "4px",
                background: "linear-gradient(transparent, rgba(0,255,229,0.3), transparent)",
                zIndex: 9999, pointerEvents: "none",
                animation: "scanline 8s linear infinite",
            }} />

            {/* ── NAVBAR ── */}
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
                padding: "0 5%",
                background: scrolled ? "rgba(2,12,20,0.95)" : "rgba(2,12,20,0.7)",
                backdropFilter: "blur(16px)",
                borderBottom: scrolled ? "1px solid rgba(0,255,229,0.3)" : "1px solid transparent",
                transition: "all 0.4s ease",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                height: "70px",
            }}>
                <div style={{
                    fontFamily: "'Orbitron', monospace", fontWeight: 900,
                    fontSize: "1.2rem", color: "var(--cyan)",
                    letterSpacing: "2px", cursor: "pointer",
                    textShadow: "0 0 20px rgba(0,255,229,0.8)",
                }} onClick={() => scrollTo("Home")}>
                    EK<span style={{ color: "#fff" }}>.</span>
                </div>

                {/* Desktop nav */}
                <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}
                    className="desktop-nav">
                    {NAV_LINKS.map(link => (
                        <button key={link} onClick={() => scrollTo(link)} style={{
                            background: "none", border: "none", cursor: "pointer",
                            fontFamily: "'Orbitron', monospace", fontSize: "0.7rem",
                            letterSpacing: "2px", fontWeight: 700,
                            color: active === link ? "var(--cyan)" : "rgba(200,230,240,0.7)",
                            textShadow: active === link ? "0 0 10px var(--cyan)" : "none",
                            borderBottom: active === link ? "2px solid var(--cyan)" : "2px solid transparent",
                            paddingBottom: "4px", transition: "all 0.3s ease",
                        }}>{link}</button>
                    ))}
                </div>

                {/* Hamburger */}
                <button onClick={() => setMenuOpen(!menuOpen)} style={{
                    background: "none", border: "1px solid var(--border)",
                    color: "var(--cyan)", padding: "8px 12px", borderRadius: "4px",
                    cursor: "pointer", fontSize: "1.2rem", display: "none",
                }} className="hamburger">☰</button>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <div style={{
                    position: "fixed", top: "70px", left: 0, right: 0, zIndex: 999,
                    background: "rgba(2,12,20,0.98)", backdropFilter: "blur(20px)",
                    borderBottom: "1px solid var(--border)",
                    display: "flex", flexDirection: "column", padding: "1.5rem",
                    gap: "1rem",
                }}>
                    {NAV_LINKS.map(link => (
                        <button key={link} onClick={() => { scrollTo(link); setMenuOpen(false); }} style={{
                            background: "none", border: "none", cursor: "pointer",
                            fontFamily: "'Orbitron', monospace", fontSize: "0.85rem",
                            letterSpacing: "2px", color: active === link ? "var(--cyan)" : "var(--text)",
                            textAlign: "left", padding: "8px 0",
                            borderBottom: "1px solid var(--border)",
                        }}>{link}</button>
                    ))}
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>

            {/* ── HERO ── */}
            <section id="Home" style={{
                minHeight: "100vh", display: "flex", alignItems: "center",
                padding: "80px 5% 0",
                background: `
          radial-gradient(ellipse at 20% 50%, rgba(0,100,80,0.15) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(0,60,120,0.15) 0%, transparent 60%),
          linear-gradient(180deg, rgba(2,12,20,0) 0%, var(--dark) 100%)
        `,
            }}>
                {/* Grid lines background */}
                <div style={{
                    position: "absolute", inset: 0, zIndex: 0,
                    backgroundImage: `
            linear-gradient(rgba(0,255,229,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,229,0.04) 1px, transparent 1px)
          `,
                    backgroundSize: "60px 60px",
                }} />

                <div style={{
                    maxWidth: "1200px", margin: "0 auto", width: "100%",
                    display: "grid", gridTemplateColumns: "1fr 1fr",
                    gap: "4rem", alignItems: "center", position: "relative", zIndex: 1,
                }}>
                    {/* Left text */}
                    <div style={{ animation: "fadeInLeft 1s ease both" }}>
                        <div style={{
                            display: "inline-block", padding: "6px 16px",
                            border: "1px solid var(--cyan)", borderRadius: "20px",
                            fontSize: "0.75rem", fontFamily: "'Orbitron', monospace",
                            color: "var(--cyan)", letterSpacing: "3px", marginBottom: "1.5rem",
                            background: "rgba(0,255,229,0.05)",
                            animation: "glow 3s infinite",
                        }}>
                            &gt; FULL-STACK DEVELOPER_
                        </div>

                        <h1 style={{
                            fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1,
                            marginBottom: "1rem", letterSpacing: "2px",
                        }}>
                            elphas<br />
                            <span style={{
                                background: "linear-gradient(135deg, var(--cyan), var(--cyan2))",
                                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}>kiplangat</span><br />kemboi
                        </h1>

                        <p style={{
                            fontSize: "1.1rem", color: "var(--text)", lineHeight: 1.7,
                            marginBottom: "2rem", maxWidth: "480px",
                            borderLeft: "3px solid var(--cyan)", paddingLeft: "1rem",
                        }}>
                            I build modern web apps from database to interface — crafting digital solutions across e-commerce, finance, health, and education sectors.
                        </p>

                        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                            <button className="btn btn-primary" onClick={() => scrollTo("Projects")}>
                                ◈ View Projects
                            </button>
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=elphaskemboi52@gmail.com&su=Project%20Inquiry&body=Hi%20elphas%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss..."
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline"
                            >
                                📧 Email Me
                            </a>
                            <a href={IMG_CV} download="elphas_kemboi_CV.jpg" className="btn btn-outline">
                                ↓ Download CV
                            </a>
                        </div>

                        {/* Stats */}
                        <div style={{
                            display: "flex", gap: "2rem", marginTop: "3rem",
                            paddingTop: "2rem", borderTop: "1px solid var(--border)",
                        }}>
                            {[["5+", "Projects"], ["6+", "Certifications"], ["10+", "Technologies"]].map(([n, l]) => (
                                <div key={l} style={{ textAlign: "center" }}>
                                    <div style={{
                                        fontSize: "1.8rem", fontFamily: "'Orbitron', monospace",
                                        fontWeight: 900, color: "var(--cyan)",
                                        textShadow: "0 0 15px rgba(0,255,229,0.8)",
                                    }}>{n}</div>
                                    <div style={{ fontSize: "0.8rem", letterSpacing: "2px", color: "var(--text)", opacity: 0.7 }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right photo */}
                    <div style={{
                        position: "relative", display: "flex", justifyContent: "center",
                        animation: "fadeInRight 1s ease 0.3s both",
                    }}>
                        {/* Rotating ring */}
                        <div style={{
                            position: "absolute", width: "400px", height: "400px",
                            border: "1px solid rgba(0,255,229,0.3)", borderRadius: "50%",
                            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                            animation: "spin 20s linear infinite",
                        }} />
                        <div style={{
                            position: "absolute", width: "440px", height: "440px",
                            border: "1px dashed rgba(0,255,229,0.15)", borderRadius: "50%",
                            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                            animation: "spin 30s linear infinite reverse",
                        }} />

                        {/* Photo frame */}
                        <div style={{
                            width: "320px", height: "400px", borderRadius: "12px",
                            overflow: "hidden", position: "relative",
                            border: "2px solid rgba(0,255,229,0.4)",
                            boxShadow: "0 0 40px rgba(0,255,229,0.2), inset 0 0 40px rgba(0,255,229,0.05)",
                            animation: "glow 4s infinite",
                        }}>
                            <img src={IMG_HERO_PHOTO} alt="elphas kemboi"
                                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                            <div style={{
                                position: "absolute", inset: 0,
                                background: "linear-gradient(180deg, transparent 60%, rgba(0,10,20,0.8))",
                            }} />
                        </div>

                        {/* Floating tech badges */}
                        {[
                            { label: "React", top: "5%", right: "-10%" },
                            { label: "Python", bottom: "20%", left: "-15%" },
                            { label: "Node.js", top: "40%", right: "-18%" },
                        ].map(b => (
                            <div key={b.label} style={{
                                position: "absolute", top: b.top, bottom: b.bottom,
                                left: b.left, right: b.right,
                                background: "rgba(4,25,38,0.9)", border: "1px solid var(--cyan)",
                                padding: "8px 16px", borderRadius: "6px",
                                fontFamily: "'Orbitron', monospace", fontSize: "0.7rem",
                                color: "var(--cyan)", letterSpacing: "1px",
                                boxShadow: "0 0 15px rgba(0,255,229,0.3)",
                                animation: "floatUp 4s ease-in-out infinite",
                            }}>{b.label}</div>
                        ))}
                    </div>
                </div>

                <style>{`
          @media (max-width: 768px) {
            #Home > div > div:first-child { animation: fadeInUp 1s ease both !important; }
            #Home > div { grid-template-columns: 1fr !important; text-align: center; }
            #Home > div > div:last-child { display: none !important; }
            #Home > div > div:first-child > p { border-left: none !important; padding-left: 0 !important; margin: 0 auto 2rem !important; }
            #Home > div > div:first-child > div:last-child { justify-content: center !important; }
          }
        `}</style>
            </section>

            {/* ── ABOUT ── */}
            <section id="About" style={{ padding: "6rem 5%", position: "relative" }}>
                <div style={{
                    position: "absolute", top: 0, right: 0, width: "50%", height: "100%",
                    backgroundImage: `url(${IMG_GLASSES})`,
                    backgroundSize: "cover", backgroundPosition: "center",
                    opacity: 0.05, zIndex: 0,
                }} />

                <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <h2 className="section-title">About Me</h2>
                    <div className="section-line" />

                    <div style={{
                        display: "grid", gridTemplateColumns: "1fr 1.4fr",
                        gap: "4rem", alignItems: "center",
                    }}>
                        {/* Photo */}
                        <div style={{ position: "relative" }}>
                            <div style={{
                                width: "100%", maxWidth: "380px", aspectRatio: "3/4",
                                borderRadius: "12px", overflow: "hidden",
                                border: "2px solid rgba(0,255,229,0.3)",
                                boxShadow: "0 0 50px rgba(0,255,229,0.1)",
                            }}>
                                <img src={IMG_ABOUT_PHOTO} alt="elphas kemboi"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                            </div>
                            {/* Corner accents */}
                            {["tl", "tr", "bl", "br"].map(c => (
                                <div key={c} style={{
                                    position: "absolute",
                                    top: c.includes("t") ? "-8px" : "auto",
                                    bottom: c.includes("b") ? "-8px" : "auto",
                                    left: c.includes("l") ? "-8px" : "auto",
                                    right: c.includes("r") ? "-8px" : "auto",
                                    width: "24px", height: "24px",
                                    borderTop: c.includes("t") ? "3px solid var(--cyan)" : "none",
                                    borderBottom: c.includes("b") ? "3px solid var(--cyan)" : "none",
                                    borderLeft: c.includes("l") ? "3px solid var(--cyan)" : "none",
                                    borderRight: c.includes("r") ? "3px solid var(--cyan)" : "none",
                                }} />
                            ))}
                        </div>

                        {/* Text */}
                        <div>
                            <div style={{
                                fontFamily: "'Orbitron', monospace", fontSize: "0.75rem",
                                color: "var(--cyan)", letterSpacing: "4px", marginBottom: "1rem",
                            }}>{"// WHO I AM"}</div>

                            <h3 style={{ fontSize: "2rem", marginBottom: "1.5rem", letterSpacing: "1px" }}>
                                elphas kiplangat kemboi
                            </h3>

                            <p style={{ lineHeight: 1.9, fontSize: "1.05rem", marginBottom: "1.2rem", color: "var(--text)" }}>
                                Hi, I'm a passionate <span style={{ color: "var(--cyan)", fontWeight: 600 }}>Full-Stack Software Developer</span> based in <span style={{ color: "var(--cyan)" }}>Nairobi, Kenya</span>. I am currently completing an intensive industry-driven programme at <span style={{ color: "var(--cyan)" }}>Modcom Institute of Technology (NITA Accredited)</span>, building real-world applications aligned with modern industry demands.
                            </p>

                            <p style={{ lineHeight: 1.9, fontSize: "1.05rem", marginBottom: "1.2rem", color: "var(--text)" }}>
                                I work across frontend, backend, mobile, AI, and cybersecurity — bringing a rare combination of skills to every project. From building responsive web apps with React and Flask, to developing Android apps with Kotlin, and exploring Machine Learning and Data Science.
                            </p>

                            <p style={{ lineHeight: 1.9, fontSize: "1.05rem", marginBottom: "2rem", color: "var(--text)" }}>
                                I am committed to leveraging technology to solve real-world problems and deliver impactful digital solutions across <span style={{ color: "var(--cyan)" }}>e-commerce, finance, health, and education</span> sectors.
                            </p>

                            {/* Info grid */}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
                                {[
                                    ["📍 Location", "Nairobi, Kenya"],
                                    ["🎓 Institute", "Modcom Institute"],
                                    ["💬 Languages", "English, Swahili"],
                                    ["🚀 Available", "Open to Work"],
                                ].map(([k, v]) => (
                                    <div key={k} style={{
                                        padding: "12px 16px", background: "rgba(0,255,229,0.04)",
                                        border: "1px solid var(--border)", borderRadius: "6px",
                                    }}>
                                        <div style={{ fontSize: "0.75rem", color: "var(--cyan)", fontFamily: "'Orbitron', monospace", letterSpacing: "1px", marginBottom: "4px" }}>{k}</div>
                                        <div style={{ fontSize: "0.95rem", color: "var(--heading)" }}>{v}</div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                                <button className="btn btn-primary" onClick={() => scrollTo("Contact")}>◈ Hire Me</button>
                                <a href={IMG_CV} download="elphas_kemboi_CV.jpg" className="btn btn-outline">↓ Download CV</a>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
          @media (max-width: 768px) {
            #About > div > div:last-child { grid-template-columns: 1fr !important; }
            #About > div > div:last-child > div:first-child { display: none !important; }
          }
        `}</style>
            </section>

            {/* ── SKILLS ── */}
            <section id="Skills" style={{
                padding: "6rem 5%", position: "relative",
                background: "linear-gradient(180deg, transparent, rgba(0,30,50,0.3), transparent)",
            }}>
                {/* Code background */}
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: `url(${IMG_CODE1})`,
                    backgroundSize: "cover", backgroundPosition: "center",
                    opacity: 0.04, zIndex: 0,
                }} />

                <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <h2 className="section-title">Tech Stack</h2>
                    <div className="section-line" />

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "1.5rem",
                    }}>
                        {SKILLS.map((s, i) => (
                            <div key={s.cat} className="card" style={{
                                padding: "1.8rem",
                                animation: `fadeInUp 0.6s ease ${i * 0.1}s both`,
                            }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.2rem" }}>
                                    <span style={{ fontSize: "1.5rem" }}>{s.icon}</span>
                                    <h3 style={{
                                        fontFamily: "'Orbitron', monospace", fontSize: "0.85rem",
                                        letterSpacing: "2px", color: "var(--cyan)",
                                    }}>{s.cat}</h3>
                                </div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                    {s.items.map(item => (
                                        <span key={item} className="tag">{item}</span>
                                    ))}
                                </div>
                                {/* Skill bar */}
                                <div style={{ marginTop: "1.2rem", height: "2px", background: "rgba(0,255,229,0.1)", borderRadius: "2px" }}>
                                    <div style={{
                                        height: "100%", width: `${70 + i * 5}%`,
                                        background: "linear-gradient(90deg, var(--cyan), var(--cyan2))",
                                        borderRadius: "2px",
                                        boxShadow: "0 0 8px var(--cyan)",
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PROJECTS ── */}
            <section id="Projects" style={{ padding: "6rem 5%", position: "relative" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <h2 className="section-title">Projects</h2>
                    <div className="section-line" />

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                        gap: "1.8rem",
                    }}>
                        {PROJECTS.map((p, i) => (
                            <div key={p.name} className="card" style={{
                                overflow: "hidden",
                                animation: `fadeInUp 0.6s ease ${i * 0.12}s both`,
                            }}>
                                {/* Image */}
                                <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
                                    <img src={p.img} alt={p.name}
                                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                                        onMouseOver={e => e.target.style.transform = "scale(1.08)"}
                                        onMouseOut={e => e.target.style.transform = "scale(1)"}
                                    />
                                    <div style={{
                                        position: "absolute", inset: 0,
                                        background: "linear-gradient(180deg, transparent 40%, rgba(4,25,38,0.95))",
                                    }} />
                                    {p.badge && (
                                        <div style={{
                                            position: "absolute", top: "12px", right: "12px",
                                            background: "linear-gradient(135deg, var(--cyan), var(--cyan2))",
                                            color: "var(--dark)", padding: "4px 12px", borderRadius: "20px",
                                            fontFamily: "'Orbitron', monospace", fontSize: "0.65rem",
                                            fontWeight: 700, letterSpacing: "1px",
                                        }}>{p.badge}</div>
                                    )}
                                </div>

                                {/* Content */}
                                <div style={{ padding: "1.5rem" }}>
                                    <h3 style={{
                                        fontFamily: "'Orbitron', monospace", fontSize: "0.9rem",
                                        letterSpacing: "1px", marginBottom: "0.8rem", color: "var(--heading)",
                                    }}>{p.name}</h3>

                                    <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 1.7, marginBottom: "1rem" }}>
                                        {p.desc}
                                    </p>

                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1.2rem" }}>
                                        {p.stack.map(t => <span key={t} className="tag">{t}</span>)}
                                    </div>

                                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                                        {p.live && (
                                            <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary"
                                                style={{ fontSize: "0.65rem", padding: "8px 18px" }}>
                                                ◈ Live Demo
                                            </a>
                                        )}
                                        <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-outline"
                                            style={{ fontSize: "0.65rem", padding: "8px 18px" }}>
                                            ⌥ GitHub
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CERTIFICATIONS ── */}
            <section id="Certifications" style={{
                padding: "6rem 5%", position: "relative",
                background: "linear-gradient(180deg, transparent, rgba(0,20,40,0.4), transparent)",
            }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <h2 className="section-title">Certifications</h2>
                    <div className="section-line" />

                    <div style={{
                        display: "flex", alignItems: "center", gap: "1rem",
                        marginBottom: "2rem", padding: "1rem 1.5rem",
                        background: "rgba(0,255,229,0.05)", border: "1px solid var(--border)",
                        borderRadius: "8px",
                    }}>
                        <span style={{ fontSize: "1.5rem" }}>🏛️</span>
                        <div>
                            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", color: "var(--cyan)", letterSpacing: "2px" }}>
                                MODCOM INSTITUTE OF TECHNOLOGY
                            </div>
                            <div style={{ fontSize: "0.85rem", color: "var(--text)", opacity: 0.7 }}>NITA Accredited · Full-Stack Software Development Programme</div>
                        </div>
                    </div>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "1.2rem",
                    }}>
                        {CERTS.map((c, i) => (
                            <div key={c.title} className="card" style={{
                                padding: "1.4rem 1.6rem",
                                display: "flex", alignItems: "center", gap: "1rem",
                                animation: `fadeInUp 0.5s ease ${i * 0.1}s both`,
                            }}>
                                <div style={{
                                    fontSize: "1.8rem", width: "50px", height: "50px",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    background: "rgba(0,255,229,0.08)", borderRadius: "8px",
                                    border: "1px solid var(--border)", flexShrink: 0,
                                }}>{c.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontFamily: "'Orbitron', monospace", fontSize: "0.72rem",
                                        color: "var(--heading)", letterSpacing: "1px", lineHeight: 1.4,
                                        marginBottom: "4px",
                                    }}>{c.title}</div>
                                    <div style={{ fontSize: "0.75rem", color: "var(--cyan)", fontFamily: "'Orbitron', monospace" }}>
                                        {c.year} ✓
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CONTACT ── */}
            <section id="Contact" style={{ padding: "6rem 5%", position: "relative" }}>
                <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <h2 className="section-title">Contact</h2>
                    <div className="section-line" />

                    <p style={{
                        textAlign: "center", fontSize: "1.15rem", color: "var(--text)",
                        marginBottom: "3rem", opacity: 0.8,
                    }}>
                        Let's build something together
                    </p>

                    <div style={{
                        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "1.2rem", marginBottom: "3rem",
                    }}>
                        {[
                            {
                                icon: "📧",
                                label: "Email",
                                val: "elphaskemboi52@gmail.com",
                                href: "https://mail.google.com/mail/?view=cm&fs=1&to=elphaskemboi52@gmail.com&su=Project%20Inquiry%20from%20Portfolio&body=Hello%20elphas%2C%20I%20saw%20your%20portfolio%20and...",
                            },
                            { icon: "📱", label: "Phone", val: "+254 724252182", href: "tel:+254724252182" },
                            { icon: "💬", label: "", val: "+254 724252182", href: "https://wa.me/254724252182" },
                            { icon: "📁", label: "GitHub", val: "elphaskemboi-lab", href: "https://github.com/elphaskemboi-lab" },
                            { icon: "💼", label: "LinkedIn", val: "elphas-kemboi", href: "https://www.linkedin.com/in/elphas-kemboi-291b333a6" },
                        ].map(c => (
                            <a
                                key={c.label}
                                href={c.href}
                                target={c.href.startsWith('http') ? "_blank" : undefined}
                                rel="noreferrer"
                                style={{ textDecoration: "none" }}
                            >
                                <div className="card" style={{ padding: "1.4rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                                    <div style={{
                                        fontSize: "1.5rem", width: "48px", height: "48px",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        background: "rgba(0,255,229,0.08)", borderRadius: "8px",
                                        border: "1px solid var(--border)", flexShrink: 0,
                                    }}>{c.icon}</div>
                                    <div>
                                        <div style={{
                                            fontFamily: "'Orbitron', monospace", fontSize: "0.65rem",
                                            color: "var(--cyan)", letterSpacing: "2px", marginBottom: "4px",
                                        }}>{c.label}</div>
                                        <div style={{ fontSize: "0.9rem", color: "var(--heading)" }}>{c.val}</div>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* CTA */}
                    <div style={{
                        textAlign: "center", padding: "3rem",
                        background: "linear-gradient(135deg, rgba(0,255,229,0.05), rgba(0,100,200,0.05))",
                        border: "1px solid var(--border)", borderRadius: "12px",
                        animation: "borderGlow 3s infinite",
                    }}>
                        <h3 style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.2rem", marginBottom: "1rem" }}>
                            Ready to Start a Project?
                        </h3>
                        <p style={{ color: "var(--text)", marginBottom: "1.5rem", opacity: 0.8 }}>
                            Available for freelance work and full-time opportunities
                        </p>
                        <a
                            href="https://wa.me/254724252182?text=Hi%20elphas%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20work%20with%20you!"
                            target="_blank" rel="noreferrer"
                            className="btn btn-primary"
                        >
                            💬 Send Message on
                        </a>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{
                padding: "2.5rem 5%",
                borderTop: "1px solid var(--border)",
                background: "rgba(2,12,20,0.9)",
                position: "relative", zIndex: 1,
            }}>
                <div style={{
                    maxWidth: "1200px", margin: "0 auto",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                }}>
                    <div style={{
                        fontFamily: "'Orbitron', monospace", fontWeight: 900,
                        color: "var(--cyan)", letterSpacing: "2px", fontSize: "1rem",
                        textShadow: "0 0 15px rgba(0,255,229,0.6)",
                    }}>EK.</div>

                    <div style={{ fontSize: "0.8rem", color: "var(--text)", opacity: 0.6, textAlign: "center" }}>
                        © 2026 elphas kiplangat kemboi. All rights reserved.
                    </div>

                    <div style={{ display: "flex", gap: "1.5rem" }}>
                        {NAV_LINKS.map(link => (
                            <button key={link} onClick={() => scrollTo(link)} style={{
                                background: "none", border: "none", cursor: "pointer",
                                fontFamily: "'Orbitron', monospace", fontSize: "0.6rem",
                                letterSpacing: "1px", color: "rgba(200,230,240,0.5)",
                                transition: "color 0.3s",
                            }}
                                onMouseOver={e => e.target.style.color = "var(--cyan)"}
                                onMouseOut={e => e.target.style.color = "rgba(200,230,240,0.5)"}
                            >{link}</button>
                        ))}
                    </div>
                </div>
            </footer>
        </>
    );
}