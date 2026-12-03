import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PublicSite from './components/PublicSite';
import { siteConfig } from './data/config';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function AdminFallback() {
  return <div className="min-h-screen bg-bg text-text flex items-center justify-center text-muted">Chargement...</div>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route
        path={`${siteConfig.adminPath}/*`}
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
