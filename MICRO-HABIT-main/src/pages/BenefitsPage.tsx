import { useNavigate } from "react-router-dom";

export default function BenefitsPage() {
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

        .benefits-bg {
          background: linear-gradient(160deg, #f0fdf6 0%, #f7f9fc 60%, #f0f7ff 100%);
          border-top: 1.5px solid var(--border);
          border-bottom: 1.5px solid var(--border);
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .benefit-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          padding: 28px;
          display: flex;
          gap: 18px;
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
          width: 50px;
          height: 50px;
          background: var(--green-light);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
        }

        .benefit-card h4 {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 6px;
        }

        .benefit-card p {
          font-size: 0.9rem;
          color: var(--muted);
          line-height: 1.65;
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
        <h1 className="page-title">Why MicroHabit AI Works</h1>
        <p className="page-subtitle">
          Discover the transformative benefits that help you achieve lasting habit change
        </p>
      </div>

      <div className="benefits-bg">
        <div className="wrap">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon-box">🎯</div>
              <div>
                <h4>Personalized Guidance</h4>
                <p>Suggestions tailored to your behavioral history and patterns. Every recommendation is unique to you.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">📐</div>
              <div>
                <h4>Improved Discipline</h4>
                <p>Early detection prevents small breaks from becoming full failures. Stay consistent with proactive support.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">⚡</div>
              <div>
                <h4>Productivity Boost</h4>
                <p>Optimized schedules help you accomplish more with less friction. Work smarter, not harder.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">🧠</div>
              <div>
                <h4>Mental Wellness</h4>
                <p>AI companion supports emotional health alongside habit tracking. Your psychological growth matters.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">🔁</div>
              <div>
                <h4>Better Retention</h4>
                <p>Users maintain habits longer due to personalized intelligent support. Long-term success is guaranteed.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">📖</div>
              <div>
                <h4>Behavioral Understanding</h4>
                <p>Deep insights into your patterns build long-term self-awareness. Understand yourself better.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">💪</div>
              <div>
                <h4>Accountability System</h4>
                <p>Stay accountable with daily reminders and progress tracking. Never lose sight of your goals.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">🎁</div>
              <div>
                <h4>Reward-Based Motivation</h4>
                <p>Celebrate milestones and achievements. Positive reinforcement keeps you motivated and engaged.</p>
              </div>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon-box">🚀</div>
              <div>
                <h4>Accelerated Growth</h4>
                <p>Compound your habits into real life changes. Small daily actions lead to extraordinary results.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
