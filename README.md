# PREUVE v0.1

**L’assembleur de certifications gratuites.** Un seul tableau de bord pour suivre 17 parcours recensés, conserver la preuve de complétion et générer un résumé LinkedIn honnête.

## Ce que fait l’application

- **Tableau de bord** : 1 parcours confirmé au départ (OpenAI Academy — AI Foundations, 18/12/2026), 16 non confirmés ; prochain maillon conseillé et feuille de route.
- **Parcours** : 7 priorités IA + 10 parcours internationaux, avec organisme, durée annoncée, type de badge et lien officiel.
- **Preuves** : case « Je l’ai terminé », date, URL de vérification, note ; sauvegarde dans le navigateur (localStorage).
- **Mon dossier** : résumé LinkedIn et dossier imprimable généré uniquement depuis les parcours confirmés ; export/import JSON.

## Limites assumées

- Prototype **local-first** : pas de compte, pas de base de données partagée, pas de paiement branché. Chaque navigateur garde sa propre progression.
- Les 17 parcours sont ceux recensés les 26 et 29 décembre 2026. Les catalogues FAO, PNUE, Meta Blueprint et OpenAI Academy contiennent d’autres cours non décomptés.
- Les liens, durées et modalités de certificat doivent être recontrôlés avant inscription. « Gratuit » s’entend au moment de la vérification.
- **Badges, attestations et certificats de complétion uniquement** : jamais des diplômes ni des certifications professionnelles réglementées.
- Aucune donnée n’est envoyée à un serveur par l’application. Les liens externes s’ouvrent dans un nouvel onglet.

## Lancer / déployer

Site statique, sans dépendance :

```bash
python3 -m http.server 8080
# puis http://localhost:8080/preuve-certifs/
```

GitHub Pages : dépôt `preuve-certifs`, branche `main`, racine `/`.

## Fichiers

- `index.html` — structure de l’application
- `styles.css` — design responsive
- `certs.js` — données des 17 parcours et état initial confirmé
- `app.js` — logique locale, dossier et import/export
- `manifest.webmanifest` + `icon.svg` — installation PWA légère

## État

**CONSTRUIT_NON_TESTÉ** avant vérification navigateur, puis **TESTÉ_NON_PUBLIÉ**, puis **PUBLIÉ_NON_VÉRIFIÉ** après activation Pages. Ne jamais écrire « terminé » avant contrôle de l’URL publique et du parcours principal.

## Suite micro-SaaS (non branchée)

Pour un vrai service multi-utilisateur : auth, base de données, synchronisation, paiement et politique de confidentialité. Ne pas afficher de prix actif avant d’avoir encaissé et testé le parcours.
