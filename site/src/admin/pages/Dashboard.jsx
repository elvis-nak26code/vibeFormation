import { useEffect, useState } from 'react';
import { Users, Eye, UserCheck, Clock, UserPlus, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import api from '../lib/api';

const COLORS = ['#1677FF', '#38D5FF', '#22c55e', '#f59e0b', '#ef4444', '#a78bfa'];

const levelLabels = { beginner: 'Débutant', some: 'Quelques notions', intermediate: 'Intermédiaire', advanced: 'Avancé' };

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${accent || 'bg-electric/15 text-cyan'}`}><Icon size={22} /></div>
      <div>
        <div className="text-sm text-muted">{label}</div>
        <div className="font-display text-2xl font-bold">{value ?? '—'}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/admin/dashboard')
      .then((r) => setData(r.data))
      .catch((e) => setError(e?.response?.data?.message || 'Erreur de chargement'));
  }, []);

  if (error) return <div className="text-red-600 dark:text-red-400">{error}</div>;
  if (!data) return <div className="text-muted">Chargement du tableau de bord...</div>;

  const { visits, registrations } = data;
  const levelData = (registrations.byLevel || []).map((l) => ({ name: levelLabels[l.level] || l.level, value: l.count }));
  const techData = (registrations.byTechnology || []).slice(0, 8).map((t) => ({ name: t.technology, count: t.count }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-muted mt-1">Vue d'ensemble des visites et inscriptions (données réelles).</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard icon={Eye} label="Visiteurs uniques" value={visits.uniqueVisitors} />
        <StatCard icon={TrendingUp} label="Total des visites" value={visits.totalVisits} />
        <StatCard icon={Users} label="Inscriptions (total)" value={registrations.total} />
        <StatCard icon={UserPlus} label="Nouvelles inscriptions" value={registrations.new} accent="bg-blue-500/15 text-blue-600 dark:text-blue-400" />
        <StatCard icon={UserCheck} label="Inscriptions confirmées" value={registrations.confirmed} accent="bg-green-500/15 text-green-600 dark:text-green-400" />
        <StatCard icon={Clock} label="En attente de traitement" value={registrations.contacted} accent="bg-yellow-500/15 text-yellow-600 dark:text-yellow-400" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Évolution quotidienne des visites</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visits.daily}>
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
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Évolution des inscriptions</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={registrations.daily}>
                <CartesianGrid stroke="rgba(var(--line), 0.08)" />
                <XAxis dataKey="date" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} allowDecimals={false} />
                <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
                <Bar dataKey="count" fill="rgb(var(--cyan))" radius={[6,6,0,0]} name="Inscriptions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Répartition des niveaux en programmation</h3>
          <div className="h-72">
            {levelData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={levelData} dataKey="value" nameKey="name" outerRadius={100} label>
                    {levelData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
                  <Legend wrapperStyle={{ color: 'rgb(var(--muted))', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-muted text-sm">Aucune donnée</div>}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Technologies les plus sélectionnées</h3>
          <div className="h-72">
            {techData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={techData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid stroke="rgba(var(--line), 0.08)" />
                  <XAxis type="number" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} allowDecimals={false} />
                  <YAxis type="category" dataKey="name" tick={{ fill: 'rgb(var(--muted))', fontSize: 12 }} width={90} />
                  <Tooltip contentStyle={{ background: 'rgb(var(--card))', border: '1px solid rgba(var(--line), 0.15)', borderRadius: 12, color: 'rgb(var(--text))' }} />
                  <Bar dataKey="count" fill="rgb(var(--electric))" radius={[0,6,6,0]} name="Sélections" />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-muted text-sm">Aucune donnée</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
