// ProtectedRoute.jsx - Component to protect routes that require authentication
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PageLoader } from '../common/Loading';

function ProtectedRoute(props) {
    const children = props.children;

    // Get auth state from context
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // Show loading while checking authentication
    if (loading) {
        return <PageLoader message="Checking authentication..." />;
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // User is authenticated, show the protected content
    return children;
}

export default ProtectedRoute;
