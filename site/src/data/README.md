# Données modifiables du site

Tous les contenus importants sont centralisés ici. Modifiez ces fichiers, pas les composants.

| Fichier | Contenu |
|---|---|
| `config.js` | URL secrète de l'administration (`adminPath`), thème par défaut (`light`/`dark`) et clé de stockage du thème. |
| `formation.js` | Nom, titre, sous-titre, lieu, période, durée, places, tarifs, textes du hero et boutons. |
| `modules.js` | Programme complet : modules, objectifs, contenu détaillé, compétences. |
| `trainers.js` | Formateurs : nom, rôle, biographie, spécialités, photo, portfolio, GitHub, LinkedIn. Les profils actuels sont des démonstrations marquées `isDemo: true`. |
| `technologies.js` | Technologies affichées, catégories et outils IA. |
| `images.js` | Chemins des images + descriptions (textes alternatifs), visuel du hero, logo, avatar par défaut. |
| `faq.js` | Questions et réponses de la FAQ. |
| `contacts.js` | Numéros de téléphone/WhatsApp et informations de contact. |

## Remplacer un formateur

Dans `trainers.js`, modifiez un objet existant ou ajoutez-en un :

```js
{
  id: 6,
  name: 'Nom réel',
  role: 'Formateur – Frontend',
  bio: 'Biographie réelle…',
  specialties: ['React', 'Tailwind CSS'],
  photo: 'https://exemple.com/photo.jpg', // portrait conseillé : 4:5, ≥ 800 px de large ; vide = avatar généré
  portfolio: 'https://…',
  github: 'https://github.com/…',
  linkedin: '', // facultatif
  isDemo: false, // retirez le badge « profil de démonstration »
}
```

## Remplacer une image

Dans `images.js`, renseignez `src` avec une URL ou un fichier placé dans `public/`
(ex. `photo: '/formateurs/nom.jpg'`). Renseignez toujours `alt` pour l'accessibilité.

**Photos des formateurs :** les cartes affichent un grand portrait au format **4:5**
(environ 410 × 510 px sur desktop). Utilisez idéalement une photo verticale
d'au moins **800 px de large**, bien éclairée, avec le visage centré. Les images
sont recadrées automatiquement (`object-cover`) sans déformation.

## Changer l'URL de l'administration

Dans `config.js`, modifiez `adminPath` (ex. `'/mon-espace-prive-2027'`).
L'ancienne URL ne fonctionnera plus. Changez aussi la clé du script de thème
dans `index.html` uniquement si vous modifiez `theme.storageKey`.
