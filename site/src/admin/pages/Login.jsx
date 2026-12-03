import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Code2, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { siteConfig } from '../../data/config';
import ThemeToggle from '../../components/ui/ThemeToggle';

export default function Login() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (admin) return <Navigate to={siteConfig.adminPath} replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(siteConfig.adminPath);
    } catch (err) {
      setError(err?.response?.data?.message || 'Connexion impossible');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-4 right-4"><ThemeToggle compact /></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,119,255,0.2),transparent_55%)]" />
      <form onSubmit={onSubmit} className="relative w-full max-w-md card p-8 space-y-5">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-electric/20 text-cyan"><Code2 /></div>
          <h1 className="font-display text-2xl font-bold">Administration</h1>
          <p className="text-sm text-muted mt-1">Connectez-vous à l'espace de gestion</p>
        </div>
        {error && <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-200"><AlertCircle size={16} className="mt-0.5"/> {error}</div>}
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="password">Mot de passe</label>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} className="input pr-10" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text" aria-label={show ? 'Masquer' : 'Afficher'}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? <><Loader2 size={18} className="animate-spin"/> Connexion...</> : 'Se connecter'}
        </button>
        <Link to="/" className="block text-center text-xs text-muted hover:text-text transition">Retour au site public</Link>
      </form>
    </div>
  );
}
