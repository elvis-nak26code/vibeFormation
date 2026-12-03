import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { adminLoginPath } from '../../data/config';

export default function Settings() {
  const { admin, refresh, logout } = useAuth();
  const navigate = useNavigate();
  const onLogout = () => { logout(); navigate(adminLoginPath); };
  const [name, setName] = useState(admin?.name || '');
  const [email, setEmail] = useState(admin?.email || '');
  const [profileMsg, setProfileMsg] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [pwdMsg, setPwdMsg] = useState(null);
  const [pwdLoading, setPwdLoading] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    setProfileMsg(null); setProfileLoading(true);
    try {
      await api.patch('/api/admin/auth/profile', { name, email });
      await refresh();
      setProfileMsg({ ok: true, text: 'Profil mis à jour.' });
    } catch (err) {
      setProfileMsg({ ok: false, text: err?.response?.data?.message || 'Erreur' });
    } finally { setProfileLoading(false); }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    setPwdMsg(null);
    if (newPassword.length < 8) return setPwdMsg({ ok: false, text: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' });
    if (newPassword !== confirm) return setPwdMsg({ ok: false, text: 'Les mots de passe ne correspondent pas.' });
    setPwdLoading(true);
    try {
      await api.patch('/api/admin/auth/password', { currentPassword, newPassword });
      setPwdMsg({ ok: true, text: 'Mot de passe mis à jour.' });
      setCurrentPassword(''); setNewPassword(''); setConfirm('');
    } catch (err) {
      setPwdMsg({ ok: false, text: err?.response?.data?.message || 'Erreur' });
    } finally { setPwdLoading(false); }
  };

  const Msg = ({ msg }) => msg ? (
    <div className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${msg.ok ? 'border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-200' : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-200'}`}>
      {msg.ok ? <CheckCircle2 size={16} className="mt-0.5"/> : <AlertCircle size={16} className="mt-0.5"/>} {msg.text}
    </div>
  ) : null;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-3xl font-bold">Paramètres</h1>
        <p className="text-muted mt-1">Gérez votre profil administrateur et votre sécurité.</p>
      </div>

      <form onSubmit={saveProfile} className="card p-6 space-y-4">
        <h2 className="font-semibold text-lg">Profil administrateur</h2>
        {profileMsg && <Msg msg={profileMsg} />}
        <div>
          <label className="label">Nom</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <button type="submit" className="btn-primary" disabled={profileLoading}>
          {profileLoading ? <><Loader2 size={16} className="animate-spin"/> Enregistrement...</> : 'Enregistrer le profil'}
        </button>
      </form>

      <form onSubmit={changePassword} className="card p-6 space-y-4">
        <h2 className="font-semibold text-lg">Changer le mot de passe</h2>
        {pwdMsg && <Msg msg={pwdMsg} />}
        <div>
          <label className="label">Mot de passe actuel</label>
          <input type="password" className="input" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
        </div>
        <div>
          <label className="label">Nouveau mot de passe</label>
          <input type="password" className="input" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={8} />
        </div>
        <div>
          <label className="label">Confirmer le nouveau mot de passe</label>
          <input type="password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </div>
        <button type="submit" className="btn-primary" disabled={pwdLoading}>
          {pwdLoading ? <><Loader2 size={16} className="animate-spin"/> Mise à jour...</> : 'Mettre à jour le mot de passe'}
        </button>
      </form>

      <div className="card p-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-semibold">Déconnexion</h2>
          <p className="text-sm text-muted">Se déconnecter de l'espace d'administration.</p>
        </div>
        <button onClick={onLogout} className="btn-secondary">Se déconnecter</button>
      </div>
    </div>
  );
}
