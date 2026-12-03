import Brand from '../ui/Brand';
import { formation } from '../../data/formation';

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#programme', label: 'Programme' },
  { href: '#formateurs', label: 'Formateurs' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <footer className="border-t border-line/10 bg-bg2/60">
      <div className="container-page py-12 grid gap-8 md:grid-cols-3 items-start">
        <div>
          <Brand />
          <p className="mt-3 text-sm text-muted max-w-sm">{formation.fullTitle}. Formation en présentiel à {formation.location}.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)} className="hover:text-text transition">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Informations</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>{formation.location}, {formation.country}</li>
            <li>{formation.period} ({formation.dateNote})</li>
            <li>{formation.sessions} séances · {formation.totalHours} heures</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/10 py-6 text-center text-sm text-muted">
        © {new Date().getFullYear()} {formation.fullTitle}. Tous droits réservés.
      </div>
    </footer>
  );
}
