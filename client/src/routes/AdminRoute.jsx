import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authSlice';

export default function AdminRoute({ children }) {
  const { user, token } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}
