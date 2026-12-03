// Configuration centrale : modifiable sans toucher aux composants.
export const siteConfig = {
  // URL secrète d'accès à l'administration (à changer avant mise en ligne).
  adminPath: '/console-vibe-2027',
  theme: {
    defaultTheme: 'light', // 'light' par défaut, 'dark' en secondaire
    storageKey: 'vibe-theme',
  },
};

export const adminLoginPath = `${siteConfig.adminPath}/login`;
