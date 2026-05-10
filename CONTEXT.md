# CONTEXT.md — Portfolio Akambi Moctar FASSASSI

> Fichier de reprise de contexte. À lire en début de nouvelle conversation.

---

## 1. Identité du projet

**Propriétaire :** Akambi Moctar FASSASSI  
**Objectif :** Portfolio web personnel — vitrine pour la recherche d'**alternance 3 ans** en ingénierie énergétique (septembre 2026, ISTP Mines Saint-Étienne)  
**Email :** mocfas0@gmail.com · **Tél :** 07 44 29 58 76  
**LinkedIn :** https://www.linkedin.com/in/moctarfassassi *(lien déjà mis à jour dans index.html — hero chip)*  
**Localisation :** Bordeaux · Mobilité nationale · Permis B

---

## 2. Contraintes techniques

- **Vanilla uniquement** : HTML + CSS + JS, zéro framework, zéro build system
- **Ouverture directe** dans Chrome via `file://` (Python et Node.js absents de la machine)
- **CDN externes** :
  - Google Fonts — `Syne` (titres) + `DM Sans` (corps)
  - Font Awesome 6.5.1 (cdnjs)
- **Pas de serveur local** disponible pour la prévisualisation

---

## 3. Structure des fichiers

```
portfolio-moctar/
│
├── index.html              ← Page principale (6 sections : accueil, dimensionner,
│                              optimiser, réaliser, exploiter, contact & parcours)
├── style.css               ← ~1 900 lignes. Tout le design system
├── script.js               ← ~200 lignes. Vanilla JS (étoiles, nav, typewriter,
│                              scroll reveal, progress bars, timeline, formulaire)
├── cv.pdf                  ← Placeholder minimal — À REMPLACER par le vrai CV
│
├── images/                 ← Dossier à créer / remplir (photos + captures)
│   └── placeholder.svg     ← SVG générique (bolt icon)
│
├── documents/              ← Dossier à créer / remplir (PDF rapports, DPGF…)
│
└── projects/               ← Pages de détail (une par projet)
    ├── chambre-froide-co2.html
    ├── bilan-puissance.html
    ├── diagnostic-bordeaux.html
    ├── iso-50001-ufc.html
    ├── renovation-biosourcee.html
    ├── planification-chantier.html
    ├── ehpad-drv.html
    ├── sodexo-maintenance.html
    ├── habilitation-electrique.html
    └── maintenance-electromecanique.html
```

---

## 4. Architecture CSS — design tokens (`:root`)

```css
--bg: #070c18          /* fond principal (bleu nuit très sombre) */
--bg-2: #0d1527        /* fond secondaire */
--bg-card: #111e36     /* fond des cartes */
--accent: #00c9a7      /* vert-teal (couleur principale) */
--accent-2: #f59e0b    /* ambre (doc placeholders) */
--accent-3: #818cf8    /* indigo (timeline académique) */
--font-head: 'Syne'    /* titres / badges */
--font-body: 'DM Sans' /* corps de texte */
--nav-h: 68px
```

---

## 5. Architecture HTML — sections de index.html

| # | ID | Titre affiché | Contenu |
|---|---|---|---|
| 01 | `#accueil` | Accueil | Hero : photo, typewriter, badges, barres de progression, langues, CV |
| 02 | `#dimensionner` | Dimensionner | 2 projets : Chambre froide CO₂ · Bilan de puissance |
| 03 | `#optimiser` | Optimiser | 3 projets : Diagnostic Bordeaux · ISO 50001 UFC · Rénovation biosourcée |
| 04 | `#realiser` | Réaliser | 2 projets : Planification chantier · EHPAD DRV |
| 05 | `#exploiter` | Exploiter | 3 projets : Sodexo · Habilitation élec. · Maintenance électromécanique |
| 06 | `#contact` | Contact & Parcours | Timelines (académique + pro) · Formulaire mailto · Centres d'intérêt |

---

## 6. Correspondance projets ↔ fichiers

| Section | Projet | Fichier détail |
|---------|--------|----------------|
| Dimensionner | Chambre Froide CO₂ / R744 | `projects/chambre-froide-co2.html` |
| Dimensionner | Bilan de Puissance Électrique | `projects/bilan-puissance.html` |
| Optimiser | Diagnostic Bâtiment Bordeaux | `projects/diagnostic-bordeaux.html` |
| Optimiser | SMé ISO 50001 — UFC Bât. Néel | `projects/iso-50001-ufc.html` |
| Optimiser | Rénovation Thermique Biosourcée | `projects/renovation-biosourcee.html` |
| Réaliser | Planification & Chiffrage Chantier | `projects/planification-chantier.html` |
| Réaliser | EHPAD Le Verdon — DRV 3 tubes | `projects/ehpad-drv.html` |
| Exploiter | Maintenance CVC Sodexo / UBx | `projects/sodexo-maintenance.html` |
| Exploiter | Habilitation Électrique NF C 18-510 | `projects/habilitation-electrique.html` |
| Exploiter | Maintenance Électromécanique | `projects/maintenance-electromecanique.html` |

---

## 7. Fonctionnalités JS (script.js)

| Fonctionnalité | Mécanisme | Notes |
|---|---|---|
| Fond étoilé | IIFE — 130 `<span class="star">` générés | `#hero-stars` dans le hero |
| Nav scroll | `classList.toggle('scrolled', scrollY > 60)` | Pages projet : `class="scrolled"` fixé en HTML |
| Burger mobile | `classList.toggle('open')` | Fermeture au clic extérieur |
| Lien actif nav | `IntersectionObserver` sur `section[id]` | Uniquement sur index.html |
| Typewriter | `setTimeout` caractère par caractère | `#typewriter-target` — null-guard si absent |
| Hero cascade | Déclenché à la fin du typewriter | Classes `reveal-item` + `data-delay` |
| Scroll reveal | `IntersectionObserver` → `.is-visible` | `[data-reveal]` + `.project-block` + `.project-pagination` |
| Progress bars | `IntersectionObserver` → `width = data-progress%` | `.progress-fill` |
| Timeline stagger | `IntersectionObserver` + `setTimeout` 110ms | `.timeline-item[data-reveal]` |
| Formulaire | `mailto:` pré-rempli | `mocfas0@gmail.com` |
| Smooth scroll | `scrollIntoView` | Fallback CSS natif |

---

## 8. Animations — pages de détail projet

Gérées **entièrement par CSS + une ligne JS**, sans modifier les 10 HTML :

- **Hero** (breadcrumb → category → tags → titre → desc → métriques) : `@keyframes fadeUp` avec délais échelonnés (0,05s → 0,95s) — automatique au chargement
- **Blocs de contenu** (`.project-block`) + **pagination** : `opacity:0 + translateY` → `.is-visible` via `IntersectionObserver` au scroll
- **`prefers-reduced-motion`** : toutes les animations désactivées proprement

---

## 9. Ce qui est TERMINÉ ✅

- [x] Design system complet (CSS tokens, typo, couleurs, responsive 3 breakpoints)
- [x] Section accueil : photo placeholder (carré), typewriter, étoiles, barres, langues
- [x] 10 cartes projet sur index.html (format teaser compact : desc + stat-chips + bouton CTA)
- [x] Timelines dual (académique indigo / pro teal), ordre antéchronologique
- [x] Formulaire contact (mailto pré-rempli)
- [x] 10 pages de détail dans `projects/` avec : breadcrumb · hero métriques · démarche en étapes · résultats chiffrés · grille preuves · pagination prev/next
- [x] Animations scroll reveal sur toutes les pages (index + détails)
- [x] LinkedIn renseigné dans le hero (chip) : `www.linkedin.com/in/moctarfassassi`
- [x] `cv.pdf` placeholder présent (à remplacer)

---

## 10. Ce qui RESTE À FAIRE ⏳

### Priorité 1 — Contenu personnel indispensable

- [ ] **Remplacer `cv.pdf`** par le vrai fichier CV
- [ ] **Photo de profil** : mettre `images/photo-profil.jpg` (190×190 min) et remplacer le placeholder dans index.html :
  ```html
  <!-- Supprimer le <div class="profile-photo-placeholder">...</div> -->
  <!-- Coller à la place : -->
  <img src="images/photo-profil.jpg" alt="Akambi Moctar FASSASSI" class="profile-photo">
  ```
- [ ] **LinkedIn** : vérifier que le lien est aussi mis à jour dans la section Contact et le footer (recherche `href="#"` dans index.html)

### Priorité 2 — Preuves visuelles (par projet)

Chaque page de détail dans `projects/` contient des `proof-placeholder` avec commentaires HTML indiquant exactement comment les remplacer.

**Pour une image :**
```html
<!-- Supprimer le <div class="proof-placeholder">...</div> -->
<!-- Coller : -->
<img src="../images/nom-du-fichier.jpg" alt="Description" class="proof-img">
```

**Pour un PDF :**
```html
<!-- Supprimer le <div class="proof-placeholder proof-placeholder--doc">...</div> -->
<!-- Coller : -->
<a href="../documents/nom-du-fichier.pdf" class="proof-link" target="_blank">
  <i class="fa-solid fa-file-lines"></i>
  <span>Titre du document</span>
  <small>Cliquer pour ouvrir</small>
</a>
```

**Liste des preuves à fournir :**

| Projet | Images attendues | PDFs attendus |
|--------|-----------------|---------------|
| Chambre froide CO₂ | bitzer-simulation.jpg · schema-cycle-co2.jpg · calcul-danfoss.jpg | note-calcul-co2.pdf |
| Bilan de puissance | tableau-bilan-puissance.jpg · schema-reseau-electrique.jpg | dpgf-bilan-puissance.pdf |
| Diagnostic Bordeaux | tableau-inventaire-equipements.jpg · photo-site-bordeaux.jpg · fiche-equipement.jpg | rapport-edl.pdf |
| ISO 50001 UFC | graphique-consommations.jpg · tableau-roi.jpg | plan-actions-chiffre.pdf |
| Rénovation biosourcée | dpe-avant-apres.jpg · capture-logiciel-thermique.jpg · schema-enveloppe.jpg | rapport-renovation-biosource.pdf |
| Planification chantier | capture-gantt.jpg · plan-implantation.jpg | dpgf-chantier-cvc.pdf |
| EHPAD DRV | plan-ventilation-ehpad.jpg · photo-unites-haier.jpg · schema-frigorifique-drv.jpg | *(aucun)* |
| Sodexo maintenance | photo-pac-terrain.jpg · tableau-bord-kpi.jpg · photo-intervention-sodexo.jpg | rapport-diagnostic-pac.pdf |
| Habilitation électrique | photo-armoire-electrique.jpg | schema-electrique.pdf · attestation-habilitation.pdf |
| Maintenance électromécanique | photo-moteur.jpg · releves-mesures.jpg · photo-intervention-terrain.jpg | *(aucun)* |

> **Convention :** images dans `images/`, PDFs dans `documents/` (dossiers à créer à la racine du projet).

### Priorité 3 — Optionnel / peaufinage

- [ ] Déploiement en ligne (Netlify recommandé : glisser-déposer le dossier sur netlify.com)
- [ ] Favicon personnalisé (`favicon.ico` ou `favicon.svg` à la racine)
- [ ] Ajout d'une section ou d'un badge "Disponible dès septembre 2026"
- [ ] Vérifier les liens LinkedIn dans le footer et la section Contact (3 occurrences au total dans index.html)

---

## 11. Comment reprendre dans une nouvelle conversation

1. Partager ce fichier en début de session : *"Lis CONTEXT.md pour reprendre le contexte"*
2. Indiquer la tâche précise : ex. *"Remplace les preuves du projet Chambre froide"* ou *"Ajoute ma photo de profil"*
3. Rappel : **pas de serveur local** — tester en ouvrant directement dans Chrome

---

*Dernière mise à jour : 2026-05-10*
