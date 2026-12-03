import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Registrations from './pages/Registrations';
import RegistrationDetail from './pages/RegistrationDetail';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { adminLoginPath } from '../data/config';

function Protected({ children }) {
  const { admin, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-muted">Chargement de l'espace d'administration...</div>;
  }
  if (!admin) return <Navigate to={adminLoginPath} replace />;
  return children;
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Protected><Layout /></Protected>}>
          <Route index element={<Dashboard />} />
          <Route path="inscriptions" element={<Registrations />} />
          <Route path="inscriptions/:id" element={<RegistrationDetail />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="parametres" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to={adminLoginPath} replace />} />
      </Routes>
    </AuthProvider>
  );
}
