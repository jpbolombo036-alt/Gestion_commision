import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

interface DoctorRouteProps {
  children?: React.ReactNode;
}

const DoctorRoute: React.FC<DoctorRouteProps> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'DOCTOR') {
    return <Navigate to="/dashboard" replace />;
  }

  if (children) {
    return <React.Fragment>{children}</React.Fragment>;
  }
  
  return <Outlet />;
};

export default DoctorRoute;
