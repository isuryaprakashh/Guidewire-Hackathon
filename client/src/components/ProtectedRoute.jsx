import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('gigshield_token');
  const userStr = localStorage.getItem('gigshield_user');

  if (!token || !userStr) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(userStr);

    if (requiredRole && user.role !== requiredRole) {
      // Logged in but doesn't have the correct role.
      // E.g., worker trying to route to admin dashboard, or admin trying to route to worker dashboard
      if (user.role === 'admin') {
        return <Navigate to="/admin" replace />;
      }
      return <Navigate to="/dashboard" replace />;
    }

    // Authenticated and has correct role
    return children;
  } catch (error) {
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
