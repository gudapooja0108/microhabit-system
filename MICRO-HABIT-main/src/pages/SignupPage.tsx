import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      // Call your secureguard-auth signup endpoint
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        // If backend not available, store credentials in localStorage
        if (response.status === 404 || response.status === 0) {
          console.log("Backend API not available - storing signup locally");
          
          // Store user credentials for demo/local login
          const users = JSON.parse(localStorage.getItem("users") || "[]");
          const existingUser = users.find((u: any) => u.email === email);
          
          if (existingUser) {
            setError("Email already registered. Please login instead.");
            setLoading(false);
            return;
          }
          
          const newUser = {
            id: "user_" + Date.now(),
            name,
            email,
            password,
          };
          
          users.push(newUser);
          localStorage.setItem("users", JSON.stringify(users));
          
          // Redirect to login
          navigate("/login");
          return;
        }

        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Signup failed");
      }

      const { token, user } = await response.json();

      // Store auth data from backend
      localStorage.setItem("authToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect to habits page
      navigate("/habits");
    } catch (err) {
      console.error("Signup error:", err);
      setError(err instanceof Error ? err.message : "Signup failed - please check console for details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #f0fdf6, #f0f7ff)" }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: "Inter", sans-serif; }
      `}</style>
      
      <div style={{
        background: "#fff",
        borderRadius: "16px",
        boxShadow: "0 8px 40px rgba(59,82,120,0.13)",
        padding: "48px",
        maxWidth: "400px",
        width: "100%",
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "50px",
            height: "50px",
            background: "linear-gradient(135deg, #0fb86a, #00c5a0)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            margin: "0 auto 16px",
          }}>
            🧠
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#1a2333", marginBottom: "8px" }}>
            Create Account
          </h1>
          <p style={{ color: "#7a8fad", fontSize: "14px" }}>
            Join MicroHabit AI to start tracking your habits
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {error && (
            <div style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#ef4444",
              padding: "12px 16px",
              borderRadius: "8px",
              fontSize: "14px",
            }}>
              {error}
            </div>
          )}

          <div>
            <label style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "600",
              color: "#1a2333",
              marginBottom: "8px",
            }}>
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1.5px solid #dde3ee",
                borderRadius: "8px",
                fontSize: "14px",
                fontFamily: "Inter, sans-serif",
                transition: "all 0.2s",
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#0fb86a"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#dde3ee"}
              placeholder="John Doe"
            />
          </div>

          <div>
            <label style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "600",
              color: "#1a2333",
              marginBottom: "8px",
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1.5px solid #dde3ee",
                borderRadius: "8px",
                fontSize: "14px",
                fontFamily: "Inter, sans-serif",
                transition: "all 0.2s",
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#0fb86a"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#dde3ee"}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "600",
              color: "#1a2333",
              marginBottom: "8px",
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1.5px solid #dde3ee",
                borderRadius: "8px",
                fontSize: "14px",
                fontFamily: "Inter, sans-serif",
                transition: "all 0.2s",
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#0fb86a"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#dde3ee"}
              placeholder="••••••••"
            />
            <p style={{ fontSize: "12px", color: "#7a8fad", marginTop: "4px" }}>
              At least 8 characters
            </p>
          </div>

          <div>
            <label style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "600",
              color: "#1a2333",
              marginBottom: "8px",
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "1.5px solid #dde3ee",
                borderRadius: "8px",
                fontSize: "14px",
                fontFamily: "Inter, sans-serif",
                transition: "all 0.2s",
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#0fb86a"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#dde3ee"}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px 24px",
              background: "#0fb86a",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.6 : 1,
              transition: "all 0.2s",
              marginTop: "8px",
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.background = "#0da85e")}
            onMouseLeave={(e) => !loading && (e.currentTarget.style.background = "#0fb86a")}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#7a8fad",
          marginTop: "24px",
        }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#0fb86a", textDecoration: "none", fontWeight: "600" }}>
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
