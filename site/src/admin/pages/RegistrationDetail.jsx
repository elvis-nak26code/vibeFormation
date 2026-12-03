import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import api from '../lib/api';
import { siteConfig } from '../../data/config';

const statusLabels = { new: 'Nouveau', contacted: 'Contacté', confirmed: 'Confirmé', rejected: 'Rejeté' };
const levelLabels = { beginner: 'Débutant complet', some: 'Quelques notions', intermediate: 'Intermédiaire', advanced: 'Avancé' };

function Row({ label, value }) {
  return (
    <div className="py-3 border-b border-line/5 grid sm:grid-cols-3 gap-2">
      <div className="text-sm text-muted">{label}</div>
      <div className="sm:col-span-2 text-sm whitespace-pre-wrap">{value || '—'}</div>
    </div>
  );
}

export default function RegistrationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/api/admin/registrations/${id}`).then((r) => setItem(r.data)).catch((e) => setError(e?.response?.data?.message || 'Erreur'));
  }, [id]);

  const updateStatus = async (status) => {
    try {
      const { data } = await api.patch(`/api/admin/registrations/${id}`, { status });
      setItem(data);
    } catch (e) { alert(e?.response?.data?.message || 'Erreur'); }
  };

  const remove = async () => {
    if (!window.confirm('Supprimer cette inscription ?')) return;
    try { await api.delete(`/api/admin/registrations/${id}`); navigate(`${siteConfig.adminPath}/inscriptions`); }
    catch (e) { alert(e?.response?.data?.message || 'Erreur'); }
  };

  if (error) return <div className="text-red-600 dark:text-red-400">{error}</div>;
  if (!item) return <div className="text-muted">Chargement...</div>;

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <Link to={`${siteConfig.adminPath}/inscriptions`} className="btn-secondary py-2 px-3"><ArrowLeft size={16}/></Link>
          <div>
            <h1 className="font-display text-2xl font-bold">{item.fullName}</h1>
            <p className="text-muted text-sm">Inscription du {new Date(item.createdAt).toLocaleString('fr-FR')}</p>
          </div>
        </div>
        <button onClick={remove} className="btn-danger py-2"><Trash2 size={16}/> Supprimer</button>
      </div>

      <div className="card p-5 flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">Statut :</span>
        <select value={item.status} onChange={(e) => updateStatus(e.target.value)} className="input w-auto">
          {Object.entries(statusLabels).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-lg mb-2">Informations du candidat</h2>
        <Row label="Nom complet" value={item.fullName} />
        <Row label="Email" value={item.email} />
        <Row label="Téléphone" value={item.phone} />
        <Row label="Niveau en programmation" value={levelLabels[item.programmingLevel] || item.programmingLevel} />
        <Row label="Technologies connues" value={(item.technologies || []).join(', ')} />
        <Row label="Attentes" value={item.expectations} />
        <Row label="Motivation" value={item.motivation} />
        <Row label="Consentement" value={item.consent ? 'Oui' : 'Non'} />
        <Row label="Date d'inscription" value={new Date(item.createdAt).toLocaleString('fr-FR')} />
        <Row label="Dernière mise à jour" value={new Date(item.updatedAt).toLocaleString('fr-FR')} />
      </div>
    </div>
  );
}
