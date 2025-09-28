import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
	children: React.ReactNode;
	allowed: Array<'admin' | 'local' | 'user'>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowed }) => {
	const { isAuthenticated, role } = useAuth();
	const location = useLocation();

	if (!isAuthenticated) {
		return <Navigate to={`/auth?mode=signin`} state={{ from: location }} replace />;
	}

	if (role && !allowed.includes(role)) {
		return <Navigate to={`/auth?mode=signin`} replace />;
	}

	return <>{children}</>;
};

export default ProtectedRoute;

