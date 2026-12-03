// Toutes les images et leurs descriptions (textes alternatifs) sont centralisées ici.
// Laissez `src` vide pour afficher l'avatar/visuel généré automatiquement.
export const images = {
  favicon: {
    src: '/favicon.svg',
    alt: 'Logo Vibe Coding',
  },
  logo: {
    src: '/favicon.svg',
    alt: 'Vibe Coding',
  },
  trainerPlaceholder: {
    // Portrait 4:5 recommandé (≥ 800 px de large). Vide = avatar avec initiales.
    src: '',
    alt: 'Avatar par défaut d’un formateur',
  },
  hero: {
    // Laissez src vide pour conserver la composition « écran de code » intégrée.
    src: '',
    alt: 'Écran de code dans un éditeur avec OpenCode et les fondamentaux du développement',
    editorTitle: 'app.jsx — OpenCode',
    cards: [
      { icon: 'bot', title: 'OpenCode + IA', text: 'Piloter, générer, itérer' },
      { icon: 'terminal', title: 'Fondamentaux', text: 'Comprendre & contrôler' },
    ],
  },
};
