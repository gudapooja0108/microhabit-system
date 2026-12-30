/**
 * Example Login Integration Component
 * 
 * This shows how to integrate secureguard-auth login with the HabitTrackingLanding
 * 
 * Use this as a reference for your actual login implementation
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleLoginSuccess, loginUser } from "@/lib/auth-integration";

interface LoginFormProps {
  onLoginSuccess?: () => void;
}

/**
 * Example 1: Simple Login Form Component
 */
export function LoginFormExample({ onLoginSuccess }: LoginFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Call login API
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      const { token, user } = await response.json();

      // Store and redirect
      handleLoginSuccess(token, user, navigate);

      // Optional callback
      onLoginSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-2 border rounded-lg"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-2 border rounded-lg"
          placeholder="••••••••"
        />
      </div>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-green-600 text-white rounded-lg disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

/**
 * Example 2: Protected Route Component
 * 
 * Wraps routes that require authentication
 */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);

  React.useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      // Not logged in, redirect to landing
      navigate("/habit-tracking");
    } else {
      setIsChecking(false);
    }
  }, [navigate]);

  if (isChecking) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return <>{children}</>;
}

/**
 * Example 3: Logout Handler
 */
export function useLogout() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      // Call logout API if needed
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      // Clear local storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");

      // Redirect to landing
      navigate("/habit-tracking");
    }
  };

  return logout;
}

/**
 * Example 4: Integration with HabitTrackingLanding
 * 
 * How to modify HabitTrackingLanding.tsx to use real login:
 */

/*
// In HabitTrackingLanding.tsx, replace the simple redirect with:

const handleGetStarted = () => {
  // Option 1: Go to embedded login page
  navigate("/login");
  
  // Option 2: Redirect to external auth system
  // window.location.href = "https://auth.example.com/login?callback=/habit-tracking";
};

// Or if you want to show login modal:
const [showLoginModal, setShowLoginModal] = useState(false);

const handleGetStarted = () => {
  // Check if already logged in
  const isLoggedIn = localStorage.getItem("authToken");
  if (isLoggedIn) {
    navigate("/habits");
  } else {
    setShowLoginModal(true);
  }
};

// Then add in JSX:
{showLoginModal && (
  <Modal onClose={() => setShowLoginModal(false)}>
    <LoginFormExample 
      onLoginSuccess={() => {
        setShowLoginModal(false);
        navigate("/habits");
      }}
    />
  </Modal>
)}
*/

/**
 * Example 5: API Setup for Backend
 * 
 * Your backend should have these endpoints:
 */

/*
// Backend Example (Node.js/Express)

POST /api/auth/login
Request: {
  email: "user@example.com",
  password: "password123"
}

Response (Success):
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: "123",
    email: "user@example.com",
    name: "John Doe"
  }
}

Response (Error):
{
  error: "Invalid credentials",
  statusCode: 401
}

---

POST /api/auth/logout
Request Headers: { Authorization: "Bearer <token>" }

Response:
{
  success: true
}

---

GET /api/auth/me
Request Headers: { Authorization: "Bearer <token>" }

Response:
{
  user: {
    id: "123",
    email: "user@example.com",
    name: "John Doe"
  }
}
*/

export default {
  LoginFormExample,
  RequireAuth,
  useLogout,
};
