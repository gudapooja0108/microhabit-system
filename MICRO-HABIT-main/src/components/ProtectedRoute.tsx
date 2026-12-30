import { ReactNode, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { checkAuthStatus } from '@/lib/auth-integration';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const auth = checkAuthStatus();
    setIsAuth(auth);
    setIsLoading(false);

    if (!auth) {
      // Store the page they tried to access
      sessionStorage.setItem("redirectAfterLogin", location.pathname + location.search);
      
      // Show friendly message and redirect to login
      navigate('/login', {
        state: { from: location.pathname + location.search, message: "Please login first to continue" },
        replace: true,
      });
    }
  }, [navigate, location]);

  if (isLoading) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0fdf6, #f0f7ff)"
      }}>
        <div style={{
          animation: "spin 1s linear infinite",
          height: "32px",
          width: "32px",
          borderRadius: "50%",
          borderTop: "3px solid #0fb86a"
        }} />
      </div>
    );
  }

  return isAuth ? <>{children}</> : null;
}

