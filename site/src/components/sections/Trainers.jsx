import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Globe, Linkedin, User } from 'lucide-react';
import { trainers } from '../../data/trainers';
import { images } from '../../data/images';

function TrainerPhoto({ name, photo }) {
  const [failed, setFailed] = useState(false);
  const src = !failed ? (photo || images.trainerPlaceholder.src) : '';
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-electric/15 via-card to-cyan/20">
      {src ? (
        <img
          src={src}
          alt={photo ? `Portrait de ${name}` : images.trainerPlaceholder.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,119,255,0.22),transparent_65%)]" />
          <span className="relative font-display text-7xl font-bold gradient-text">
            {initials || <User size={64} className="text-cyan" />}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition group-hover:opacity-100" />
    </div>
  );
}

export default function Trainers() {
  return (
    <section id="formateurs" className="section">
      <div className="container-page">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto">
          <h2 className="section-title">Les formateurs</h2>
          <p className="section-sub mx-auto">Une équipe pour vous accompagner des fondamentaux à la mise en ligne de vos projets.</p>
        </motion.div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group card overflow-hidden flex flex-col"
            >
              <TrainerPhoto name={t.name} photo={t.photo} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight">{t.name}</h3>
                    <p className="text-sm text-cyan mt-1">{t.role}</p>
                  </div>
                </div>

                {t.isDemo && (
                  <span className="mt-3 inline-flex w-fit text-[11px] uppercase tracking-wide px-2 py-1 rounded-md bg-yellow-400/10 text-yellow-700 dark:text-yellow-300 border border-yellow-400/20">
                    Profil de démonstration
                  </span>
                )}

                <p className="mt-4 text-sm text-muted flex-1 leading-relaxed">{t.bio}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {t.specialties.map((s) => (
                    <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-line/5 border border-line/10 text-muted">{s}</span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-line/10">
                  {t.portfolio && <a href={t.portfolio} target="_blank" rel="noopener noreferrer" className="btn-secondary py-2 px-3 text-xs"><Globe size={14} /> Portfolio</a>}
                  {t.github && <a href={t.github} target="_blank" rel="noopener noreferrer" className="btn-secondary py-2 px-3 text-xs"><Github size={14} /> GitHub</a>}
                  {t.linkedin && <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary py-2 px-3 text-xs"><Linkedin size={14} /> LinkedIn</a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
