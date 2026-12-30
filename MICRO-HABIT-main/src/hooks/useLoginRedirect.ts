import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

/**
 * LoginRedirectWrapper Component
 * Handles redirecting users from the landing page to the login system
 * Integrates microhabitui landing with secureguard-auth login
 */
export function useLoginRedirect() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      // If logged in, go to habits dashboard
      navigate("/habits");
    } else {
      // If not logged in, redirect to login/signup
      // This can be from a separate auth system or embedded
      window.location.href = "/auth/login";
    }
  };

  return { handleGetStarted, isLoggedIn };
}

/**
 * Enhanced Login Flow
 * After user logs in from secureguard-auth, they should be redirected to:
 * 1. Dashboard (/) - Main app experience
 * 2. HabitTrackingLanding - Onboarding tour if first time
 */
export function setupAuthRedirects() {
  // Store initial referrer for redirect after login
  if (!sessionStorage.getItem("loginReferrer")) {
    sessionStorage.setItem("loginReferrer", window.location.pathname);
  }
}

export function getPostLoginRedirect() {
  const referrer = sessionStorage.getItem("loginReferrer");
  sessionStorage.removeItem("loginReferrer");
  return referrer || "/";
}
