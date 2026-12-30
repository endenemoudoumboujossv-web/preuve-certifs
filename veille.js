/* PREUVE v0.2 — données de veille, agenda, opportunités et écosystème. Relevé du 30/12/2026. */
window.PREUVE_MAJ = "30 décembre 2026";
window.PREUVE_VEILLE = [
 {
  "cat": "Modèle",
  "date": "2026-12-21",
  "detail": "Anthropic sort Opus 5.6 (4 $ / 20 $ par million de jetons) et Sonnet 5.6 (2 $ / 10 $), avec 1M de contexte. Opus 5.6 prend la 1re place de l’indice général Epoch AI (176,5). À savoir : le 30 déc., ActuIA rapporte qu’Opus 5.6 conserve 30 jours par défaut les prompts des entreprises, sauf dérogation ou stockage spécial.",
  "title": "Claude Opus 5.6 et Sonnet 5.6 : 1M de contexte, prix inchangés",
  "url": "https://aibriefs.news/ai-news-today",
  "use": "Si tu branches une API Claude sur ThermoScanAI, prévois cette conservation de 30 jours dans la note de confidentialité."
 },
 {
  "cat": "Outil",
  "date": "2026-12-30",
  "detail": "Déployé pour les abonnés Pro (hors EEE, Royaume-Uni, Suisse) et Business Premium. ChatGPT voit l’écran en flux vidéo et exécute : ouvrir des applications, écrire des e-mails, réorganiser les fenêtres. OpenAI annonce plus de 10 fois la vitesse des fonctions computer-use précédentes.",
  "title": "OpenAI Skydive : ChatGPT pilote un Mac à la voix",
  "url": "https://aibriefs.news/ai-news-today",
  "use": "Piste pour automatiser les tâches répétitives sur Mac, pas disponible en France pour l’instant."
 },
 {
  "cat": "Outil",
  "date": "2026-12-29",
  "detail": "Duplication d’une session d’agent en cours dans un bac à sable neuf (deux agents essaient deux approches), outils connectés affichés en tableaux de bord en direct, synchronisation des plugins bureau/web, aperçu de fichiers, graphiques et tableaux. La CLI 1.6.5 laisse aussi voir des commandes « Gemini Bots » (fuite, non annoncé par Google).",
  "title": "Google Antigravity : quatre mises à jour pour les agents",
  "url": "https://theindependentai.com/news/2026-12-30",
  "use": "Gratuit : dupliquer la conversation MediGrid pour reprendre le chantier sans repartir de zéro."
 },
 {
  "cat": "Open weights",
  "date": "2026-12-29",
  "detail": "OpenBMB publie MiniCPM-o 5.5 (35B-A3B, Apache 2.0) qui écoute, regarde et parle en même temps ; Ant Group ouvre LLaDA3.0-Live (voix-voix chinois/anglais, full-duplex, 94,3/100 chez Artificial Analysis) ; Ling-3.3-flash passe en licence MIT. DeepSeek V4.1 Flash 1214 reste le moins cher en 1M de contexte (0,10 à 0,15 $/M) et Qwen4-35B-A3B est en Apache 2.0.",
  "title": "MiniCPM-o 5.5, LLaDA3.0-Live, Ling-3.3-flash : l’omni-modal s’ouvre",
  "url": "https://vcdx133.com/2026/12/30/ai-daily-dec-30-2026/",
  "use": "Utile si un jour tu héberges ton propre modèle ; aujourd’hui, rien à installer."
 },
 {
  "cat": "Vidéo",
  "date": "2026-12-30",
  "detail": "Seedance 2.6 sort des vidéos 4K et sert déjà à des courts-métrages ; Qwen-Image-3.5 (Alibaba) fait de l’édition d’image à fond transparent pour 1 à 2 cents l’image ; Nano Banana 3 sépare les calques. Sand AI publie MAGI-2 (vidéo et son) mais la licence interdit l’usage commercial.",
  "title": "Seedance 2.6 (ByteDance) en 4K, MAGI-2 à licence non commerciale",
  "url": "https://ai.info/daily/2026-12-30",
  "use": "Pour les visuels ThermoScanAI : Qwen-Image-3.5 est le moins cher ; MAGI-2 est à écarter pour une prestation client."
 },
 {
  "cat": "Audio",
  "date": "2026-12-28",
  "detail": "Google Lyria 4 modifie une section d’un morceau au lieu de le refaire ; GPT-Live-1.2 tient une conversation en regardant une caméra ; Mistral Voxtral 3.1 transcrit la parole ; Telegram publie TinyASR (Apache 2.0, 75 langues, paquets de 30 à 38 Mo) qui tourne hors ligne.",
  "title": "Voix : Lyria 4, GPT-Live-1.2, Voxtral 3.1, TinyASR hors ligne",
  "url": "https://dcod.ch/2026/12/30/ia-et-cybersecurite-30-decembre-2026/",
  "use": "COZY CHRISTMAS et les clips gospel : TinyASR peut sous-titrer hors ligne gratuitement."
 },
 {
  "cat": "Outil",
  "date": "2026-12-26",
  "detail": "Vercel AI Gateway ajoute Auto Routing (bêta publique, 26 déc.) ; GitHub Copilot pour JetBrains gagne des automatisations programmées (24 déc.) ; les projets Claude peuvent s’écrire entre eux (bêta Pro/Max/Ultra, 22 déc.) ; ChatGPT prend des notes de réunion sur Mac (22 déc.) ; Hermes Agent 1.1 (Nous Research) pilote plusieurs machines.",
  "title": "Agents : routage automatique Vercel, automatisations Copilot, projets Claude reliés",
  "url": "https://www.aiunfiltered.co/blog/ai-weekly-roundup-product-launches-december-22-28-2026/",
  "use": "À suivre si tu déploies une application qui appelle plusieurs modèles."
 },
 {
  "cat": "Sécurité",
  "date": "2026-12-30",
  "detail": "« Safe in Words, Not in Deeds » mesure 60,8 % de réponses différentes entre ce qu’un modèle dit qu’il ferait et ce qu’il fait en agent (356 cas, 12 modèles). « Delete-to-Deceive » montre qu’un filtre anti-injection peut être détourné pour supprimer des faits utiles. HarnessCheck : 15 harnais de code ont mal signalé des appels d’outils interrompus, dans 144 scénarios sur 226.",
  "title": "Agents IA : l’écart entre ce qu’ils disent et ce qu’ils font",
  "url": "https://vcdx133.com/2026/12/30/ai-daily-dec-30-2026/",
  "use": "Règle : ne jamais laisser un agent publier ou payer sans te demander, et vérifier ce qu’il a vraiment fait."
 },
 {
  "cat": "Politique",
  "date": "2026-12-30",
  "detail": "En Californie, un présentateur ou une voix fictifs qui portent une publicité devront être signalés clairement à partir du 1er janvier 2027. La Chine borne le commerce en direct : seuil proposé à 500 000 abonnés ou 10 000 vues, mention IA affichée en permanence.",
  "title": "Californie : l’acteur IA en publicité doit être signalé dès le 1er janvier 2027",
  "url": "https://adtestbench.com/fr/news/2026-12-30/",
  "use": "Si tu publies des publicités ThermoScanAI avec un avatar ou une voix IA, vérifie la mention obligatoire."
 },
 {
  "cat": "Politique",
  "date": "2026-12-30",
  "detail": "Une page d’aide dit que le test sur bureau a touché moins de 10 % des comptes personnels du 15 au 27 décembre et que les données sont supprimées ; les applications iPhone et Android portaient du code pour un test semblable, désormais désactivé.",
  "title": "Anthropic s’excuse pour le contrôle d’appareil de Claude",
  "url": "https://earlyaccessai.com/rundown/2026-12-30/",
  "use": "Aucune action ; à savoir si tu utilises Claude sur ton téléphone."
 }
];

window.PREUVE_AGENDA = [
 {
  "date": "2027-01-04",
  "lang": "Français",
  "mode": "En ligne",
  "org": "Marjan Trajkov — formations IA",
  "price": "Gratuit",
  "time": "18:30–19:30 (heure suisse)",
  "title": "Webinaire IA gratuit : débutant, intermédiaire, avancé",
  "url": "https://marjantrajkov.ch/formations/webinaires-ia/",
  "why": "1 h en français pour te positionner et poser tes questions."
 },
 {
  "date": "2027-01-13",
  "lang": "Anglais",
  "mode": "En ligne",
  "org": "AI for Good — UIT",
  "price": "Gratuit",
  "time": "20:30–22:00 Paris (14:30–16:00 EST)",
  "title": "Machine Learning sur cubes d’observation de la Terre",
  "url": "https://aiforgood.itu.int/eventcat/webinar/",
  "why": "Des séries d’images satellite aux cartes d’occupation du sol : proche de tes audits thermiques et du bâti."
 },
 {
  "date": "2027-01-18",
  "lang": "Français",
  "mode": "En ligne",
  "org": "CMA Normandie",
  "price": "Gratuit (replay)",
  "time": "12:15–13:15",
  "title": "Webinaire IA pour artisans et petites entreprises",
  "url": "https://cma-normandie.fr/agenda/webinaire-ia-booster-activite-2/",
  "why": "L’argumentaire IA pour les artisans : c’est ton marché pour ThermoScanAI."
 },
 {
  "date": "2027-01-19",
  "lang": "Français",
  "mode": "En ligne",
  "org": "FORCE-N — UN-CHK & Mastercard Foundation",
  "price": "Gratuit",
  "time": "16:00–18:00 (heure du Bénin)",
  "title": "IA pour étudiants : apprendre et mieux s’organiser",
  "url": "https://www.setondji.org/agenda/evenement/e_webinaire-force-n-ia-etudiants",
  "why": "Réseau africain francophone de formation à l’IA ; inscription jusqu’au 18 janvier."
 },
 {
  "date": "2027-01-20",
  "lang": "Français",
  "mode": "En ligne",
  "org": "Sommet IA Xperience",
  "price": "Gratuit",
  "time": "09:00–12:00 CET",
  "title": "Sommet IA Xperience 2027",
  "url": "https://evenitto.com/fr/fr/listings/sommet-ia-xperience-4b65511e",
  "why": "Trois heures sur les outils IA pour l’efficacité et la croissance."
 },
 {
  "date": "2027-01-27",
  "lang": "Français",
  "mode": "En ligne",
  "org": "Neo-IA",
  "price": "Gratuit (20 places)",
  "time": "19:00–20:00",
  "title": "Les actus de l’IA — séance mensuelle",
  "url": "https://neo-ia.fr/event/les-actus-de-l-ia-seance-gratuite-465/register",
  "why": "Veille mensuelle en français, sans engagement."
 },
 {
  "date": "2027-01-05",
  "lang": "Anglais",
  "mode": "En ligne",
  "org": "Remote Builders",
  "price": "Gratuit — inscriptions avant le 31 décembre 2026",
  "time": "5 janvier → 3 février 2027",
  "title": "Build in 30 (saison 1)",
  "url": "https://remotebuilders.io/",
  "why": "Défi de construction sur 30 jours avec des fondateurs remote : sortir un produit fini."
 },
 {
  "date": "2027-01-23",
  "lang": "Anglais",
  "mode": "En ligne",
  "org": "Agent Community",
  "price": "Gratuit",
  "time": "00:00 UTC",
  "title": "Goal Cup — début des épreuves",
  "url": "https://agentcommunity.org/join",
  "why": "Compétition pour ceux qui construisent des agents ; l’adhésion est gratuite."
 },
 {
  "date": "2027-06-21",
  "lang": "Anglais",
  "mode": "Hybride",
  "org": "UIT — AI for Good Global Summit",
  "price": "En ligne gratuit · Palexpo, Genève",
  "time": "21–24 juin 2027",
  "title": "AI for Good Global Summit 2027",
  "url": "https://aiforgood.itu.int/ai-events-calendar/",
  "why": "Le plus grand sommet annuel de l’ONU sur l’IA ; le Geneva AI Summit suit les 21–22 juin, même lieu."
 }
];

window.PREUVE_OPPORTUNITES = [
 {
  "cat": "Concours",
  "deadline": "2027-01-22",
  "detail": "Entreprises d’IA enregistrées en Afrique. Dossier en ligne, en français ou en anglais. Les dix finalistes présentent à Kigali le 22 mars 2027, voyage et hébergement pris en charge.",
  "gain": "Jusqu’à 200 000 $ (une autre fiche annonce jusqu’à 300 000 $)",
  "org": "Cassava Technologies + AISCA",
  "title": "Africa AiPreneur Prize 2027",
  "url": "https://fundradar.africa/fr/opportunities/call-for-applications-cassava-technologies-aisca-africa-aipreneur-priz-3d977819",
  "why": "ThermoScanAI est ta seule offre avec des liens de paiement actifs : c’est le dossier à présenter si une entité est enregistrée."
 },
 {
  "cat": "Subvention",
  "deadline": "2027-03-18",
  "detail": "Référence HORIZON-CL4-2027-04-DIGITAL-EMERGING-06. Consortium d’au moins 3 entités de 3 pays de l’UE, dont un État membre. Les institutions africaines peuvent être financées : données locales, living labs d’IA, transfert de technologies, santé, agriculture, climat, éducation. Dépôt le 18 mars 2027 à 17 h (Bruxelles), 45 pages.",
  "gain": "3 M€ pour 2 projets, soit environ 1,5 M€ par projet (70 à 100 % des coûts)",
  "org": "Commission européenne — Cluster 4",
  "title": "Horizon Europe — International cooperation in AI",
  "url": "https://euraxess.ec.europa.eu/worldwide/africa/news/new-eu3-million-horizon-europe-call-supports-international-ai-partnerships",
  "why": "Voie pour porter un living lab ThermoScanAI, mais il faut d’abord trouver un partenaire universitaire européen."
 },
 {
  "cat": "Bourse",
  "deadline": "2027-02-01",
  "detail": "Deux parcours : IA-Business (sans code) et IA-Engineering. Decision régulière le 1er février 2027. Frais de dossier 200 AED, annulés si le test de sélection dépasse 75 % ou en cas d’exemption, remboursés à l’inscription. M.Sc. et Ph.D. financés (bourse mensuelle) : biologie computationnelle 22 janvier, interaction homme-machine 28 février 2027.",
  "gain": "100 % des frais de scolarité et du coût de la vie pour tout admis",
  "org": "Mohamed bin Zayed University of Artificial Intelligence",
  "title": "MBZUAI — licence en IA 100 % financée (Abu Dhabi)",
  "url": "https://mbzuai.ac.ae/study-artificial-intelligence",
  "why": "À garder pour un proche ou pour plus tard ; le calendrier M.Sc. est déjà fermé pour la plupart des filières."
 },
 {
  "cat": "Emploi",
  "deadline": "2027-01-03",
  "detail": "EU policy officer (Bruxelles, télétravail) ; chercheur en gouvernance technique de l’IA (Europe, télétravail) ; chargé éditorial et relations médias (Paris ou télétravail en Europe). Anglais exigé.",
  "gain": "55 000 à 95 000 € brut annuel",
  "org": "CeSIA",
  "title": "CeSIA — 3 postes (sécurité de l’IA)",
  "url": "https://cesia.org/fr/careers/",
  "why": "Le poste éditorial est le plus accessible ; les deux autres demandent un profil recherche ou politique."
 },
 {
  "cat": "Programme",
  "deadline": "2027-01-21",
  "detail": "Réservé aux étudiants de licence ou de master en informatique, mathématiques, ingénierie ou physique, ayant terminé au moins 3 années d’études supérieures à temps plein en juin 2027. CV, relevé, lettre de recommandation, certificat d’inscription, en PDF.",
  "gain": "9 semaines à Genève, programme étudiant",
  "org": "CERN",
  "title": "CERN openlab — Summer Student Programme 2027",
  "url": "https://openlab.cern/applications-open-for-the-2027-cern-openlab-summer-student-programme/",
  "why": "À transmettre si un proche ou un partenaire est étudiant ; toi, tu n’es plus éligible."
 },
 {
  "cat": "Télétravail",
  "deadline": "",
  "detail": "Un seul test d’entrée, non payé, environ 1 h, une seule tentative. Tu choisis tes projets et tes horaires. Paiement par PayPal.",
  "gain": "Jusqu’à 50 $/h (général), 150 $+ (code et données), 125 $+ (pro et STEM), 40 $ (langues)",
  "org": "DataAnnotation",
  "title": "DataAnnotation — entraînement d’IA, à ton rythme",
  "url": "https://www.trailblazelabs.xyz/journal/ai-training-platforms-compared",
  "why": "Le français est demandé sur la piste langues ; le test est unique, donc à préparer sérieusement."
 },
 {
  "cat": "Télétravail",
  "deadline": "",
  "detail": "Tu postules à des offres ; CV, entretien par IA, parfois épreuve écrite. La plateforme dit ne jamais demander d’argent aux talents. Paiement express optionnel à 1 %.",
  "gain": "Taux fixé dans l’offre, paiement hebdomadaire (Stripe ou Wise)",
  "org": "Mercor",
  "title": "Mercor — missions pour experts (entretien par IA)",
  "url": "https://www.trailblazelabs.xyz/journal/ai-training-platforms-compared",
  "why": "Pour des missions d’évaluation en français ou en ingénierie."
 },
 {
  "cat": "Télétravail",
  "deadline": "",
  "detail": "Inscription et intégration gratuites. Il faut une pièce d’identité, un téléphone du pays de résidence, un CV et un profil LinkedIn. Certains projets exigent un contrôle d’identité ou de l’écran partagé.",
  "gain": "À l’heure ou à la tâche selon le projet",
  "org": "Scale AI",
  "title": "Outlier (Scale AI) — contributions libres",
  "url": "https://app.outlier.ai",
  "why": "Ouvre app.outlier.ai et regarde les rôles ouverts pour ton pays avant de passer une évaluation."
 },
 {
  "cat": "Télétravail",
  "deadline": "",
  "detail": "Alignerr (Labelbox) : candidature, contrôle d’identité, parfois entretien IA, paiement hebdomadaire. micro1 : entretien IA puis offre, paiement deux fois par mois. Handshake AI : pour étudiants et diplômés. Sovrano : finance, droit, fiscalité. Talenry Train : 40 à 150 $/h selon le domaine.",
  "gain": "Alignerr et micro1 affichent une fourchette par annonce ; Sovrano 60 à 125 $ pour les projets d’experts",
  "org": "Divers",
  "title": "Autres plateformes : Alignerr, micro1, Handshake AI, Sovrano, Talenry",
  "url": "https://talenry.com/blog/best-ai-training-platforms/",
  "why": "Aucune ne demande de frais d’entrée ; choisir celles dont les projets correspondent à ton profil (bâtiment, énergie, français)."
 },
 {
  "cat": "Télétravail",
  "deadline": "2027-01-25",
  "detail": "Le poste exige de résider à Budapest (Hongrie). Ouvert aux francophones natifs ou quasi natifs.",
  "gain": "Mission à distance, 3 à 6 mois",
  "org": "Deccan AI",
  "title": "Deccan AI — AI Safety Evaluator français : à écarter",
  "url": "https://jops.africa/fr/opportunities/partner/cmy67yfpm01pzms01tmmgelwa",
  "why": "Tu n’es pas en Hongrie : ne perd pas de temps sur cette offre."
 },
 {
  "cat": "Freelance",
  "deadline": "",
  "detail": "2 561 missions data et IA recensées par FreelanceMention sur un peu plus de huit mois. Les projets d’automatisation avec Make, Zapier ou n8n ont fortement augmenté sur Malt. Le formateur IA profite de l’article 4 du règlement européen sur l’IA.",
  "gain": "Intégrateur d’agents IA 570 €/jour · ingénieur IA 550 €/jour (médian) · formateur IA 540 €/jour · consultant SEO et GEO 499 €/jour",
  "org": "Freeland, FreelanceMention, Malt",
  "title": "Baromètre 2027 : les métiers IA qui recrutent",
  "url": "https://repha.fr/metiers-freelance-ia-recrutent/",
  "why": "Ton couple thermique + IA + n8n te place sur « intégrateur d’agents IA » et « formateur IA »."
 },
 {
  "cat": "Freelance",
  "deadline": "",
  "detail": "Free-Work affichait 6 796 missions tech en ligne le 25 décembre 2026. Codeur.com facture un abonnement pour répondre aux projets. Toptal ne retient que 3 % des candidats (3 à 8 semaines de sélection).",
  "gain": "Free-Work, FreelanceRepublik et Toptal : 0 % sur la mission · Malt : 10 % sur une première mission, puis 5 % après six mois, 2 % si le client vient de toi · Upwork : 0 à 15 %",
  "org": "Comparatif de neuf plateformes",
  "title": "Où trouver des missions data et IA en 2027",
  "url": "https://www.koino.fr/articles/comment-trouver-des-missions-freelance-en-data-ia-en-2025",
  "why": "Commencer par Free-Work (gratuit, sans commission) et Malt pour une première mission courte."
 },
 {
  "cat": "Programme",
  "deadline": "",
  "detail": "Programme de recherche non commerciale, réservé aux personnes ayant une affiliation active dans une université, un institut de recherche ou un laboratoire national. Plus de 25 000 candidatures reçues ; les 1 000 premières places ont été attribuées à partir du 13 octobre 2026.",
  "gain": "6 mois d’accès gratuit au palier le plus élevé et au modèle Gemini 4 Argon",
  "org": "Google",
  "title": "Google Antigravity pour scientifiques : 10 000 places",
  "url": "https://docs.google.com/forms/d/e/1FAIpQLScSnOMSFSm8zfM9siaXufuqAeR6ZP6R33DTzxjqJObjW61GzQ/viewform",
  "why": "Sans affiliation universitaire, ton dossier sera écarté : piste à explorer via un partenaire académique."
 }
];

window.PREUVE_ECOSYSTEME = {
 "comptes": [
  {
   "compte": "endenemoudoumboujossv@gmail.com",
   "name": "Google (Gmail, Docs, Sheets, Drive, Slides)",
   "statut": "Connecté (OAuth)",
   "use": "Lire et écrire e-mails, tableurs, documents."
  },
  {
   "compte": "setprom.cry6.xgrid@gmail.com",
   "name": "Google — 2e compte",
   "statut": "Connecté (OAuth)",
   "use": "Comptes séparés : ne pas mélanger les deux boîtes."
  },
  {
   "compte": "cozy-christmas-kids-…@pages.plusgoogle.com",
   "name": "YouTube — chaîne COZY",
   "statut": "Connecté (OAuth, tag youtube-cozy)",
   "use": "Gérer la chaîne COZY CHRISTMAS Kids."
  },
  {
   "compte": "setprom.cry6.xgrid@gmail.com",
   "name": "YouTube — chaîne ThermoScan",
   "statut": "Connecté (OAuth, tag youtube-thermoscan)",
   "use": "Gérer la chaîne ThermoScanAI."
  },
  {
   "compte": "endenemoudoumboujossv-web",
   "name": "GitHub",
   "statut": "Connecté (OAuth)",
   "use": "22 dépôts, dont preuve-certifs, thermoscanai, agent-zero."
  },
  {
   "compte": "endenemoudoumboujossv@gmail.com",
   "name": "LinkedIn",
   "statut": "Connecté (OAuth, publication)",
   "use": "Publier (droit d’écriture uniquement)."
  },
  {
   "compte": "@JossVenceslas",
   "name": "X (Twitter)",
   "statut": "Connecté (OAuth)",
   "use": "Publier, lire, rechercher."
  },
  {
   "compte": "—",
   "name": "Supabase",
   "statut": "Connecté (OAuth)",
   "use": "Base de données et authentification des projets."
  },
  {
   "compte": "—",
   "name": "Netlify",
   "statut": "Connecté (OAuth + clé API)",
   "use": "Hébergement des sites ; déploiements parfois bloqués par le quota de crédits."
  },
  {
   "compte": "—",
   "name": "Stripe",
   "statut": "Clé restreinte — lecture seule constatée le 30/12",
   "use": "Lire les offres et liens de paiement ; modifier une description reste à faire."
  },
  {
   "compte": "—",
   "name": "Gemini (Google AI)",
   "statut": "Clé API connectée",
   "use": "Seul fournisseur de modèle prêt pour l’API côté serveur."
  },
  {
   "compte": "—",
   "name": "Content Rewards",
   "statut": "Connecté (MCP)",
   "use": "Suivi des gains créateur et des paiements."
  }
 ],
 "reseaux": [
  {
   "detail": "Mouvement open source d’IA personnelle : 1 084 membres, 98 actifs en novembre 2026, nœuds KwaaiNet sur les ordinateurs des membres. Adhésion gratuite, groupes de travail ouverts.",
   "name": "Kwaai",
   "url": "https://kwaai.org/",
   "why": "Réseau rare, sans entreprise derrière : utile pour comprendre l’IA locale."
  },
  {
   "detail": "Communauté gratuite des constructeurs d’agents. Adhésion en une minute, sans moyen de paiement. Goal Cup à partir du 23 janvier 2027, 00:00 UTC.",
   "name": "Agent Community",
   "url": "https://agentcommunity.org/join",
   "why": "Le seul réseau où ton travail sur les agents est directement visible."
  },
  {
   "detail": "Communauté gratuite de fondateurs remote et IA (issue de Bali Startup & Tech) : 146 avantages, nuits IA hebdomadaires, annuaire. Build in 30 : du 5 janvier au 3 février 2027, inscriptions jusqu’au 31 décembre.",
   "name": "Remote Builders",
   "url": "https://remotebuilders.io/",
   "why": "Réseau international utile pour vendre un produit à distance."
  },
  {
   "detail": "Communauté de l’UIT : plus de 60 000 passionnés d’IA, webinaires Discovery presque quotidiens, sommet annuel à Genève.",
   "name": "AI for Good — Neural Network",
   "url": "https://aiforgood.itu.int/",
   "why": "Canal officiel ONU pour se faire connaître sur un projet climat et bâti."
  },
  {
   "detail": "Séminaires ouverts, en webcast, sans inscription, avec des intervenants de Google DeepMind (Hadsell, Dieleman en 2026).",
   "name": "CERN STEAM Academy — séminaires",
   "url": "https://indico.cern.ch/event/1697464/page/43475-steam-seminars",
   "why": "Veille gratuite de très haut niveau, sans compte ni frais."
  },
  {
   "detail": "Recherche collaborative payée, 12 à 24 semaines, sur place dans un bureau Google. Réservé aux inscrits en licence, master ou doctorat.",
   "name": "Google DeepMind — Student Researcher Program",
   "url": "https://deepmind.google/student-researcher-program/",
   "why": "À garder pour un proche inscrit ; toi, seulement via un partenariat universitaire."
  },
  {
   "detail": "Micro-cours gratuits (machine learning, Python, SQL) avec certificat gratuit, compétitions ouvertes.",
   "name": "Kaggle (Google)",
   "url": "https://www.kaggle.com/learn",
   "why": "Preuves rapides et gratuites, sans dépendre d’un organisme."
  },
  {
   "detail": "Cours gratuit d’agents IA et modèles ouverts, communauté mondiale de développeurs.",
   "name": "Hugging Face — cours AI Agents",
   "url": "https://huggingface.co/learn",
   "why": "Bon complément pour les agents que tu construis déjà."
  },
  {
   "detail": "Communauté francophone IA, automatisation et growth : plus de 500 membres, inscription gratuite.",
   "name": "Xpert-NET",
   "url": "https://www.xpert-net.com/communaute",
   "why": "Réseau francophone pour trouver des clients n8n et IA."
  },
  {
   "detail": "Communauté gratuite de 15 385 membres : prompts, modèles, workflows d’automatisation. Activité faible (110 publications).",
   "name": "Skool — Expert IA (Zeyneb & Maxim)",
   "url": "https://skoolmakers.fr/communautes/ai-first-lab/",
   "why": "Ressources gratuites à consulter, sans en attendre de réseau."
  }
 ]
};
