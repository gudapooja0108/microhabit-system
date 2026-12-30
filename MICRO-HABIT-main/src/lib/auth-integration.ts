/**
 * Authentication Integration Module
 * 
 * This file demonstrates how to integrate the login flow between:
 * - HabitTrackingLanding (microhabitui UI)
 * - SecureGuard Auth System (login/signup)
 * - Main App Dashboard
 */

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  user: User | null;
}

interface User {
  id: string;
  email: string;
  name?: string;
}

/**
 * Example Implementation
 */

// 1. Check if user is logged in
export const checkAuthStatus = (): boolean => {
  const token = localStorage.getItem("authToken");
  const user = localStorage.getItem("user");
  return !!(token && user);
};

// 2. Store auth data after login
export const storeAuthData = (token: string, user: User) => {
  localStorage.setItem("authToken", token);
  localStorage.setItem("user", JSON.stringify(user));
};

// 3. Clear auth data on logout
export const clearAuthData = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
};

// 4. Get stored user data
export const getStoredUser = (): User | null => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

/**
 * Login Flow Integration
 * 
 * Step 1: User clicks "Get Started" on HabitTrackingLanding
 * ├─ Redirects to /auth/login OR /login (depending on setup)
 * │
 * Step 2: User submits login form (from secureguard-auth)
 * ├─ Call: /api/auth/login with credentials
 * ├─ Receive: { token, user }
 * │
 * Step 3: Store credentials
 * ├─ Call: storeAuthData(token, user)
 * │
 * Step 4: Redirect to dashboard
 * ├─ Navigate to: /
 * └─ Show: Dashboard with navbar
 */

export const handleLoginSuccess = (token: string, user: User, navigate: any) => {
  // Store auth data
  storeAuthData(token, user);

  // Redirect to dashboard or stored referrer
  const referrer = sessionStorage.getItem("loginReferrer") || "/";
  sessionStorage.removeItem("loginReferrer");
  
  window.location.href = referrer;
};

/**
 * Sample API Integration
 */

export const loginUser = async (
  email: string,
  password: string
): Promise<{ token: string; user: User }> => {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
};

/**
 * Protected Route Wrapper
 * Use this to wrap routes that require authentication
 */
export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = checkAuthStatus();

  if (!isAuthenticated) {
    window.location.href = "/habit-tracking";
    return null;
  }

  return children;
};

/**
 * Usage in React Component
 * 
 * import { handleLoginSuccess, loginUser } from '@/lib/auth-integration';
 * 
 * export function LoginForm() {
 *   const navigate = useNavigate();
 *   const [loading, setLoading] = useState(false);
 * 
 *   const handleSubmit = async (email, password) => {
 *     setLoading(true);
 *     try {
 *       const { token, user } = await loginUser(email, password);
 *       handleLoginSuccess(token, user, navigate);
 *     } catch (error) {
 *       console.error(error);
 *     } finally {
 *       setLoading(false);
 *     }
 *   };
 * 
 *   return (
 *     // Login form JSX
 *   );
 * }
 */

export default {
  checkAuthStatus,
  storeAuthData,
  clearAuthData,
  getStoredUser,
  handleLoginSuccess,
  loginUser,
  ProtectedRoute,
};
