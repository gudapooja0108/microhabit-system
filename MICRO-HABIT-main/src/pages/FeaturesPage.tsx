import { useNavigate } from "react-router-dom";

export default function FeaturesPage() {
  const navigate = useNavigate();

  return (
    <div style={{ overflow: "hidden", background: "#f7f9fc", minHeight: "100vh" }}>
      <style>{`
        :root {
          --bg: #f7f9fc;
          --surface: #ffffff;
          --border: #dde3ee;
          --border-hover: #b5c4df;
          --green: #0fb86a;
          --green-light: #e6f9f1;
          --green-mid: #c6f0dc;
          --blue: #3b82f6;
          --blue-light: #eff6ff;
          --purple: #7c5cfc;
          --purple-light: #f0ecff;
          --cyan: #06b6d4;
          --cyan-light: #ecfeff;
          --orange: #f97316;
          --orange-light: #fff4ed;
          --text: #1a2333;
          --text2: #3d5170;
          --muted: #7a8fad;
          --shadow: 0 2px 16px rgba(59,82,120,0.08);
          --shadow-lg: 0 8px 40px rgba(59,82,120,0.13);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: "Inter", sans-serif;
          background: var(--bg);
          color: var(--text);
          line-height: 1.65;
        }

        .page-header {
          max-width: 1160px;
          margin: 0 auto;
          padding: 80px 40px 60px;
          text-align: center;
        }

        .page-title {
          font-size: 3rem;
          font-weight: 900;
          color: var(--text);
          letter-spacing: -0.03em;
          margin-bottom: 16px;
          line-height: 1.1;
        }

        .page-subtitle {
          font-size: 1.1rem;
          color: var(--text2);
          max-width: 600px;
          margin: 0 auto 24px;
          line-height: 1.75;
        }

        .back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          border: 1.5px solid var(--border);
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 0.88rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          color: var(--text2);
          margin-bottom: 24px;
        }

        .back-button:hover {
          border-color: var(--green);
          color: var(--green);
          transform: translateY(-1px);
          box-shadow: var(--shadow);
        }

        .wrap {
          max-width: 1160px;
          margin: 0 auto;
          padding: 60px 40px;
        }

        .features-bg {
          background: linear-gradient(160deg, #f0f7ff 0%, #f7f9fc 60%, #f0fdf6 100%);
          border-top: 1.5px solid var(--border);
          border-bottom: 1.5px solid var(--border);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }

        .feat-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 16px;
          padding: 32px;
          transition: all 0.3s;
          box-shadow: var(--shadow);
        }

        .feat-card:hover {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-lg);
          transform: translateY(-5px);
        }

        .feat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          margin-bottom: 20px;
        }

        .feat-icon.green { background: var(--green-light); }
        .feat-icon.blue { background: var(--blue-light); }
        .feat-icon.purple { background: var(--purple-light); }
        .feat-icon.cyan { background: var(--cyan-light); }
        .feat-icon.orange { background: var(--orange-light); }

        .feat-card h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 12px;
        }

        .feat-card p {
          font-size: 0.95rem;
          color: var(--muted);
          line-height: 1.75;
        }

        @media (max-width: 768px) {
          .page-header { padding: 60px 20px 40px; }
          .page-title { font-size: 2rem; }
          .wrap { padding: 40px 20px; }
        }
      `}</style>

      <div className="page-header">
        <button className="back-button" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          ← Back to Home
        </button>
        <h1 className="page-title">Our Intelligent Features</h1>
        <p className="page-subtitle">
          Discover the powerful capabilities that make MicroHabit AI the ultimate habit tracking solution
        </p>
      </div>

      <div className="features-bg">
        <div className="wrap">
          <div className="features-grid">
            <div className="feat-card">
              <div className="feat-icon green">📊</div>
              <h3>Micro-Habit Tracking</h3>
              <p>Automatically monitor diet, water intake, exercise, sleep, and productivity with precise time and frequency analysis. Track every detail of your daily habits and get comprehensive insights.</p>
            </div>

            <div className="feat-card">
              <div className="feat-icon purple">💬</div>
              <h3>AI Companion Chat</h3>
              <p>A human-like NLP companion offers emotional support, motivation, and self-reflection when you feel stressed. Chat anytime, anywhere, with an intelligent system that truly understands you.</p>
            </div>

            <div className="feat-card">
              <div className="feat-icon cyan">🪞</div>
              <h3>Mirror Notes (Self-Chat)</h3>
              <p>A unique guided AI conversation feature that helps users reflect on their own thoughts and emotional patterns. Process your feelings through intelligent dialogue.</p>
            </div>

            <div className="feat-card">
              <div className="feat-icon orange">📈</div>
              <h3>Progress Reports</h3>
              <p>Detailed behavioral reports highlighting consistency trends, deviation hotspots, and personalized improvement suggestions. Understand your patterns deeply.</p>
            </div>

            <div className="feat-card">
              <div className="feat-icon green">🎯</div>
              <h3>Smart Goal Adjustment</h3>
              <p>AI suggests smaller milestone goals and schedule tweaks when full habit completion becomes difficult to maintain. Adapt your goals intelligently based on your performance.</p>
            </div>

            <div className="feat-card">
              <div className="feat-icon blue">🤖</div>
              <h3>Machine Learning Deviation Detection</h3>
              <p>Advanced ML algorithms detect when you're deviating from your habits early, before small breaks become full failures. Get proactive alerts and interventions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
