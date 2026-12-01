# HAMNIA & FILS SARLU — Site Web Statique

Site vitrine statique moderne, responsive et prêt à être hébergé (Netlify, Vercel, GitHub Pages, cPanel/Apache/Nginx) pour la société **HAMNIA et FILS SARLU** (anciennement *EHN - Établissement Hamadoun Niangado*).

## Informations intégrées
- **Raison sociale :** HAMNIA & FILS SARLU (Fondée en 1996 par M. Hamadoun Niangado, présidée depuis 2018 par M. Youssouf Niangado)
- **Activité :** Importation, distribution en gros et commercialisation de produits agro-alimentaires et d'épicerie de première nécessité
- **Adresse :** TITIBOUGOU - BP 1972 BAMAKO (Derrière l’usine des Nattes), Mali
- **Téléphones :** `+223 20 24 12 60` / `+223 76 03 76 96` (ainsi que la ligne commerciale/WhatsApp `+223 93 67 68 51`)
- **Coordonnées GPS (Carte interactive Leaflet + Google Maps) :** `12.672462402380651, -7.910042205647576`
- **Gammes de produits :**
  1. **Jus naturels Pap's** (plusieurs saveurs)
  2. **Nutrilac** (céréales lactées)
  3. **Mulik MilkShake** (plusieurs saveurs)
  4. **Double Seven (77)** (boissons énergisantes)
  5. **Promess** (lait entier & écrémé UHT)

## Structure du projet
```text
Hamnia/
├── index.html                  # Page principale complète (SEO, OpenGraph, Schema, sections)
├── README.md                   # Documentation d'hébergement
└── assets/
    ├── css/
    │   └── styles.css          # Feuille de style responsive aux couleurs du logo Hamnia & Fils
    ├── js/
    │   └── main.js             # Carte interactive GPS, filtre catalogue, galerie Lightbox, formulaire WhatsApp
    └── images/                 # Logo + 16 images produits et galerie téléchargées localement
```

## Déploiement / Hébergement
Aucune compilation ni base de données n'est requise :
- **En local :** Ouvrez simplement `index.html` dans votre navigateur.
- **Sur un hébergeur (Hostinger, LWS, OVH, cPanel, Netlify, Vercel) :** Téléversez le contenu du dossier `Hamnia` directement à la racine (`public_html/` ou glisser-déposer sur Netlify Drop).
