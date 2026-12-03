import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Trash2, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../lib/api';
import { siteConfig } from '../../data/config';

const statusLabels = { new: 'Nouveau', contacted: 'Contacté', confirmed: 'Confirmé', rejected: 'Rejeté' };
const statusColors = { new: 'bg-blue-500/15 text-blue-700 dark:text-blue-300', contacted: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-300', confirmed: 'bg-green-500/15 text-green-700 dark:text-green-300', rejected: 'bg-red-500/15 text-red-700 dark:text-red-300' };
const levelLabels = { beginner: 'Débutant', some: 'Quelques notions', intermediate: 'Intermédiaire', advanced: 'Avancé' };

export default function Registrations() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [level, setLevel] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/admin/registrations', { params: { page, limit: 10, search, status, level, sort } });
      setItems(data.items); setTotal(data.total); setPages(data.pages);
    } catch (e) {
      setError(e?.response?.data?.message || 'Erreur de chargement');
    } finally { setLoading(false); }
  }, [page, search, status, level, sort]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [search, status, level, sort]);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/api/admin/registrations/${id}`, { status: newStatus });
      load();
    } catch (e) { alert(e?.response?.data?.message || 'Erreur'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Supprimer cette inscription ? Cette action est irréversible.')) return;
    try { await api.delete(`/api/admin/registrations/${id}`); load(); }
    catch (e) { alert(e?.response?.data?.message || 'Erreur'); }
  };

  const exportCsv = async () => {
    try {
      const res = await api.get('/api/admin/registrations/export/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url; a.download = 'inscriptions.csv'; a.click();
      window.URL.revokeObjectURL(url);
    } catch { alert("Erreur lors de l'export"); }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Inscriptions</h1>
          <p className="text-muted mt-1">{total} inscription(s) au total</p>
        </div>
        <button onClick={exportCsv} className="btn-secondary w-fit"><Download size={16}/> Exporter CSV</button>
      </div>

      <div className="card p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-9" placeholder="Rechercher (nom, email, tél.)" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(statusLabels).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">Tous les niveaux</option>
          {Object.entries(levelLabels).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="-createdAt">Plus récents</option>
          <option value="createdAt">Plus anciens</option>
          <option value="fullName">Nom A-Z</option>
          <option value="-fullName">Nom Z-A</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-line/5">
              <tr>
                <th className="th">Nom</th>
                <th className="th">Email</th>
                <th className="th">Téléphone</th>
                <th className="th">Niveau</th>
                <th className="th">Date</th>
                <th className="th">Statut</th>
                <th className="th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="td text-muted" colSpan={7}>Chargement...</td></tr>
              ) : error ? (
                <tr><td className="td text-red-600 dark:text-red-400" colSpan={7}>{error}</td></tr>
              ) : items.length === 0 ? (
                <tr><td className="td text-muted" colSpan={7}>Aucune inscription trouvée.</td></tr>
              ) : items.map((r) => (
                <tr key={r._id} className="border-t border-line/5 hover:bg-line/[0.02]">
                  <td className="td font-medium">{r.fullName}</td>
                  <td className="td text-muted">{r.email}</td>
                  <td className="td text-muted">{r.phone}</td>
                  <td className="td text-muted">{levelLabels[r.programmingLevel] || r.programmingLevel}</td>
                  <td className="td text-muted">{new Date(r.createdAt).toLocaleDateString('fr-FR')}</td>
                  <td className="td">
                    <select value={r.status} onChange={(e) => updateStatus(r._id, e.target.value)} className={`text-xs rounded-lg px-2 py-1.5 border border-line/10 bg-bg2 ${statusColors[r.status] || ''}`}>
                      {Object.entries(statusLabels).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </td>
                  <td className="td">
                    <div className="flex items-center gap-2">
                      <Link to={`${siteConfig.adminPath}/inscriptions/${r._id}`} className="p-2 rounded-lg hover:bg-line/10 text-cyan" title="Voir"><Eye size={16}/></Link>
                      <button onClick={() => remove(r._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-600 dark:text-red-400" title="Supprimer"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-line/10 text-sm text-muted">
          <span>Page {page} sur {pages}</span>
          <div className="flex gap-2">
            <button className="btn-secondary py-1.5 px-3" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={16}/></button>
            <button className="btn-secondary py-1.5 px-3" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}><ChevronRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
}
