import { Navigate, useLocation } from 'react-router-dom';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function ProtectedRoute({ children }) {
  const { auth } = usePrajna();
  const location = useLocation();

  if (!auth.isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return children;
}
