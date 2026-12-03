import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { siteConfig, adminLoginPath } from '../../../data/config';
import Brand from '../../../components/ui/Brand';
import ThemeToggle from '../../../components/ui/ThemeToggle';

const nav = [
  { to: siteConfig.adminPath, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: `${siteConfig.adminPath}/inscriptions`, label: 'Inscriptions', icon: Users },
  { to: `${siteConfig.adminPath}/analytics`, label: 'Analytics', icon: BarChart3 },
  { to: `${siteConfig.adminPath}/parametres`, label: 'Paramètres', icon: Settings },
];

export default function Layout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const onLogout = () => { logout(); navigate(adminLoginPath); };

  const Nav = ({ mobile }) => (
    <nav className="flex flex-col gap-1 p-3">
      {nav.map((n) => (
        <NavLink key={n.to} to={n.to} end={n.end} onClick={() => mobile && setOpen(false)}
          className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-electric/20 text-cyan' : 'text-muted hover:bg-line/5 hover:text-text'}`}>
          <n.icon size={18} /> {n.label}
        </NavLink>
      ))}
      <button onClick={onLogout} className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-line/5 hover:text-text text-left">
        <LogOut size={18} /> Déconnexion
      </button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-bg text-text flex">
      <aside className="hidden lg:flex w-64 flex-col border-r border-line/10 bg-bg2/40 sticky top-0 h-screen">
        <div className="flex items-center px-5 h-16 border-b border-line/10">
          <Brand label="Vibe Admin" />
        </div>
        <Nav />
        <div className="mt-auto p-4 border-t border-line/10 text-xs text-muted">
          <div className="font-medium text-text truncate">{admin?.name || 'Administrateur'}</div>
          <div className="truncate">{admin?.email}</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-line/10 bg-bg/80 backdrop-blur flex items-center justify-between gap-3 px-4 lg:px-8 sticky top-0 z-20">
          <button className="lg:hidden p-2" onClick={() => setOpen(true)} aria-label="Menu"><Menu /></button>
          <div className="font-semibold lg:hidden">Vibe Admin</div>
          <div className="hidden lg:block text-sm text-muted">Espace d'administration</div>
          <div className="flex items-center gap-3">
            <ThemeToggle compact />
            <div className="text-sm text-muted hidden sm:block">{admin?.email}</div>
          </div>
        </header>

        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-72 bg-bg2 border-r border-line/10">
              <div className="flex items-center justify-between px-4 h-16 border-b border-line/10">
                <Brand label="Vibe Admin" />
                <button onClick={() => setOpen(false)} aria-label="Fermer"><X /></button>
              </div>
              <Nav mobile />
            </div>
          </div>
        )}

        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
