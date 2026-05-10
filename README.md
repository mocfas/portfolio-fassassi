# Portfolio — Akambi Moctar FASSASSI

Portfolio web statique mono-page. Aucun framework, aucune dépendance à installer.
Ouvre `index.html` directement dans Chrome pour voir le résultat.

---

## Étape 1 — Déployer sur Netlify

1. Crée un compte sur [netlify.com](https://netlify.com) (gratuit).
2. Dans le tableau de bord, clique **"Add new site" → "Deploy manually"**.
3. Glisse-dépose le **dossier entier `portfolio-moctar/`** dans la zone de dépôt.
4. Netlify génère une URL publique en quelques secondes (ex : `amf-energie.netlify.app`).
5. Pour personnaliser l'URL : **"Site configuration" → "Change site name"**.

> Pour les mises à jour suivantes, glisse à nouveau le dossier entier — Netlify remplace automatiquement l'ancienne version.

---

## Étape 2 — Remplacer les images placeholder

Chaque placeholder dans `index.html` contient un commentaire indiquant le fichier attendu :

```html
<!-- Remplacer par : images/bitzer-simulation.jpg -->
```

**Procédure en 3 étapes :**

**a)** Place ton image dans `images/` avec le nom exact indiqué dans le commentaire.

**b)** Dans `index.html`, remplace le `<div class="proof-placeholder">` par une balise `<img>` :

```html
<!-- AVANT -->
<div class="proof-placeholder">
  <!-- Remplacer par : images/bitzer-simulation.jpg -->
  <i class="fa-regular fa-image"></i>
  <span>Insérer simulation Bitzer</span>
</div>

<!-- APRÈS -->
<img
  src="images/bitzer-simulation.jpg"
  alt="Simulation Bitzer — Chambre froide CO2 transcritique"
  class="proof-img"
  loading="lazy"
/>
```

**c)** Ajoute ce style dans `style.css` si tu ne l'as pas encore :

```css
.proof-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.07);
}
```

**Formats recommandés :** JPG ou WebP · Résolution conseillée : 800×600 px minimum.

---

## Étape 3 — Mettre à jour le CV

1. Exporte ton CV en PDF depuis Word, Canva ou LibreOffice.
2. Renomme le fichier exactement **`cv.pdf`**.
3. Remplace le fichier `cv.pdf` existant dans le dossier `portfolio-moctar/`.
4. Le bouton "Télécharger mon CV" et le lien "Mon CV" dans le footer pointent automatiquement vers ce fichier.

---

## Étape 4 — Modifier le contenu textuel

Tout le contenu est dans `index.html`. Utilise VS Code (recommandé) ou un éditeur de texte.
Les 6 sections sont délimitées par des commentaires bien visibles :

```html
<!-- SECTION 1 — ACCUEIL -->
<!-- SECTION 2 — DIMENSIONNER -->
<!-- SECTION 3 — OPTIMISER -->
<!-- SECTION 4 — RÉALISER -->
<!-- SECTION 5 — EXPLOITER -->
<!-- SECTION 6 — CONTACT & PARCOURS -->
```

Pour modifier la couleur principale (teal), change `--accent` dans les variables CSS en tête de `style.css`.

---

## Étape 5 — Ajouter ton lien LinkedIn

Dans `index.html`, cherche toutes les occurrences de `href="#"` associées à l'icône LinkedIn
et remplace `#` par ton URL complète :

```html
<!-- AVANT -->
<a href="#" class="contact-chip" aria-label="Profil LinkedIn">

<!-- APRÈS -->
<a href="https://www.linkedin.com/in/ton-profil-id"
   target="_blank"
   rel="noopener noreferrer"
   class="contact-chip"
   aria-label="Profil LinkedIn">
```

Il y a 3 occurrences à mettre à jour : hero, section contact, footer.

---

## Structure des fichiers

```
portfolio-moctar/
├── index.html          ← page unique complète
├── style.css           ← tout le design
├── script.js           ← animations & interactions
├── cv.pdf              ← ton CV (à remplacer)
├── README.md           ← ce fichier
└── images/
    ├── placeholder.svg ← générique (peut être supprimé après)
    └── ...             ← tes images à ajouter ici
```
