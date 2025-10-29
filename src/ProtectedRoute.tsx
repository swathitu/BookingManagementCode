import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from './UserContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles = [] }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, authLoading, userRole } = useUser();

  useEffect(() => {
    if (authLoading) return;

    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      navigate('/__catalyst/auth/login');
      return;
    }

    // IT Team: allow any /itteam/*, else redirect to default IT Team route
    if (
      userRole === 'IT Team' &&
      !location.pathname.startsWith('/itteam')
    ) {
      navigate('/itteam/openrequests', { replace: true });
      return;
    }

    // App User: if on /itteam/*, redirect to home
    if (
      userRole === 'App User' &&
      location.pathname.startsWith('/itteam')
    ) {
      navigate('/', { replace: true });
      return;
    }

    // If allowedRoles is set, check if role is allowed
    if (
      allowedRoles.length > 0 &&
      !allowedRoles.includes(userRole)
    ) {
      navigate('/not-authorized');
      return;
    }
  }, [isAuthenticated, authLoading, userRole, allowedRoles, navigate, location.pathname]);

  if (authLoading) return <div>Loading...</div>;

  // Not authorized fallback UI (optional)
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(userRole)
  ) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Not Authorized for this page</h2>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
