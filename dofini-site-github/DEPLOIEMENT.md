# Mise en ligne du nouveau site DOFINI Productions

Le site final est prêt dans le dossier **`dofini-site/site-final/`** (≈ 3,4 Mo, tout inclus).
Le sous-domaine actuel **dofini-productions-bf.netlify.app** est conservé.

---

## Option A — Glisser-déposer (la plus simple, 2 minutes)

1. Ouvrir https://app.netlify.com et cliquer sur le site **dofini-productions-bf**.
2. Onglet **Deploys** → glisser le **dossier `site-final`** (pas son contenu) dans la zone « drag and drop ».
3. Attendre la fin du déploiement (~10 secondes).

> ⚠️ Déployer dans le site existant remplace l'ancien site : les anciennes URLs
> (`/services.html`, etc.) continueront de fonctionner grâce au fichier `_redirects`.

## Option B — Via Git (recommandée pour les mises à jour futures)

1. Mettre le dossier `dofini-site/` sur GitHub (le fichier `netlify.toml` à la racine
   indique déjà à Netlify : dossier à publier = `site-final`).
2. Dans Netlify : **Site configuration → Build & deploy → Link repository**.
3. Chaque `git push` redéploiera automatiquement le site.

Si Netlify demande les réglages : **build command** = `python3 build.py`,
**publish directory** = `site-final`.

---

## Après la mise en ligne — checklist (10 min)

| # | Vérification | Comment |
|---|---|---|
| 1 | Accueil et 8 pages s'affichent | Ouvrir `/`, `/services/`, `/tarifs/`, `/realisations/`, `/reservation/`, `/avis/`, `/merci/`, `/confidentialite/`, `/mentions-legales/` |
| 2 | Anciennes URLs redirigées | Ouvrir `https://dofini-productions-bf.netlify.app/services.html` → doit arriver sur `/services/` |
| 3 | **Formulaire de réservation** | Remplir et envoyer une demande test → vérifier l'onglet **Forms** dans Netlify et la page `/merci/` |
| 4 | Boutons WhatsApp | Cliquer sur le bouton flottant et les boutons « Envoyer par WhatsApp » |
| 5 | Menu mobile | Réduire la fenêtre : le burger ouvre/ferme le menu |
| 6 | Sitemap accessible | `https://dofini-productions-bf.netlify.app/sitemap.xml` |

## Référencement (une fois, ~15 min)

1. **Google Search Console** : https://search.google.com/search-console
   - Ajouter la propriété `https://dofini-productions-bf.netlify.app` (préfixe d'URL).
   - Puis **Sitemaps** → soumettre `sitemap.xml`.
2. Demander l'indexation de la page d'accueil (inspection d'URL → « Demander l'indexation »).

## À venir (non bloquant)

- **Témoignages clients** : dès que les avis réels sont collectés (formulaire `/avis/`
  ou WhatsApp), ajouter chaque avis en 1 bloc dans `src/assets/data/avis.js`,
  puis reconstruire (`python3 build.py`) et redéployer. La moyenne et le bloc
  accueil s'affichent automatiquement.
- **Visuels d'événements** : uniquement après autorisation écrite des intéressés.
- **Statistiques sans cookies** (Umami/Plausible) : créer le compte, renseigner
  l'URL du script dans `src/base.html` et passer `active: true` dans
  `src/assets/js/analytics.js` — ou demander l'ajout avant reconstruction.
