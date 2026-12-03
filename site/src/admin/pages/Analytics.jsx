import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import api from '../lib/api';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [days, setDays] = useState(30);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    api.get('/api/admin/analytics', { params: { days } })
      .then((r) => setData(r.data))
      .catch((e) => setError(e?.response?.data?.message || 'Erreur de chargement'));
  }, [days]);

  if (error) return <div className="text-red-600 dark:text-red-400">{error}</div>;
  if (!data) return <div className="text-muted">Chargement des statistiques...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Analytics</h1>
          <p className="text-muted mt-1">Statistiques de fréquentation basées sur la base de données.</p>
        </div>
        <select className="input w-auto" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={7}>7 derniers jours</option>
          <option value={30}>30 derniers jours</option>
          <option value={90}>90 derniers jours</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="text-sm text-muted">Visiteurs uniques</div>
          <div className="font-display text-3xl font-bold mt-1">{data.uniqueVisitors}</div>
        </div>
        <div className="card p-5">
          <div className="text-sm text-muted">Nombre total de visites</div>
          <div className="font-display text-3xl font-bold mt-1">{data.totalVisits}</div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold mb-4">Évolution journalière</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.daily}>
              <CartesianGrid stroke="rgba(var(--line), 0.08)" />
              <XAxis dataKey="date" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} />
              <YAxis tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} allowDecimals={false} />
              <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
              <Line type="monotone" dataKey="visits" stroke="rgb(var(--electric))" strokeWidth={2} dot={false} name="Visites" />
              <Line type="monotone" dataKey="uniqueVisitors" stroke="rgb(var(--cyan))" strokeWidth={2} dot={false} name="Uniques" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Pages consultées</h3>
          <div className="h-72">
            {data.pages?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.pages} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid stroke="rgba(var(--line), 0.08)" />
                  <XAxis type="number" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} allowDecimals={false} />
                  <YAxis type="category" dataKey="page" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} width={100} />
                  <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
                  <Bar dataKey="count" fill="rgb(var(--electric))" radius={[0,6,6,0]} name="Vues" />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-muted text-sm">Aucune donnée</div>}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Sources de trafic</h3>
          <div className="h-72">
            {data.sources?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.sources}>
                  <CartesianGrid stroke="rgba(var(--line), 0.08)" />
                  <XAxis dataKey="source" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} />
                  <YAxis tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
                  <Bar dataKey="count" fill="rgb(var(--cyan))" radius={[6,6,0,0]} name="Visites" />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-muted text-sm">Aucune donnée</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
