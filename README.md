# PREUVE v0.2

**Tableau de bord des certifications gratuites, diplômes, agenda, opportunités et veille IA.** Un seul dossier pour suivre les parcours, garder la preuve de complétion et générer un résumé LinkedIn honnête.

Mise à jour : 30 décembre 2026.

## Ce que contient l’application

- **Tableau de bord** : 25 parcours recensés (12 priorité IA, 10 internationaux, 3 diplômes gratuits), 1 confirmé (OpenAI Academy — AI Foundations, 18/12/2026), prochain maillon conseillé et feuille de route.
- **Parcours** : filtres Priorité IA / International / Diplômes / À faire, recherche, cases « Je l’ai terminé », date, URL de preuve, note ; sauvegarde navigateur (localStorage).
- **Agenda** : 9 rendez-vous en ligne gratuits de janvier à juin 2027 (webinaires français, AI for Good de l’UIT, AI for Good Global Summit, Geneva AI Summit).
- **Opportunités** : 13 fiches avec date limite — Africa AiPreneur Prize (22/01/2027), Horizon Europe International cooperation in AI (18/03/2027), bourse MBZUAI, postes CeSIA, CERN openlab, plateformes d’entraînement IA (DataAnnotation, Mercor, Outlier…), baromètre et plateformes freelance.
- **Écosystème IA** : état des 12 services et IA reliés aux comptes (Google, GitHub, LinkedIn, X, Supabase, Netlify, Stripe, Gemini, YouTube, Content Rewards) et 10 réseaux rares (Kwaai, Agent Community, Remote Builders, AI for Good, CERN, DeepMind, Kaggle, Hugging Face, Xpert-NET, Skool).
- **Veille IA** : 10 sorties et faits marquants du 29–30 décembre 2026 (Claude Opus 5.6, GPT-6.3 Astra, Antigravity, MiniCPM-o 5.5, Seedance 2.6, Lyria 4, TinyASR…).
- **Mon dossier** : résumé LinkedIn, dossier imprimable, export/import JSON.

## Fichiers

- `index.html` — structure à 8 onglets
- `styles.css` — design responsive (ajouts v0.2 en fin de fichier)
- `certs.js` — 25 parcours (`priorite`, `international`, `universite`) + état initial confirmé
- `veille.js` — données datées : `PREUVE_VEILLE`, `PREUVE_AGENDA`, `PREUVE_OPPORTUNITES`, `PREUVE_ECOSYSTEME`
- `app.js` — logique locale, rendu des nouvelles sections, filtres, dossier, import/export
- `manifest.webmanifest` + `icon.svg` — PWA légère

## Mettre à jour (évolutif)

Les trois onglets Agenda, Opportunités, Écosystème et Veille sont rendus depuis `veille.js` : pour ajouter une entrée, il suffit d’ajouter un objet dans le tableau correspondant (date ISO `AAAA-MM-JJ`, titre, détail, « pour toi », URL). Les compteurs des onglets suivent automatiquement. Les parcours s’ajoutent dans `certs.js` avec `group: "priorite" | "international" | "universite"` et un `order` croissant.

## Limites assumées

- Prototype **local-first** : pas de compte, pas de base partagée, pas de paiement branché.
- Les 25 parcours et les 32 fiches (agenda, opportunités, réseaux, veille) sont ceux recensés du 26 au 30 décembre 2026. Dates limites et montants doivent être revérifiés avant toute démarche : aucun dossier n’a été déposé.
- **Badges, attestations et certificats de complétion** pour la plupart ; seuls WorldQuant University (certificat et master accrédités), Harvard CS50 AI, Oracle et Databricks délivrent des titres ou certifications à leur nom.
- Les statuts de l’onglet Écosystème sont ceux constatés le 30/12/2026 : aucune clé n’est stockée ni exposée dans le site.
- Aucune donnée n’est envoyée à un serveur par l’application.
