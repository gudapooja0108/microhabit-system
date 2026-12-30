import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HabitTrackingLanding() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    // Check if user is logged in
    const authToken = localStorage.getItem("authToken");
    if (authToken) {
      setIsLoggedIn(true);
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          setUserName(user.name || user.email || "User");
        } catch (err) {
          console.error("Error parsing user data:", err);
        }
      }
    }
  }, []);

  const handleGetStarted = () => {
    // Scroll to features section
    const featuresSection = document.getElementById("features");
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleGetStartedNav = () => {
    // Navigate to login page from navbar
    window.location.href = "/login";
  };

  const handleStartBuilding = () => {
    // If logged in, go to habits tracking
    // If not logged in, go to login
    if (isLoggedIn) {
      window.location.href = "/habits";
    } else {
      window.location.href = "/login";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserName("");
    alert("You have been logged out successfully!");
    window.location.reload();
  };

  return (
    <div style={{ overflow: "hidden" }}>
      <style>{`
        :root {
          --bg: #f7f9fc;
          --bg2: #eef2f8;
          --surface: #ffffff;
          --surface2: #f0f4fa;
          --border: #dde3ee;
          --border-hover: #b5c4df;
          --green: #0fb86a;
          --green-light: #e6f9f1;
          --green-mid: #c6f0dc;
          --blue: #3b82f6;
          --blue-light: #eff6ff;
          --purple: #7c5cfc;
          --purple-light: #f0ecff;
          --orange: #f97316;
          --orange-light: #fff4ed;
          --red: #ef4444;
          --red-light: #fef2f2;
          --cyan: #06b6d4;
          --cyan-light: #ecfeff;
          --text: #1a2333;
          --text2: #3d5170;
          --muted: #7a8fad;
          --shadow: 0 2px 16px rgba(59,82,120,0.08);
          --shadow-lg: 0 8px 40px rgba(59,82,120,0.13);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: "Inter", sans-serif;
          background: var(--bg);
          color: var(--text);
          overflow-x: hidden;
          line-height: 1.65;
        }

        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 48px;
          background: rgba(255, 255, 255, 0.93);
          backdrop-filter: blur(16px);
          border-bottom: 1.5px solid var(--border);
          box-shadow: 0 1px 8px rgba(59, 82, 120, 0.06);
        }

        .nav-logo {
          font-weight: 900;
          font-size: 1.2rem;
          color: var(--text);
          display: flex;
          align-items: center;
          gap: 9px;
          letter-spacing: -0.02em;
        }

        .logo-icon {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, var(--green), #00c5a0);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          box-shadow: 0 4px 12px rgba(15, 184, 106, 0.3);
        }

        .nav-links {
          display: flex;
          gap: 28px;
          list-style: none;
        }

        .nav-links a {
          text-decoration: none;
          color: var(--text2);
          font-size: 0.88rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--green);
        }

        .nav-cta {
          background: var(--green);
          color: #fff;
          border: none;
          padding: 10px 24px;
          border-radius: 8px;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 12px rgba(15, 184, 106, 0.25);
        }

        .nav-cta:hover {
          background: #0da85e;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(15, 184, 106, 0.35);
        }

        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 110px 40px 70px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(160deg, #f0f7ff 0%, #f7f9fc 40%, #f0fdf6 100%);
        }

        .c1, .c2, .c3 {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .c1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(15, 184, 106, 0.15), transparent 70%);
          top: -120px;
          left: -80px;
        }

        .c2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.13), transparent 70%);
          bottom: -80px;
          right: -80px;
        }

        .c3 {
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(124, 92, 252, 0.1), transparent 70%);
          top: 40%;
          left: 60%;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 780px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: var(--green-light);
          border: 1.5px solid var(--green-mid);
          border-radius: 100px;
          padding: 6px 18px;
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--green);
          letter-spacing: 0.07em;
          text-transform: uppercase;
          margin-bottom: 24px;
          animation: fadeUp 0.6s ease both;
        }

        .badge-dot {
          width: 7px;
          height: 7px;
          background: var(--green);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.6; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero h1 {
          font-size: clamp(2.4rem, 6.5vw, 4.6rem);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 22px;
          animation: fadeUp 0.7s 0.1s ease both;
        }

        .hero h1 .grad {
          background: linear-gradient(120deg, var(--green) 0%, var(--blue) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-sub {
          font-size: 1.05rem;
          color: var(--text2);
          max-width: 540px;
          margin: 0 auto 38px;
          font-weight: 400;
          line-height: 1.75;
          animation: fadeUp 0.7s 0.2s ease both;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeUp 0.7s 0.3s ease both;
        }

        .btn-primary {
          background: var(--green);
          color: #fff;
          border: none;
          padding: 14px 30px;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s;
          box-shadow: 0 4px 16px rgba(15, 184, 106, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }

        .btn-primary:hover {
          background: #0da85e;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(15, 184, 106, 0.4);
        }

        .btn-secondary {
          background: var(--surface);
          color: var(--text2);
          border: 1.5px solid var(--border);
          padding: 14px 30px;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }

        .btn-secondary:hover {
          border-color: var(--green);
          color: var(--green);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 52px;
          flex-wrap: wrap;
          animation: fadeUp 0.7s 0.4s ease both;
        }

        .stat-chip {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 12px;
          padding: 14px 22px;
          text-align: center;
          box-shadow: var(--shadow);
          min-width: 120px;
        }

        .stat-num {
          font-size: 1.6rem;
          font-weight: 900;
          color: var(--green);
          letter-spacing: -0.02em;
          line-height: 1;
        }

        .stat-lbl {
          font-size: 0.73rem;
          color: var(--muted);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-top: 4px;
        }

        .wrap {
          max-width: 1160px;
          margin: 0 auto;
          padding: 80px 40px;
        }

        .sec-divider {
          border: none;
          border-top: 1.5px solid var(--border);
          max-width: 1160px;
          margin: 0 auto;
        }

        .tag-label {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green);
          background: var(--green-light);
          border: 1px solid var(--green-mid);
          border-radius: 100px;
          padding: 4px 14px;
          margin-bottom: 14px;
        }

        .sec-title {
          font-size: clamp(1.7rem, 3.5vw, 2.5rem);
          font-weight: 900;
          color: var(--text);
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin-bottom: 12px;
        }

        .sec-sub {
          font-size: 0.97rem;
          color: var(--muted);
          font-weight: 400;
          line-height: 1.75;
          max-width: 520px;
          margin-bottom: 48px;
        }

        .features-bg {
          background: linear-gradient(160deg, #f0f7ff 0%, #f7f9fc 60%, #f0fdf6 100%);
          border-top: 1.5px solid var(--border);
          border-bottom: 1.5px solid var(--border);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 18px;
        }

        .feat-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 16px;
          padding: 28px;
          transition: all 0.3s;
          box-shadow: var(--shadow);
        }

        .feat-card:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-lg);
          transform: translateY(-5px);
        }

        .feat-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          margin-bottom: 16px;
        }

        .feat-icon.green { background: var(--green-light); }
        .feat-icon.blue { background: var(--blue-light); }
        .feat-icon.purple { background: var(--purple-light); }
        .feat-icon.cyan { background: var(--cyan-light); }
        .feat-icon.orange { background: var(--orange-light); }

        .feat-card h3 {
          font-size: 1rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 8px;
        }

        .feat-card p {
          font-size: 0.87rem;
          color: var(--muted);
          line-height: 1.65;
        }

        .benefits-bg {
          background: linear-gradient(160deg, #f0fdf6 0%, #f7f9fc 60%, #f0f7ff 100%);
          border-top: 1.5px solid var(--border);
          border-bottom: 1.5px solid var(--border);
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .benefit-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          padding: 22px;
          display: flex;
          gap: 14px;
          align-items: flex-start;
          transition: all 0.25s;
          box-shadow: var(--shadow);
        }

        .benefit-card:hover {
          border-color: var(--green);
          box-shadow: 0 6px 24px rgba(15, 184, 106, 0.12);
          transform: translateX(5px);
        }

        .benefit-icon-box {
          width: 40px;
          height: 40px;
          background: var(--green-light);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .benefit-card h4 {
          font-size: 0.9rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 4px;
        }

        .benefit-card p {
          font-size: 0.81rem;
          color: var(--muted);
          line-height: 1.5;
        }

        .conclusion-bg {
          background: linear-gradient(135deg, #f0fdf6, #f0f7ff);
          border-top: 1.5px solid var(--border);
          text-align: center;
        }

        .conclusion-inner {
          max-width: 620px;
          margin: 0 auto;
        }

        footer {
          background: var(--surface);
          border-top: 1.5px solid var(--border);
          padding: 28px 48px;
        }

        .footer-inner {
          max-width: 1160px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .footer-brand {
          font-weight: 900;
          font-size: 0.97rem;
          color: var(--text);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          nav { padding: 14px 20px; }
          .nav-links { display: none; }
          .wrap { padding: 56px 20px; }
          .hero { padding: 100px 20px 56px; }
          footer { padding: 24px 20px; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-logo">
          <div className="logo-icon">🧠</div>
          MicroHabit<span style={{ color: "var(--green)" }}>AI</span>
        </div>
        <ul className="nav-links">
          <li>
            <a href="/features">Features</a>
          </li>
          <li>
            <a href="/benefits">Benefits</a>
          </li>
          <li>
            <a href="/chat">AI Chat</a>
          </li>
        </ul>
        {isLoggedIn ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "0.88rem", color: "var(--text2)", fontWeight: "500" }}>
              👤 {userName}
            </span>
            <button className="nav-cta" onClick={handleLogout} style={{ background: "#ef4444" }}>
              Logout
            </button>
          </div>
        ) : (
          <button className="nav-cta" onClick={handleGetStartedNav}>
            Get Started →
          </button>
        )}
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="c1"></div>
        <div className="c2"></div>
        <div className="c3"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>Welcome
          </div>
          <h1>
            Your Smart <span className="grad">Micro-Habit</span>
            <br />
            Deviation System
          </h1>
          <p className="hero-sub">
            An intelligent behavioral coach that tracks daily habits, detects deviation patterns early, and provides
            personalized AI-driven emotional support to keep you consistent.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={handleGetStarted}>
              🚀 Start Exploring
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-chip">
              <div className="stat-num">5+</div>
              <div className="stat-lbl">Habit Types</div>
            </div>
            <div className="stat-chip">
              <div className="stat-num">ML</div>
              <div className="stat-lbl">Deviation Detection</div>
            </div>
            <div className="stat-chip">
              <div className="stat-num">24/7</div>
              <div className="stat-lbl">Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <div className="features-bg">
        <div className="wrap reveal" id="features">
          <h2 className="sec-title">Intelligent by Design</h2>
          <p className="sec-sub">
            From behavioral monitoring to emotional intelligence, every feature is built to create lasting change.
          </p>
          <div className="features-grid">
            <div className="feat-card">
              <div className="feat-icon green">📊</div>
              <h3>Micro-Habit Tracking</h3>
              <p>Automatically monitor diet, water intake, exercise, sleep, and productivity with precise time and frequency analysis.</p>
            </div>
            <div className="feat-card">
              <div className="feat-icon purple">💬</div>
              <h3>AI Companion Chat</h3>
              <p>A human-like NLP companion offers emotional support, motivation, and self-reflection when you feel stressed.</p>
            </div>
            <div className="feat-card">
              <div className="feat-icon cyan">🪞</div>
              <h3>Mirror Notes (Self-Chat)</h3>
              <p>A unique guided AI conversation feature that helps users reflect on their own thoughts and emotional patterns.</p>
            </div>
            <div className="feat-card">
              <div className="feat-icon orange">📈</div>
              <h3>Progress Reports</h3>
              <p>Detailed behavioral reports highlighting consistency trends, deviation hotspots, and personalized improvement suggestions.</p>
            </div>
            <div className="feat-card">
              <div className="feat-icon green">🎯</div>
              <h3>Smart Goal Adjustment</h3>
              <p>AI suggests smaller milestone goals and schedule tweaks when full habit completion becomes difficult to maintain.</p>
            </div>
          </div>
        </div>
      </div>

      {/* BENEFITS */}
      <div className="benefits-bg">
        <div className="wrap reveal" id="benefits">
          <span className="tag-label">Benefits</span>
          <h2 className="sec-title">Why MicroHabit AI Works</h2>
          <p className="sec-sub">A system that goes beyond tracking — it coaches, understands, and evolves with you.</p>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon-box">🎯</div>
              <div>
                <h4>Personalized Guidance</h4>
                <p>Suggestions tailored to your behavioral history and patterns.</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-box">📐</div>
              <div>
                <h4>Improved Discipline</h4>
                <p>Early detection prevents small breaks from becoming full failures.</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-box">⚡</div>
              <div>
                <h4>Productivity Boost</h4>
                <p>Optimized schedules help you accomplish more with less friction.</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-box">🧠</div>
              <div>
                <h4>Mental Wellness</h4>
                <p>AI companion supports emotional health alongside habit tracking.</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-box">🔁</div>
              <div>
                <h4>Better Retention</h4>
                <p>Users maintain habits longer due to personalized intelligent support.</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-box">📖</div>
              <div>
                <h4>Behavioral Understanding</h4>
                <p>Deep insights into your patterns build long-term self-awareness.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONCLUSION */}
      <div className="conclusion-bg">
        <div className="wrap reveal">
          <div className="conclusion-inner">
            <h2 className="sec-title" style={{ marginBottom: "14px" }}>
              From Reminder App to Behavioral Coach
            </h2>
            <p className="sec-sub" style={{ maxWidth: "100%", marginBottom: "36px" }}>
              The MicroHabit Deviation System uses Machine Learning and AI conversation to transform how people build
              habits — from passive tracking to active, intelligent, empathetic guidance. It doesn't just monitor your day.
              It <strong>understands</strong> it.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={handleStartBuilding} style={{ fontSize: "1rem", padding: "15px 36px" }}>
                🚀 Start Building Better Habits
              </button>
              <a href="/chat" className="btn-secondary" style={{ fontSize: "1rem", padding: "15px 36px", textDecoration: "none", cursor: "pointer" }}>
                💬 Try AI Coach
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo-icon" style={{ width: "28px", height: "28px", fontSize: "0.85rem" }}>
              🧠
            </div>
            MicroHabit<span style={{ color: "var(--green)" }}>AI</span> System
          </div>
          <div style={{ fontSize: "0.77rem", color: "var(--muted)" }}>
            © 2025 Micro-Habit Deviation Detection System with AI Companion
          </div>
        </div>
      </footer>
    </div>
  );
}
